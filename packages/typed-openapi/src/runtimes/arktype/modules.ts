import { collectRefNamesFromEndpoints, collectRefNamesFromNode } from "../../filter-spec.ts";
import type { Endpoint } from "../../map-openapi-endpoints.ts";
import { emitEndpointDeclaration } from "../emit-runtime-file.ts";
import { findRecursiveSchemaNames, renderInternedDefaults } from "../shared.ts";
import { createEmitCtx, type EmitCtx, type NamedSchema } from "../types.ts";
import type { ValidationPolicy } from "../validation.ts";
import { arktypeAdapter, emitNamedSchemas } from "./index.ts";

export type RuntimeModule = { path: string; content: string };

export type EmitArktypeModulesArgs = {
  namedSchemas: NamedSchema[];
  endpointList: Endpoint[];
  validation: ValidationPolicy;
  coerce: boolean;
  transformDates: boolean;
  transformBigInt: boolean;
  includeDescriptions: boolean;
};

/** Schemas that reference each other in a cycle share a module: ES modules can't evaluate a cycle of eager initializers. */
const stronglyConnectedGroups = (namedSchemas: NamedSchema[]): NamedSchema[][] => {
  const byName = new Map(namedSchemas.map((schema) => [schema.name, schema]));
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
    for (const ref of collectRefNamesFromNode(byName.get(name)!.node)) {
      if (!byName.has(ref)) continue;
      if (!index.has(ref)) visit(ref);
      if (onStack.has(ref)) lowLink.set(name, Math.min(lowLink.get(name)!, lowLink.get(ref)!));
    }
    if (lowLink.get(name) !== index.get(name)) return;
    const members = new Set(stack.splice(stack.indexOf(name)));
    for (const member of members) onStack.delete(member);
    groups.push(namedSchemas.filter((schema) => members.has(schema.name)));
  };

  for (const { name } of namedSchemas) if (!index.has(name)) visit(name);
  return groups;
};

/**
 * One module per schema (or per cycle of schemas) and one per endpoint, each importing only what it references,
 * so a bundler, or a per-module transform such as a precompiler, only sees what the app imports.
 */
export const emitArktypeModules = ({
  namedSchemas,
  endpointList,
  validation,
  coerce,
  transformDates,
  transformBigInt,
  includeDescriptions,
}: EmitArktypeModulesArgs): RuntimeModule[] => {
  const schemaNodes = new Map(namedSchemas.map(({ name, node }) => [name, node]));
  const ctxFor = (group: NamedSchema[]): EmitCtx =>
    createEmitCtx(validation, findRecursiveSchemaNames(group), {
      transformDates,
      transformBigInt,
      includeDescriptions,
      schemaNodes,
      schemaOrder: new Map(group.map(({ name }, position) => [name, position])),
    });
  const render = (ctx: EmitCtx, declarations: string, refs: Set<string>, from: string) =>
    `${arktypeAdapter.imports()}\n${[...refs]
      .filter((ref) => schemaNodes.has(ref))
      .map((ref) => `import { ${ref} } from "${from}${ref}.js";\n`)
      .join("")}\n${renderInternedDefaults(ctx)}${declarations}\n`;

  const modules: RuntimeModule[] = [];
  for (const group of stronglyConnectedGroups(namedSchemas)) {
    const [first, ...others] = group as [NamedSchema, ...NamedSchema[]];
    const ctx = ctxFor(group);
    const refs = new Set<string>();
    for (const { node } of group) collectRefNamesFromNode(node, refs);
    for (const { name } of group) refs.delete(name);
    const declarations = emitNamedSchemas(group, ctx);
    modules.push({ path: `schemas/${first.name}.ts`, content: render(ctx, declarations, refs, "./") });
    for (const { name } of others) {
      modules.push({ path: `schemas/${name}.ts`, content: `export { ${name} } from "./${first.name}.js";\n` });
    }
  }

  for (const endpoint of endpointList) {
    const ctx = ctxFor([]);
    const declaration = emitEndpointDeclaration(arktypeAdapter, endpoint, ctx, coerce);
    modules.push({
      path: `endpoints/${endpoint.meta.alias}.ts`,
      content: render(ctx, declaration, collectRefNamesFromEndpoints([endpoint]), "../schemas/"),
    });
  }
  return modules;
};
