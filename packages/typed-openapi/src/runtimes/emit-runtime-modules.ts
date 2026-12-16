import { collectRefNamesFromNode } from "../filter-spec.ts";
import type { Endpoint } from "../map-openapi-endpoints.ts";
import type { SchemaNode } from "../schema-ir/types.ts";
import {
  emitEndpointDeclaration,
  emitSchemaDeclarations,
  endpointNodes,
  renderRuntimeModule,
} from "./emit-runtime-file.ts";
import { createEmitCtx, type RuntimeAdapter } from "./types.ts";
import type { ValidationPolicy } from "./validation.ts";

type NamedSchema = { name: string; node: SchemaNode };

export type RuntimeModule = { path: string; content: string };

export type EmitRuntimeModulesArgs = {
  adapter: RuntimeAdapter;
  namedSchemas: NamedSchema[];
  endpointList: Endpoint[];
  validation: ValidationPolicy;
  coerce?: boolean;
  transformDates?: boolean;
  transformBigInt?: boolean;
  includeDescriptions?: boolean;
};

/** Schemas that reference each other in a cycle must share a module: ES modules can't evaluate a cycle of eager initializers. */
const cyclicGroups = (namedSchemas: NamedSchema[]): NamedSchema[][] => {
  const byName = new Map(namedSchemas.map((schema) => [schema.name, schema]));
  const refs = new Map(
    namedSchemas.map(({ name, node }) => [name, [...collectRefNamesFromNode(node)].filter((ref) => byName.has(ref))]),
  );
  const index = new Map<string, number>();
  const lowLink = new Map<string, number>();
  const stack: string[] = [];
  const onStack = new Set<string>();
  const groups: NamedSchema[][] = [];

  const visit = (name: string) => {
    index.set(name, index.size);
    lowLink.set(name, index.get(name)!);
    stack.push(name);
    onStack.add(name);
    for (const ref of refs.get(name)!) {
      if (!index.has(ref)) {
        visit(ref);
        lowLink.set(name, Math.min(lowLink.get(name)!, lowLink.get(ref)!));
      } else if (onStack.has(ref)) {
        lowLink.set(name, Math.min(lowLink.get(name)!, index.get(ref)!));
      }
    }
    if (lowLink.get(name) !== index.get(name)) return;
    const group: string[] = [];
    let member: string;
    do {
      member = stack.pop()!;
      onStack.delete(member);
      group.push(member);
    } while (member !== name);
    groups.push(namedSchemas.filter((schema) => group.includes(schema.name)));
  };

  for (const { name } of namedSchemas) if (!index.has(name)) visit(name);
  return groups;
};

/**
 * One module per schema (or per cycle of schemas) and one per endpoint, each importing only what it references,
 * so a bundler or a per-module transform such as a precompiler only sees what the app imports.
 */
export const emitRuntimeModules = ({
  adapter,
  namedSchemas,
  endpointList,
  validation,
  coerce = true,
  transformDates = false,
  transformBigInt = false,
  includeDescriptions = false,
}: EmitRuntimeModulesArgs): RuntimeModule[] => {
  const schemaNodes = new Map(namedSchemas.map(({ name, node }) => [name, node]));

  const ctxFor = (group: NamedSchema[], cyclic: boolean) =>
    createEmitCtx(validation, new Set(cyclic ? group.map(({ name }) => name) : []), {
      transformDates,
      transformBigInt,
      includeDescriptions,
      schemaNodes,
      schemaOrder: new Map(group.map(({ name }, position) => [name, position])),
    });

  const importsOf = (nodes: SchemaNode[], directory: string, local: ReadonlySet<string>): string => {
    const refs = new Set<string>();
    for (const node of nodes) collectRefNamesFromNode(node, refs);
    return [...refs]
      .filter((ref) => schemaNodes.has(ref) && !local.has(ref))
      .map((ref) => `import { ${ref} } from "${directory}${ref}.js";\n`)
      .join("");
  };

  const modules: RuntimeModule[] = [];
  for (const group of cyclicGroups(namedSchemas)) {
    const [first, ...others] = group as [NamedSchema, ...NamedSchema[]];
    const cyclic = others.length > 0 || collectRefNamesFromNode(first.node).has(first.name);
    const ctx = ctxFor(group, cyclic);
    const nodes = group.map(({ node }) => node);
    const declarations = emitSchemaDeclarations(adapter, group, ctx);
    modules.push({
      path: `schemas/${first.name}.ts`,
      content:
        importsOf(nodes, "./", new Set(group.map(({ name }) => name))) +
        renderRuntimeModule(adapter, nodes, ctx, declarations),
    });
    for (const { name } of others) {
      modules.push({ path: `schemas/${name}.ts`, content: `export { ${name} } from "./${first.name}.js";\n` });
    }
  }

  for (const endpoint of endpointList) {
    const ctx = ctxFor([], false);
    const nodes = endpointNodes(endpoint);
    const declaration = emitEndpointDeclaration(adapter, endpoint, ctx, coerce);
    modules.push({
      path: `endpoints/${endpoint.meta.alias}.ts`,
      content: importsOf(nodes, "../schemas/", new Set()) + renderRuntimeModule(adapter, nodes, ctx, declaration),
    });
  }

  const paths = new Map<string, string>();
  for (const { path } of modules) {
    const clash = paths.get(path.toLowerCase());
    if (clash)
      throw new Error(`${clash} and ${path} differ only in case, so they can't both be written on every filesystem`);
    paths.set(path.toLowerCase(), path);
  }
  return modules;
};
