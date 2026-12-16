import { describe, expect, test } from "vitest";
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { build, type Rollup } from "vite";
import type { OpenAPIObject } from "openapi3-ts/oas31";
import { generateFile } from "../src/generator.ts";
import { mapOpenApiEndpoints } from "../src/map-openapi-endpoints.ts";

const objectWith = (marker: string) => ({
  type: "object",
  required: ["kind"],
  properties: { kind: { type: "string", enum: [marker] }, tags: { type: "array", items: { type: "string" } } },
});

const doc = {
  openapi: "3.1.0",
  info: { title: "tree-shaking", version: "1" },
  paths: {
    "/used": {
      get: {
        operationId: "getUsed",
        parameters: [{ name: "q", in: "query", schema: { type: "string", enum: ["used-param-marker"] } }],
        responses: {
          "200": { description: "ok", content: { "application/json": { schema: objectWith("used-response-marker") } } },
        },
      },
    },
    "/unused": {
      get: {
        operationId: "getUnused",
        parameters: [{ name: "q", in: "query", schema: { type: "string", enum: ["unused-param-marker"] } }],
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
    schemas: { Used: objectWith("used-schema-marker"), Unused: objectWith("unused-schema-marker") },
  },
} as OpenAPIObject;

const runtimes = ["arktype"] as const;

describe("generated validators tree-shake", () => {
  test.each(runtimes)("%s keeps only what the app imports", async (runtime) => {
    const directory = join(__dirname, "tmp/tree-shaking", runtime);
    mkdirSync(directory, { recursive: true });
    writeFileSync(join(directory, "api.ts"), generateFile({ ...mapOpenApiEndpoints(doc), runtime }));
    writeFileSync(join(directory, "app.ts"), `export { Used, get_GetUsed } from "./api.ts";\n`);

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
    expect(code).toContain("used-response-marker");
    expect(code).toContain("used-param-marker");
    expect(code).not.toContain("unused-schema-marker");
    expect(code).not.toContain("unused-response-marker");
    expect(code).not.toContain("unused-param-marker");
  });
});
