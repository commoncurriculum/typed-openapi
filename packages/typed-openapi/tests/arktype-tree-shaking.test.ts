import { expect, test } from "vitest";
import { copyFileSync, mkdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { build, type Rollup } from "vite";
import type { OpenAPIObject } from "openapi3-ts/oas31";
import { generateFile } from "../src/generator.ts";
import { mapOpenApiEndpoints } from "../src/map-openapi-endpoints.ts";

const json = (schema: object) => ({ "application/json": { schema } });

const bundle = async (directory: string, app: string) => {
  writeFileSync(join(directory, "app.ts"), app);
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
  return { code, warnings };
};

test.each([
  ["petstore.arktype", "get_FindPetsByStatus"],
  ["docker.openapi.arktype", "get_ContainerList"],
  ["long-operation-id.arktype", "get_Get_users"],
])("a bundle that imports %s's %s keeps no stray statement from the rest", async (snapshot, endpoint) => {
  const directory = join(__dirname, "tmp/arktype-tree-shaking-corpus", snapshot);
  rmSync(directory, { recursive: true, force: true });
  mkdirSync(directory, { recursive: true });
  copyFileSync(join(__dirname, "snapshots", `${snapshot}.ts`), join(directory, "api.ts"));
  const { code, warnings } = await bundle(
    directory,
    `import { ${endpoint} } from "./api.ts";\nexport const check = ${endpoint};\n`,
  );

  expect(warnings).toEqual([]);
  expect(code).toContain("var check = {");
  const statements = code.replace(/\/\*\*[\s\S]*?\*\//g, "");
  // Column 0 holds only declarations and their closing brackets; anything else is a kept call.
  expect(statements).not.toMatch(/^(?!import |export |var |\/\/|[}\])])\S/m);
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
  const directory = join(__dirname, "tmp/arktype-tree-shaking");
  rmSync(directory, { recursive: true, force: true });
  mkdirSync(directory, { recursive: true });
  const api = generateFile({ ...mapOpenApiEndpoints(doc), runtime: "arktype", includeClient: false });
  expect(api).toContain("/* @__PURE__ */ type(");
  // Rollup warns on a mark that isn't before a call, e.g. before a bare schema name.
  expect(api).not.toMatch(/\/\* @__PURE__ \*\/ (?![\w$.]+\()/);
  writeFileSync(join(directory, "api.ts"), api);
  writeFileSync(
    join(directory, "app.ts"),
    `import { post_Kept } from "./api.ts";\nexport const check = post_Kept.responses[200];\n`,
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

  expect(warnings).toEqual([]);
  expect(code).toContain("keptAnswer");
  expect(code).not.toContain("droppedField");
  expect(code).not.toContain("droppedQuery");
  expect(code).not.toContain("/dropped");
  expect(code).not.toContain("DroppedItem");
  expect(code).not.toContain("droppedItemField");
  expect(code).not.toContain('"null"');
  expect(code).not.toContain('"boolean"');
  expect(code).not.toContain("droppedMeow");
  expect(code).not.toContain("droppedBark");
  expect(code).not.toContain("droppedKind");
});
