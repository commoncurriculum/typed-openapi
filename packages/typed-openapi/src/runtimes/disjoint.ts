import type { LiteralValue, SchemaNode } from "../schema-ir/types.ts";
import { resolveSchemaNode } from "./shared.ts";
import type { EmitCtx } from "./types.ts";

type Domain = "string" | "number" | "boolean" | "null" | "array" | "object";

type DisjointCtx = Pick<EmitCtx, "schemaNodes">;

const resolve = (node: SchemaNode, ctx: DisjointCtx): SchemaNode => {
  if (node.kind === "ref" && node.name === "Partial" && node.generics?.[0]) {
    const inner = resolve(node.generics[0], ctx);
    return inner.kind === "object" ? { ...inner, partial: true } : inner;
  }
  return resolveSchemaNode(node, ctx);
};

const domainOfValue = (value: LiteralValue): Domain => (value === null ? "null" : (typeof value as Domain));

const values = (node: SchemaNode): LiteralValue[] | undefined => {
  if (node.kind === "literal") return [node.value];
  if (node.kind === "enum") return node.values;
  if (node.kind === "boolean") return [true, false];
  if (node.kind === "null") return [null];
  return undefined;
};

const domains = (node: SchemaNode, ctx: DisjointCtx): Set<Domain> | undefined => {
  const listed = values(node);
  if (listed) return new Set(listed.map(domainOfValue));
  switch (node.kind) {
    case "string":
      return new Set(["string"]);
    case "number":
      return new Set(["number"]);
    case "array":
    case "tuple":
      return new Set(["array"]);
    case "object":
    case "record":
      return new Set(["object"]);
    case "union": {
      const all = new Set<Domain>();
      for (const member of node.members) {
        const memberDomains = domains(resolve(member, ctx), ctx);
        if (!memberDomains) return undefined;
        for (const domain of memberDomains) all.add(domain);
      }
      return all;
    }
    default:
      return undefined;
  }
};

const objectMembers = (node: SchemaNode, ctx: DisjointCtx): Extract<SchemaNode, { kind: "object" }>[] | undefined => {
  if (node.kind === "object") return [node];
  if (node.kind !== "intersection") return undefined;
  const members = node.members.map((member) => resolve(member, ctx));
  return members.every((member) => member.kind === "object")
    ? (members as Extract<SchemaNode, { kind: "object" }>[])
    : undefined;
};

/** The schema an object constrains `key` to, and whether the key must be present. */
const property = (node: SchemaNode, key: string, ctx: DisjointCtx) => {
  const objects = objectMembers(node, ctx);
  if (!objects) return undefined;
  const constraints = objects.flatMap((object) => (object.properties[key] ? [object.properties[key]!] : []));
  const required = objects.some((object) => !object.partial && object.required.includes(key));
  return { constraints, required };
};

/**
 * Whether no value can satisfy both schemas. `required` names the keys an enclosing allOf already
 * requires, so `oneOf` branches that only constrain such a key's values still discriminate.
 */
export const areDisjoint = (
  a: SchemaNode,
  b: SchemaNode,
  ctx: DisjointCtx,
  required: ReadonlySet<string> = new Set(),
): boolean => {
  const left = resolve(a, ctx);
  const right = resolve(b, ctx);
  if (left.kind === "union") return left.members.every((member) => areDisjoint(member, right, ctx, required));
  if (right.kind === "union") return right.members.every((member) => areDisjoint(left, member, ctx, required));

  const leftValues = values(left);
  const rightValues = values(right);
  if (leftValues && rightValues) return !leftValues.some((value) => rightValues.includes(value));

  const leftDomains = domains(left, ctx);
  const rightDomains = domains(right, ctx);
  if (leftDomains && rightDomains && ![...leftDomains].some((domain) => rightDomains.has(domain))) return true;
  if (leftValues && rightDomains && !leftValues.some((value) => rightDomains.has(domainOfValue(value)))) return true;
  if (rightValues && leftDomains && !rightValues.some((value) => leftDomains.has(domainOfValue(value)))) return true;

  if (left.kind === "tuple" && right.kind === "tuple") {
    if (!left.rest && !right.rest && left.items.length !== right.items.length) return true;
    return left.items.some((item, index) => index < right.items.length && areDisjoint(item, right.items[index]!, ctx));
  }

  const leftObjects = objectMembers(left, ctx);
  const rightObjects = objectMembers(right, ctx);
  if (!leftObjects || !rightObjects) return false;
  const keys = new Set([...leftObjects, ...rightObjects].flatMap((object) => Object.keys(object.properties)));
  for (const key of keys) {
    const leftProperty = property(left, key, ctx)!;
    const rightProperty = property(right, key, ctx)!;
    const present = required.has(key) || (leftProperty.required && rightProperty.required);
    if (!present) continue;
    if (
      leftProperty.constraints.some((leftNode) =>
        rightProperty.constraints.some((rightNode) => areDisjoint(leftNode, rightNode, ctx)),
      )
    ) {
      return true;
    }
  }
  return false;
};

/** True when at most one member can ever match, so a oneOf needs no exactly-one check at runtime. */
export const membersAreDisjoint = (
  members: SchemaNode[],
  ctx: DisjointCtx,
  required: ReadonlySet<string> = new Set(),
): boolean =>
  members.every((member, index) =>
    members.slice(index + 1).every((other) => areDisjoint(member, other, ctx, required)),
  );

/** Keys an object-like allOf member makes mandatory for every value of the intersection. */
export const requiredKeys = (node: SchemaNode, ctx: DisjointCtx): string[] => {
  const resolved = resolve(node, ctx);
  const objects = objectMembers(resolved, ctx);
  if (!objects) return [];
  return objects.flatMap((object) => (object.partial ? [] : object.required));
};
