import type { LiteralValue, SchemaNode } from "./types.ts";

type Domain = "string" | "number" | "boolean" | "null" | "array" | "object";
type ObjectNode = Extract<SchemaNode, { kind: "object" }>;
type SchemaNodes = ReadonlyMap<string, SchemaNode>;

const resolve = (node: SchemaNode, schemaNodes: SchemaNodes, seen = new Set<string>()): SchemaNode => {
  if (node.kind !== "ref") return node;
  if (node.name === "Partial" && node.generics?.[0]) {
    const inner = resolve(node.generics[0], schemaNodes, seen);
    return inner.kind === "object" ? { ...inner, partial: true } : inner;
  }
  const target = schemaNodes.get(node.name);
  if (!target || seen.has(node.name)) return node;
  return resolve(target, schemaNodes, new Set(seen).add(node.name));
};

const domainOfValue = (value: LiteralValue): Domain => (value === null ? "null" : (typeof value as Domain));

const values = (node: SchemaNode): LiteralValue[] | undefined => {
  if (node.kind === "literal") return [node.value];
  if (node.kind === "enum") return node.values;
  if (node.kind === "boolean") return [true, false];
  if (node.kind === "null") return [null];
  return undefined;
};

const domains = (node: SchemaNode, schemaNodes: SchemaNodes, seen = new Set<string>()): Set<Domain> | undefined => {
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
        if (member.kind === "ref" && seen.has(member.name)) continue;
        const memberSeen = member.kind === "ref" ? new Set(seen).add(member.name) : seen;
        const memberDomains = domains(resolve(member, schemaNodes), schemaNodes, memberSeen);
        if (!memberDomains) return undefined;
        for (const domain of memberDomains) all.add(domain);
      }
      return all;
    }
    default:
      return undefined;
  }
};

const objectMembers = (node: SchemaNode, schemaNodes: SchemaNodes): ObjectNode[] | undefined => {
  if (node.kind === "object") return [node];
  if (node.kind !== "intersection") return undefined;
  const members = node.members.map((member) => resolve(member, schemaNodes));
  return members.every((member) => member.kind === "object") ? (members as ObjectNode[]) : undefined;
};

/**
 * Whether no value can satisfy both schemas. `required` names the keys an enclosing allOf already
 * requires, so `oneOf` branches that only constrain such a key's values still discriminate. A pair
 * met again while comparing recursive schemas is not proven disjoint.
 */
const areDisjoint = (
  a: SchemaNode,
  b: SchemaNode,
  schemaNodes: SchemaNodes,
  required: ReadonlySet<string>,
  visiting: ReadonlyArray<readonly [SchemaNode, SchemaNode]>,
): boolean => {
  if (a.kind === "ref" || b.kind === "ref") {
    if (visiting.some(([x, y]) => x === a && y === b)) return false;
    visiting = [...visiting, [a, b]];
  }
  const left = resolve(a, schemaNodes);
  const right = resolve(b, schemaNodes);
  const recurse = (x: SchemaNode, y: SchemaNode, keys: ReadonlySet<string> = new Set()) =>
    areDisjoint(x, y, schemaNodes, keys, visiting);

  if (left.kind === "union") return left.members.every((member) => recurse(member, right, required));
  if (right.kind === "union") return right.members.every((member) => recurse(left, member, required));

  const leftValues = values(left);
  const rightValues = values(right);
  if (leftValues && rightValues) return !leftValues.some((value) => rightValues.includes(value));

  const leftDomains = domains(left, schemaNodes);
  const rightDomains = domains(right, schemaNodes);
  if (leftDomains && rightDomains && ![...leftDomains].some((domain) => rightDomains.has(domain))) return true;
  if (leftValues && rightDomains && !leftValues.some((value) => rightDomains.has(domainOfValue(value)))) return true;
  if (rightValues && leftDomains && !rightValues.some((value) => leftDomains.has(domainOfValue(value)))) return true;

  if (left.kind === "tuple" && right.kind === "tuple") {
    if (!left.rest && !right.rest && left.items.length !== right.items.length) return true;
    return left.items.some((item, index) => index < right.items.length && recurse(item, right.items[index]!));
  }

  const leftObjects = objectMembers(left, schemaNodes);
  const rightObjects = objectMembers(right, schemaNodes);
  if (!leftObjects || !rightObjects) return false;
  const property = (objects: ObjectNode[], key: string) => ({
    constraints: objects.flatMap((object) => (object.properties[key] ? [object.properties[key]!] : [])),
    required: objects.some((object) => !object.partial && object.required.includes(key)),
  });
  const keys = new Set([...leftObjects, ...rightObjects].flatMap((object) => Object.keys(object.properties)));
  for (const key of keys) {
    const leftProperty = property(leftObjects, key);
    const rightProperty = property(rightObjects, key);
    if (!required.has(key) && !(leftProperty.required && rightProperty.required)) continue;
    if (leftProperty.constraints.some((l) => rightProperty.constraints.some((r) => recurse(l, r)))) return true;
  }
  return false;
};

const membersAreDisjoint = (members: SchemaNode[], schemaNodes: SchemaNodes, required: ReadonlySet<string>) =>
  members.every((member, index) =>
    members.slice(index + 1).every((other) => areDisjoint(member, other, schemaNodes, required, [])),
  );

const requiredKeys = (node: SchemaNode, schemaNodes: SchemaNodes): string[] =>
  (objectMembers(resolve(node, schemaNodes), schemaNodes) ?? []).flatMap((object) =>
    object.partial ? [] : object.required,
  );

/**
 * Drops the exactly-one requirement from every `oneOf` whose members no value can match twice:
 * any-of then validates the same values, without a check that runs every member.
 */
export const relaxDisjointOneOfs = (
  node: SchemaNode,
  schemaNodes: SchemaNodes,
  required: ReadonlySet<string> = new Set(),
): SchemaNode => {
  const relax = (child: SchemaNode) => relaxDisjointOneOfs(child, schemaNodes);
  switch (node.kind) {
    case "union": {
      const members = node.members.map(relax);
      const exclusive = node.exclusive && !membersAreDisjoint(members, schemaNodes, required);
      const { exclusive: _exclusive, ...rest } = node;
      return { ...rest, members, ...(exclusive ? { exclusive } : {}) };
    }
    case "intersection":
      return {
        ...node,
        members: node.members.map((member, index) =>
          relaxDisjointOneOfs(
            member,
            schemaNodes,
            new Set(node.members.flatMap((sibling, i) => (i === index ? [] : requiredKeys(sibling, schemaNodes)))),
          ),
        ),
      };
    case "object":
      return {
        ...node,
        properties: Object.fromEntries(Object.entries(node.properties).map(([key, value]) => [key, relax(value)])),
        ...(typeof node.additionalProperties === "object"
          ? { additionalProperties: relax(node.additionalProperties) }
          : {}),
        ...(node.patternProperties
          ? {
              patternProperties: Object.fromEntries(
                Object.entries(node.patternProperties).map(([pattern, value]) => [pattern, relax(value)]),
              ),
            }
          : {}),
      };
    case "array":
      return { ...node, items: relax(node.items) };
    case "tuple":
      return { ...node, items: node.items.map(relax), ...(node.rest ? { rest: relax(node.rest) } : {}) };
    case "not":
      return { ...node, schema: relax(node.schema) };
    case "record":
      return { ...node, key: relax(node.key), value: relax(node.value) };
    case "ref":
      return node.generics ? { ...node, generics: node.generics.map(relax) } : node;
    case "custom":
      return node.fallback ? { ...node, fallback: relax(node.fallback) } : node;
    default:
      return node;
  }
};
