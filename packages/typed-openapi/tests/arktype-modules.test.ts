import { expect, test } from "vitest";
import { existsSync, mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import type { OpenAPIObject } from "openapi3-ts/oas31";
import { generateClientFiles, type GenerateClientFilesOptions } from "../src/generate-client-files.ts";

const json = (schema: object) => ({ "application/json": { schema } });
const ref = (name: string) => ({ $ref: `#/components/schemas/${name}` });

const spec = (withNodes = true): OpenAPIObject => ({
  openapi: "3.1.0",
  info: { title: "modules", version: "1" },
  paths: {
    "/pets/{id}": {
      get: {
        operationId: "getPet",
        parameters: [{ in: "path", name: "id", required: true, schema: { type: "integer" } }],
        responses: { "200": { description: "ok", content: json(ref("Pet")) } },
      },
    },
    ...(withNodes
      ? {
          "/nodes": {
            get: { operationId: "getNode", responses: { "200": { description: "ok", content: json(ref("Node")) } } },
          },
        }
      : {}),
  },
  components: {
    schemas: {
      Tag: { type: "object", properties: { label: { type: "string" } }, required: ["label"] },
      Pet: { type: "object", properties: { name: { type: "string" }, tags: { type: "array", items: ref("Tag") } } },
      ...(withNodes
        ? {
            Node: { type: "object", properties: { leaf: ref("Leaf"), tag: ref("Tag") } },
            Leaf: { type: "object", properties: { parent: ref("Node"), size: { type: "number" } } },
          }
        : {}),
    },
  },
});

const freshDirectory = (name: string) => {
  const directory = join(__dirname, "tmp/arktype-modules", name);
  rmSync(directory, { recursive: true, force: true });
  mkdirSync(directory, { recursive: true });
  return directory;
};

const generate = (directory: string, doc: OpenAPIObject, options: Partial<GenerateClientFilesOptions> = {}) => {
  const input = join(directory, "openapi.json");
  writeFileSync(input, JSON.stringify(doc));
  return generateClientFiles(input, { runtime: "arktype", modules: true, output: join(directory, "api"), ...options });
};

test("each module imports only the schemas it names, and a cycle shares one module", async () => {
  const directory = freshDirectory("layout");
  await generate(directory, spec());
  const api = join(directory, "api");

  expect(readdirSync(join(api, "schemas")).sort()).toEqual(["Leaf.ts", "Node.ts", "Pet.ts", "Tag.ts"]);
  expect(readdirSync(join(api, "endpoints")).sort()).toEqual(["get_GetNode.ts", "get_GetPet.ts"]);

  const pet = readFileSync(join(api, "schemas/Pet.ts"), "utf8");
  expect(pet).toContain(`import { Tag } from "./Tag.js";`);
  expect(pet).not.toMatch(/Node|Leaf/);

  const cycle = ["Node", "Leaf"].map((name) => readFileSync(join(api, `schemas/${name}.ts`), "utf8"));
  const [owner, reexport] = cycle[0]!.includes("type.module") ? cycle : [cycle[1]!, cycle[0]!];
  expect(owner).toContain(`import { Tag } from "./Tag.js";`);
  expect(reexport).toMatch(/^export \{ \w+ \} from "\.\/\w+\.js";\n$/);

  const endpoint = readFileSync(join(api, "endpoints/get_GetPet.ts"), "utf8");
  expect(endpoint).toContain(`import { Pet } from "../schemas/Pet.js";`);
  expect(endpoint).not.toMatch(/Tag|Node|Leaf/);
});

test("endpoint modules validate through the schemas they import, cycles included", async () => {
  const directory = freshDirectory("validate");
  await generate(directory, spec());
  const { get_GetPet } = await import(join(directory, "api/endpoints/get_GetPet.ts"));
  const { get_GetNode } = await import(join(directory, "api/endpoints/get_GetNode.ts"));
  const petOk = get_GetPet.responses[200];
  const nodeOk = get_GetNode.responses[200];

  expect(petOk.allows({ name: "Rex", tags: [{ label: "good" }] })).toBe(true);
  expect(petOk.allows({ name: "Rex", tags: [{ label: 1 }] })).toBe(false);
  expect(get_GetPet.parameters.path({ id: "7" })).toEqual({ id: 7 });

  expect(nodeOk.allows({ leaf: { parent: { tag: { label: "x" } }, size: 1 } })).toBe(true);
  expect(nodeOk.allows({ leaf: { parent: { leaf: { size: "big" } } } })).toBe(false);
  expect(nodeOk.allows({ leaf: { parent: { tag: {} } } })).toBe(false);
});

test("a module imports schemas its declaration names through an allOf it flattens", async () => {
  const directory = freshDirectory("flattened");
  const open = (properties: object) => ({ type: "object", properties, additionalProperties: { type: "string" } });
  await generate(directory, {
    openapi: "3.1.0",
    info: { title: "flattened", version: "1" },
    paths: {
      "/a": { get: { operationId: "getA", responses: { "200": { description: "ok", content: json(ref("A")) } } } },
    },
    components: {
      schemas: {
        D: { type: "object", properties: { size: { type: "number" } }, required: ["size"] },
        B: open({ value: ref("D") }),
        C: open({ label: { type: "string" } }),
        A: { allOf: [ref("B"), ref("C")] },
      },
    },
  });
  const { get_GetA } = await import(join(directory, "api/endpoints/get_GetA.ts"));

  expect(get_GetA.responses[200].allows({ value: { size: 1 }, label: "x" })).toBe(true);
  expect(get_GetA.responses[200].allows({ value: { size: "big" } })).toBe(false);
});

test("arrays keep their length bounds and how many items match each contains schema", async () => {
  const directory = freshDirectory("array-constraints");
  const kind = (name: string) => ({
    type: "object",
    properties: {
      kind: { const: name },
      values: { type: "array", items: { type: "string" }, minItems: 1, maxItems: 2 },
    },
    required: ["kind", "values"],
  });
  await generate(directory, {
    openapi: "3.1.0",
    info: { title: "contains", version: "1" },
    paths: {
      "/filters": {
        get: { operationId: "getFilters", responses: { "200": { description: "ok", content: json(ref("Filters")) } } },
      },
    },
    components: {
      schemas: {
        Date: kind("date"),
        User: kind("user"),
        Group: kind("group"),
        Filters: {
          type: "array",
          items: { anyOf: [ref("Date"), ref("User"), ref("Group")] },
          allOf: [
            { contains: ref("Date"), maxContains: 1 },
            { contains: ref("Group"), minContains: 0, maxContains: 1 },
          ],
        },
      },
    },
  });
  const { get_GetFilters } = await import(join(directory, "api/endpoints/get_GetFilters.ts"));
  const filters = get_GetFilters.responses[200];
  const date = { kind: "date", values: ["2026-01-01"] };
  const user = { kind: "user", values: ["a"] };
  const group = { kind: "group", values: ["g"] };

  expect(filters.allows([date])).toBe(true);
  expect(filters.allows([user, date, group])).toBe(true);
  expect(filters.allows([user])).toBe(false);
  expect(filters.allows([])).toBe(false);
  expect(filters.allows([date, date])).toBe(false);
  expect(filters.allows([date, group, group])).toBe(false);
  expect(filters.allows([{ kind: "date", values: [] }])).toBe(false);
  expect(filters.allows([{ kind: "date", values: ["a", "b", "c"] }])).toBe(false);
  expect(filters.allows([{ kind: "date", values: ["a", "b"] }])).toBe(true);
});

test("a recursive schema's arrays keep their length bounds and contains counts", async () => {
  const directory = freshDirectory("recursive-array-constraints");
  await generate(directory, {
    openapi: "3.1.0",
    info: { title: "contains", version: "1" },
    paths: {
      "/tree": {
        get: { operationId: "getTree", responses: { "200": { description: "ok", content: json(ref("Tree")) } } },
      },
    },
    components: {
      schemas: {
        Tree: {
          type: "object",
          properties: {
            name: { type: "string" },
            children: {
              type: "array",
              items: ref("Tree"),
              maxItems: 3,
              contains: { type: "object", properties: { name: { const: "leaf" } }, required: ["name"] },
              minContains: 0,
              maxContains: 1,
            },
          },
          required: ["name"],
        },
      },
    },
  });
  const { get_GetTree } = await import(join(directory, "api/endpoints/get_GetTree.ts"));
  const tree = get_GetTree.responses[200];
  const node = (name: string, children?: object[]) => (children ? { name, children } : { name });

  expect(tree.allows(node("root", [node("a"), node("leaf"), node("b", [node("leaf")])]))).toBe(true);
  expect(tree.allows(node("root", [node("leaf"), node("leaf")]))).toBe(false);
  expect(tree.allows(node("root", [node("a", [node("leaf"), node("leaf")])]))).toBe(false);
  expect(tree.allows(node("root", [node("a"), node("b"), node("c"), node("d")]))).toBe(false);
});

const containsCycle = (): OpenAPIObject => ({
  openapi: "3.1.0",
  info: { title: "contains cycle", version: "1" },
  paths: {
    "/tree": {
      get: { operationId: "getTree", responses: { "200": { description: "ok", content: json(ref("Tree")) } } },
    },
  },
  components: {
    schemas: {
      Tree: {
        type: "object",
        properties: {
          children: { type: "array", items: { type: "object" }, contains: ref("Leaf"), maxContains: 1 },
        },
        required: ["children"],
      },
      Leaf: {
        type: "object",
        properties: { leaf: { const: true }, parent: ref("Tree") },
        required: ["leaf"],
      },
    },
  },
});

test("a cycle through contains shares one module, and its predicate reads the module", async () => {
  const directory = freshDirectory("contains-cycle");
  await generate(directory, containsCycle());
  expect(readFileSync(join(directory, "api/schemas/Leaf.ts"), "utf8")).toMatch(
    /^export \{ Leaf \} from "\.\/Tree\.js";\n$/,
  );
  const { get_GetTree } = await import(join(directory, "api/endpoints/get_GetTree.ts"));
  const tree = get_GetTree.responses[200];

  expect(tree.allows({ children: [{ leaf: true }, { other: 1 }] })).toBe(true);
  expect(tree.allows({ children: [{ leaf: true }, { leaf: true }] })).toBe(false);
  expect(tree.allows({ children: [{ leaf: true, parent: { children: [{ leaf: true }, { leaf: true }] } }] })).toBe(
    false,
  );
});

test("a schema used only through contains is declared when schemas are inlined", async () => {
  const directory = freshDirectory("contains-inline");
  const doc = containsCycle();
  doc.components!.schemas!.Leaf = { type: "object", properties: { leaf: { const: true } }, required: ["leaf"] };
  const output = join(directory, "api.ts");
  writeFileSync(join(directory, "openapi.json"), JSON.stringify(doc));
  await generateClientFiles(join(directory, "openapi.json"), {
    runtime: "arktype",
    schemaNaming: "prefer-inline",
    output,
  });
  const { get_GetTree } = await import(output);
  const tree = get_GetTree.responses[200];

  expect(tree.allows({ children: [{ leaf: true }] })).toBe(true);
  expect(tree.allows({ children: [{ leaf: true }, { leaf: true }] })).toBe(false);
});

test("regenerating replaces the whole directory, so modules of removed endpoints and schemas are gone", async () => {
  const directory = freshDirectory("replace");
  await generate(directory, spec());
  await generate(directory, spec(false));

  expect(readdirSync(join(directory, "api/endpoints"))).toEqual(["get_GetPet.ts"]);
  expect(readdirSync(join(directory, "api/schemas")).sort()).toEqual(["Pet.ts", "Tag.ts"]);
  expect(readdirSync(directory).sort()).toEqual(["api", "openapi.json"]);
});

test("refuses to replace a directory or file it didn't write, and leaves it as it was", async () => {
  const directory = freshDirectory("foreign");
  mkdirSync(join(directory, "api"));
  writeFileSync(join(directory, "api/keep.ts"), "keep");
  await expect(generate(directory, spec())).rejects.toThrow("has files --modules didn't write");
  expect(readdirSync(join(directory, "api"))).toEqual(["keep.ts"]);

  rmSync(join(directory, "api"), { recursive: true });
  writeFileSync(join(directory, "api"), "keep");
  await expect(generate(directory, spec())).rejects.toThrow("is a file");
  expect(readFileSync(join(directory, "api"), "utf8")).toBe("keep");
});

test("an output path ending in a slash still replaces the directory", async () => {
  const directory = freshDirectory("trailing-slash");
  await generate(directory, spec());
  await generate(directory, spec(false), { output: join(directory, "api") + "/" });

  expect(readdirSync(join(directory, "api/endpoints"))).toEqual(["get_GetPet.ts"]);
  expect(readdirSync(directory).sort()).toEqual(["api", "openapi.json"]);
});

test("schemas whose names differ only in case are refused before anything is written", async () => {
  const directory = freshDirectory("case");
  const doc = spec(false);
  doc.components!.schemas!["pet"] = { type: "string" };
  await expect(generate(directory, doc)).rejects.toThrow("differ only in case");
  expect(readdirSync(directory)).toEqual(["openapi.json"]);
});

test.each([
  [{ runtime: "zod" }, "--modules only supports --runtime arktype"],
  [{ schemasOnly: true }, "can't be combined"],
  [{ tanstack: true }, "can't be combined"],
  [{ msw: true }, "can't be combined"],
  [{ defaultFetcher: true }, "can't be combined"],
] as const)("refuses %o with --modules and writes nothing", async (options, message) => {
  const directory = freshDirectory(`refuse-${Object.keys(options)[0]}`);
  await expect(generate(directory, spec(), options)).rejects.toThrow(message);
  expect(readdirSync(directory)).toEqual(["openapi.json"]);
});
