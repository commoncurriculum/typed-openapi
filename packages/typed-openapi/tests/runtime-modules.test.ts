import { describe, expect, test } from "vitest";
import { mkdirSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { build, type Rollup } from "vite";
import type { OpenAPIObject } from "openapi3-ts/oas31";
import * as v from "valibot";
import { Schema } from "effect";
import { Schema as S } from "@effect/schema";
import { type } from "arktype";
import { Value } from "@sinclair/typebox/value";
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

const runtimes = {
  arktype: (schema: any, value: unknown) => !(schema(value) instanceof type.errors),
  zod: (schema: any, value: unknown) => schema.safeParse(value).success,
  zod3: (schema: any, value: unknown) => schema.safeParse(value).success,
  valibot: (schema: any, value: unknown) => v.safeParse(schema, value).success,
  effect: (schema: any, value: unknown) => Schema.is(schema)(value),
  effect3: (schema: any, value: unknown) => S.is(schema)(value),
  typebox: (schema: any, value: unknown) => Value.Check(schema, value),
} as const;

const writeModules = (runtime: keyof typeof runtimes) => {
  const directory = join(__dirname, "tmp/runtime-modules", runtime);
  rmSync(directory, { recursive: true, force: true });
  for (const { path, content } of generateRuntimeModules({ ...mapOpenApiEndpoints(doc), runtime })) {
    mkdirSync(dirname(join(directory, path)), { recursive: true });
    writeFileSync(join(directory, path), content);
  }
  return directory;
};

const used = { kind: "used-schema-marker" };
const tree = { branches: [{ tree: { branches: [] }, leaf: used }] };

describe("one module per schema and endpoint", () => {
  test("every schema and endpoint has its own module, and a cycle of schemas is declared in one of them", () => {
    const modules = generateRuntimeModules({ ...mapOpenApiEndpoints(doc), runtime: "zod" });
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

  test.each(Object.keys(runtimes) as Array<keyof typeof runtimes>)(
    "%s modules validate through their imports",
    async (runtime) => {
      const directory = writeModules(runtime);
      const { get_GetUsed } = await import(join(directory, "endpoints/get_GetUsed.ts"));
      const { Branch } = await import(join(directory, "schemas/Branch.ts"));
      const { Tree } = await import(join(directory, "schemas/Tree.ts"));
      const check = runtimes[runtime];

      expect(check(get_GetUsed.responses[200], { used, tree })).toBe(true);
      expect(check(get_GetUsed.responses[200], { used: { kind: "unused-schema-marker" }, tree })).toBe(false);
      expect(check(get_GetUsed.responses[200], { used, tree: { branches: [{ tree: { branches: [{}] } }] } })).toBe(
        false,
      );
      expect(check(Branch, { tree: { branches: [] }, leaf: { kind: "other" } })).toBe(false);
      expect(check(Tree, tree)).toBe(true);
      expect(check(Tree, { branches: [{ tree: { branches: "none" } }] })).toBe(false);
    },
  );

  test("a bundle of one endpoint holds only the schemas it references", async () => {
    const directory = writeModules("arktype");
    writeFileSync(join(directory, "app.ts"), `export { get_GetUsed } from "./endpoints/get_GetUsed.js";\n`);
    const output = (await build({
      configFile: false,
      logLevel: "silent",
      root: directory,
      build: {
        write: false,
        minify: false,
        lib: { entry: join(directory, "app.ts"), formats: ["es"], fileName: "app" },
        rollupOptions: { external: (id) => !id.startsWith(".") && !id.startsWith("/") },
      },
    })) as Rollup.RollupOutput[];
    const code = output
      .flatMap(({ output: chunks }) => chunks)
      .map((chunk) => (chunk.type === "chunk" ? chunk.code : ""))
      .join("\n");

    expect(code).toContain("used-schema-marker");
    expect(code).toContain("branches");
    expect(code).not.toContain("unused-schema-marker");
    expect(code).not.toContain("unused-response-marker");
  });
});
