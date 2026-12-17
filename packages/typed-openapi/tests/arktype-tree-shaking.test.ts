import { expect, test } from "vitest";
import { copyFileSync, mkdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { build, parseAst, type Rollup } from "vite";
import type { OpenAPIObject } from "openapi3-ts/oas31";
import { generateFile } from "../src/generator.ts";
import { mapOpenApiEndpoints } from "../src/map-openapi-endpoints.ts";

const json = (schema: object) => ({ "application/json": { schema } });

const freshDirectory = (name: string) => {
  const directory = join(__dirname, "tmp/arktype-tree-shaking", name);
  rmSync(directory, { recursive: true, force: true });
  mkdirSync(directory, { recursive: true });
  return directory;
};

const generate = (directory: string, doc: OpenAPIObject) => {
  const api = generateFile({ ...mapOpenApiEndpoints(doc), runtime: "arktype", includeClient: false });
  writeFileSync(join(directory, "api.ts"), api);
  return api;
};

const bundle = async (directory: string, endpoint: string) => {
  writeFileSync(
    join(directory, "app.ts"),
    `import { ${endpoint} } from "./api.ts";\nexport const check = ${endpoint}.responses[200];\n`,
  );
  const warnings: string[] = [];
  const [output] = (await build({
    configFile: false,
    logLevel: "silent",
    root: directory,
    build: {
      write: false,
      minify: false,
      lib: { entry: join(directory, "app.ts"), formats: ["es"], fileName: "app" },
      rollupOptions: { external: ["arktype"], onwarn: (warning) => void warnings.push(warning.message) },
    },
  })) as Rollup.RollupOutput[];
  const code = output!.output.map((chunk) => (chunk.type === "chunk" ? chunk.code : "")).join("\n");
  // Anything at the top level but a declaration is a call the bundler couldn't drop.
  const strayStatements = parseAst(code)
    .body.filter((statement) => !/^(Import|Export\w+|Variable)Declaration$/.test(statement.type))
    .map((statement) => code.slice(statement.start, statement.end));
  return { code, warnings, strayStatements };
};

test.each([
  ["petstore.arktype", "get_FindPetsByStatus"],
  ["docker.openapi.arktype", "get_ContainerList"],
  ["long-operation-id.arktype", "get_Get_users"],
  ["kombo.openapi.arktype", "get_GetCheckApiKey"],
])("a bundle that imports %s's %s keeps no stray statement from the rest", async (snapshot, endpoint) => {
  const directory = freshDirectory(snapshot);
  copyFileSync(join(__dirname, "snapshots", `${snapshot}.ts`), join(directory, "api.ts"));
  const { code, warnings, strayStatements } = await bundle(directory, endpoint);

  expect(warnings).toEqual([]);
  expect(code).toContain("var check =");
  expect(strayStatements).toEqual([]);
});

test("a bundle that imports one arktype endpoint leaves out the schemas and endpoints it doesn't use", async () => {
  const doc: OpenAPIObject = {
    openapi: "3.1.0",
    info: { title: "tree-shaking", version: "1" },
    paths: {
      "/kept": {
        post: {
          operationId: "kept",
          requestBody: { content: json({ $ref: "#/components/schemas/KeptBody" }) },
          responses: { "200": { description: "ok", content: json({ $ref: "#/components/schemas/KeptResult" }) } },
        },
      },
      "/dropped": {
        get: {
          operationId: "dropped",
          parameters: [{ in: "query", name: "droppedQuery", schema: { type: "string" } }],
          responses: {
            "200": {
              description: "ok",
              content: json({
                anyOf: [
                  { type: "array", items: { $ref: "#/components/schemas/DroppedResult" } },
                  { type: "array", items: { $ref: "#/components/schemas/DroppedItem" } },
                ],
              }),
            },
          },
        },
      },
    },
    components: {
      schemas: {
        KeptBody: { type: "object", properties: { keptField: { type: "string" } } },
        KeptResult: { type: "object", properties: { keptAnswer: { type: "integer" } } },
        DroppedResult: {
          type: "object",
          properties: {
            droppedField: { type: "string" },
            droppedNullable: { type: ["string", "null"] },
            droppedList: { type: "array", items: { $ref: "#/components/schemas/DroppedItem" } },
            droppedEither: { anyOf: [{ $ref: "#/components/schemas/DroppedItem" }, { type: "integer" }] },
            droppedPair: { type: "array", prefixItems: [{ type: "boolean" }, { type: "number" }] },
          },
        },
        DroppedItem: { type: "object", properties: { droppedItemField: { type: "string" } } },
        DroppedNullable: { type: ["string", "null"] },
        DroppedAll: {
          allOf: [{ $ref: "#/components/schemas/DroppedItem" }, { $ref: "#/components/schemas/DroppedCat" }],
        },
        DroppedRest: {
          type: "array",
          prefixItems: [{ type: "boolean" }],
          items: { $ref: "#/components/schemas/DroppedItem" },
        },
        DroppedCat: {
          type: "object",
          properties: { droppedKind: { type: "string" }, droppedMeow: { type: "string" } },
        },
        DroppedDog: {
          type: "object",
          properties: { droppedKind: { type: "string" }, droppedBark: { type: "string" } },
        },
        DroppedPet: {
          oneOf: [{ $ref: "#/components/schemas/DroppedCat" }, { $ref: "#/components/schemas/DroppedDog" }],
          discriminator: {
            propertyName: "droppedKind",
            mapping: { cat: "#/components/schemas/DroppedCat", dog: "#/components/schemas/DroppedDog" },
          },
        },
      },
    },
  };
  const directory = freshDirectory("flat");
  const api = generate(directory, doc);
  expect(api).toContain("/* @__PURE__ */ type(");
  const { code, warnings, strayStatements } = await bundle(directory, "post_Kept");

  expect(warnings).toEqual([]);
  expect(strayStatements).toEqual([]);
  expect(code).toContain("keptAnswer");
  for (const dropped of ["dropped", "Dropped", '"null"', '"boolean"']) {
    expect(code).not.toContain(dropped);
  }
});

test("a spec with a recursive schema still leaves that schema out of a bundle that doesn't use it", async () => {
  const doc: OpenAPIObject = {
    openapi: "3.1.0",
    info: { title: "tree-shaking-module", version: "1" },
    paths: {
      "/kept": {
        get: {
          operationId: "kept",
          responses: {
            "200": {
              description: "ok",
              content: json({ type: "object", properties: { keptAnswer: { type: "integer" } } }),
            },
          },
        },
      },
      "/dropped": {
        get: {
          operationId: "dropped",
          responses: { "200": { description: "ok", content: json({ $ref: "#/components/schemas/DroppedTree" }) } },
        },
      },
    },
    components: {
      schemas: {
        DroppedTree: {
          type: "object",
          properties: { droppedChildren: { type: "array", items: { $ref: "#/components/schemas/DroppedTree" } } },
        },
      },
    },
  };
  const directory = freshDirectory("module");
  expect(generate(directory, doc)).toContain("type.module(");
  const { code, warnings, strayStatements } = await bundle(directory, "get_Kept");

  expect(warnings).toEqual([]);
  expect(strayStatements).toEqual([]);
  expect(code).toContain("keptAnswer");
  expect(code).not.toContain("type.module");
  expect(code).not.toContain("droppedChildren");
});
