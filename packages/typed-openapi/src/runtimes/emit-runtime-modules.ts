import { collectRefNamesFromNode } from "../filter-spec.ts";
import type { Endpoint } from "../map-openapi-endpoints.ts";
import type { SchemaNode } from "../schema-ir/types.ts";
import { emitEndpointDeclaration } from "./emit-runtime-file.ts";
import { findRecursiveSchemaNames, renderInternedDefaults } from "./shared.ts";
import { createEmitCtx, type NamedSchema, type RuntimeAdapter } from "./types.ts";
import type { ValidationPolicy } from "./validation.ts";

export type RuntimeModule = { path: string; content: string };

export type EmitRuntimeModulesArgs = {
  adapter: RuntimeAdapter;
  namedSchemas: NamedSchema[];
  endpointList: Endpoint[];
  validation: ValidationPolicy;
  coerce: boolean;
  transformDates: boolean;
  transformBigInt: boolean;
  includeDescriptions: boolean;
};

/** Schemas that reference each other in a cycle share a module: ES modules can't evaluate a cycle of eager initializers. */
const cyclicGroups = (namedSchemas: NamedSchema[]): NamedSchema[][] => {
  const byName = new Map(namedSchemas.map((schema) => [schema.name, schema]));
  const index = new Map<string, number>();
  const lowLink = new Map<string, number>();
  const stack: string[] = [];
  const groups: NamedSchema[][] = [];

  const visit = (name: string) => {
    index.set(name, index.size);
    lowLink.set(name, index.get(name)!);
    stack.push(name);
    for (const ref of collectRefNamesFromNode(byName.get(name)!.node)) {
      if (!byName.has(ref)) continue;
      if (!index.has(ref)) visit(ref);
      if (stack.includes(ref)) lowLink.set(name, Math.min(lowLink.get(name)!, lowLink.get(ref)!));
    }
    if (lowLink.get(name) !== index.get(name)) return;
    const members = new Set(stack.splice(stack.indexOf(name)));
    groups.push(namedSchemas.filter((schema) => members.has(schema.name)));
  };

  for (const { name } of namedSchemas) if (!index.has(name)) visit(name);
  return groups;
};

/**
 * One module per schema (or per cycle of schemas) and one per endpoint, each importing only what it references,
 * so a bundler, or a per-module transform such as a precompiler, only sees what the app imports.
 */
export const emitRuntimeModules = ({
  adapter,
  namedSchemas,
  endpointList,
  validation,
  coerce,
  transformDates,
  transformBigInt,
  includeDescriptions,
}: EmitRuntimeModulesArgs): RuntimeModule[] => {
  const schemaNodes = new Map(namedSchemas.map(({ name, node }) => [name, node]));

  const render = (
    nodes: SchemaNode[],
    local: NamedSchema[],
    directory: string,
    declare: (ctx: ReturnType<typeof createEmitCtx>) => string,
  ) => {
    const ctx = createEmitCtx(validation, findRecursiveSchemaNames(local), {
      transformDates,
      transformBigInt,
      includeDescriptions,
      schemaNodes,
      schemaOrder: new Map(local.map(({ name }, position) => [name, position])),
    });
    const declarations = declare(ctx);
    const refs = new Set<string>();
    for (const node of nodes) collectRefNamesFromNode(node, refs);
    const localNames = new Set(local.map(({ name }) => name));
    const imports = [...refs]
      .filter((ref) => schemaNodes.has(ref) && !localNames.has(ref))
      .map((ref) => `import { ${ref} } from "${directory}${ref}.js";\n`)
      .join("");
    return `${adapter.imports()}\n${imports}\n${renderInternedDefaults(ctx)}${declarations}\n`;
  };

  const modules: RuntimeModule[] = [];
  for (const group of cyclicGroups(namedSchemas)) {
    const [first, ...others] = group as [NamedSchema, ...NamedSchema[]];
    modules.push({
      path: `schemas/${first.name}.ts`,
      content: render(
        group.map(({ node }) => node),
        group,
        "./",
        (ctx) => adapter.emitNamedSchemas!(group, ctx),
      ),
    });
    for (const { name } of others) {
      modules.push({ path: `schemas/${name}.ts`, content: `export { ${name} } from "./${first.name}.js";\n` });
    }
  }

  for (const endpoint of endpointList) {
    const nodes = [
      ...Object.values(endpoint.parameters ?? {}),
      ...Object.values(endpoint.responses ?? {}),
      ...Object.values(endpoint.responseHeaders ?? {}),
    ];
    modules.push({
      path: `endpoints/${endpoint.meta.alias}.ts`,
      content: render(nodes, [], "../schemas/", (ctx) => emitEndpointDeclaration(adapter, endpoint, ctx, coerce)),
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
