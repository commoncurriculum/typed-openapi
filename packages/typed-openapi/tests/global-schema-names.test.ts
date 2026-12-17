import { describe, expect, test } from "vitest";
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { pathToFileURL } from "node:url";
import type { OpenAPIObject } from "openapi3-ts/oas31";
import type { Type } from "arktype";
import { generateFile } from "../src/generator.ts";
import { mapOpenApiEndpoints } from "../src/map-openapi-endpoints.ts";

const documentWith = (name: string): OpenAPIObject => ({
  openapi: "3.1.0",
  info: { title: "global-names", version: "1" },
  paths: {
    "/thing": {
      get: {
        operationId: "getThing",
        parameters: [
          { in: "query", name: "q", schema: { type: "string" } },
          { in: "header", name: "h", schema: { type: "string" } },
        ],
        responses: {
          "200": { description: "ok", content: { "application/json": { schema: { type: "string" } } } },
          "400": {
            description: "bad",
            content: { "application/json": { schema: { $ref: `#/components/schemas/${name}` } } },
          },
        },
      },
    },
  },
  components: {
    schemas: { [name]: { type: "object", required: ["code"], properties: { code: { type: "integer" } } } },
  },
});

const directory = join(__dirname, "tmp/global-schema-names");

describe("a schema named after a global the client uses is renamed, so it can't shadow that global", () => {
  test("an Error schema loads beside the client's error class", async () => {
    mkdirSync(directory, { recursive: true });
    const file = join(directory, "error.ts");
    writeFileSync(file, generateFile({ ...mapOpenApiEndpoints(documentWith("Error")), runtime: "arktype" }));
    const module = (await import(pathToFileURL(file).href + `?t=${Date.now()}`)) as {
      Schema_Error: Type;
      TypedStatusError: new (response: { status: number; statusText: string }) => Error;
    };

    const error = new module.TypedStatusError({ status: 400, statusText: "Bad Request" });
    expect(error).toBeInstanceOf(Error);
    expect(module.Schema_Error.allows({ code: 1 })).toBe(true);
    expect(module.Schema_Error.allows({})).toBe(false);
    expect(module).not.toHaveProperty("Error");
  });

  test.each(["Blob", "Error", "Headers", "Math", "Promise", "ReadableStream", "URL", "URLSearchParams"])(
    "the client typechecks with a %s schema",
    { timeout: 60_000 },
    async (name) => {
      const ts = await import("typescript");
      mkdirSync(directory, { recursive: true });
      const file = join(directory, `${name}.ts`);
      writeFileSync(file, generateFile({ ...mapOpenApiEndpoints(documentWith(name)), runtime: "arktype" }));
      const program = ts.createProgram([file], {
        strict: true,
        noEmit: true,
        skipLibCheck: true,
        target: ts.ScriptTarget.ES2022,
        module: ts.ModuleKind.ESNext,
        moduleResolution: ts.ModuleResolutionKind.Bundler,
        lib: ["lib.es2022.d.ts", "lib.dom.d.ts"],
      });
      const diagnostics = ts.getPreEmitDiagnostics(program);
      expect(diagnostics.map((d) => ts.flattenDiagnosticMessageText(d.messageText, "\n"))).toEqual([]);
    },
  );
});
