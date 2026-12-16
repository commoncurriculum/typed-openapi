import { describe, expect, test } from "vitest";
import { mkdirSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { bundleApp } from "./helpers/bundle.ts";
import type { OpenAPIObject } from "openapi3-ts/oas31";
import { type } from "arktype";
import { generateRuntimeModules } from "../src/generator.ts";
import { mapOpenApiEndpoints } from "../src/map-openapi-endpoints.ts";

const objectWith = (marker: string) => ({
  type: "object",
  required: ["kind"],
  properties: { kind: { type: "string", enum: [marker] }, tags: { type: "array", items: { type: "string" } } },
});

const doc = {
  openapi: "3.1.0",
  info: { title: "modules", version: "1" },
  paths: {
    "/used": {
      get: {
        operationId: "getUsed",
        responses: {
          "200": {
            description: "ok",
            content: {
              "application/json": {
                schema: {
                  type: "object",
                  required: ["used", "tree"],
                  properties: {
                    used: { $ref: "#/components/schemas/Used" },
                    tree: { $ref: "#/components/schemas/Tree" },
                  },
                },
              },
            },
          },
        },
      },
    },
    "/unused": {
      get: {
        operationId: "getUnused",
        responses: {
          "200": {
            description: "ok",
            content: { "application/json": { schema: objectWith("unused-response-marker") } },
          },
        },
      },
    },
  },
  components: {
    schemas: {
      Used: objectWith("used-schema-marker"),
      Unused: objectWith("unused-schema-marker"),
      Tree: {
        type: "object",
        required: ["branches"],
        properties: { branches: { type: "array", items: { $ref: "#/components/schemas/Branch" } } },
      },
      Branch: {
        type: "object",
        required: ["tree"],
        properties: { tree: { $ref: "#/components/schemas/Tree" }, leaf: { $ref: "#/components/schemas/Used" } },
      },
    },
  },
} as OpenAPIObject;

const check = (schema: (value: unknown) => unknown, value: unknown) => !(schema(value) instanceof type.errors);

const writeModules = () => {
  const directory = join(__dirname, "tmp/runtime-modules");
  rmSync(directory, { recursive: true, force: true });
  for (const { path, content } of generateRuntimeModules({ ...mapOpenApiEndpoints(doc), runtime: "arktype" })) {
    mkdirSync(dirname(join(directory, path)), { recursive: true });
    writeFileSync(join(directory, path), content);
  }
  return directory;
};

const used = { kind: "used-schema-marker" };
const tree = { branches: [{ tree: { branches: [] }, leaf: used }] };

describe("one module per schema and endpoint", () => {
  test("every schema and endpoint has its own module, and a cycle of schemas is declared in one of them", () => {
    const modules = generateRuntimeModules({ ...mapOpenApiEndpoints(doc), runtime: "arktype" });
    expect(modules.map(({ path }) => path).sort()).toEqual([
      "endpoints/get_GetUnused.ts",
      "endpoints/get_GetUsed.ts",
      "schemas/Branch.ts",
      "schemas/Tree.ts",
      "schemas/Unused.ts",
      "schemas/Used.ts",
    ]);
    expect(modules.find(({ path }) => path === "schemas/Tree.ts")?.content).toBe(
      `export { Tree } from "./Branch.js";\n`,
    );
  });

  test("modules validate through their imports", async () => {
    const directory = writeModules();
    const { get_GetUsed } = await import(join(directory, "endpoints/get_GetUsed.ts"));
    const { Branch } = await import(join(directory, "schemas/Branch.ts"));
    const { Tree } = await import(join(directory, "schemas/Tree.ts"));

    expect(check(get_GetUsed.responses[200], { used, tree })).toBe(true);
    expect(check(get_GetUsed.responses[200], { used: { kind: "unused-schema-marker" }, tree })).toBe(false);
    expect(check(get_GetUsed.responses[200], { used, tree: { branches: [{ tree: { branches: [{}] } }] } })).toBe(false);
    expect(check(Branch, { tree: { branches: [] }, leaf: { kind: "other" } })).toBe(false);
    expect(check(Tree, tree)).toBe(true);
    expect(check(Tree, { branches: [{ tree: { branches: "none" } }] })).toBe(false);
  });

  test("other runtimes are refused", () => {
    expect(() => generateRuntimeModules({ ...mapOpenApiEndpoints(doc), runtime: "zod" })).toThrow(
      "--modules only supports --runtime arktype",
    );
  });

  test("a bundle of one endpoint holds only the schemas it references", async () => {
    const directory = writeModules();
    writeFileSync(join(directory, "app.ts"), `export { get_GetUsed } from "./endpoints/get_GetUsed.js";\n`);
    const code = await bundleApp(directory);

    expect(code).toContain("used-schema-marker");
    expect(code).toContain("branches");
    expect(code).not.toContain("unused-schema-marker");
    expect(code).not.toContain("unused-response-marker");
  });
});
