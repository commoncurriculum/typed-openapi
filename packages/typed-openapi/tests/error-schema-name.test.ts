import { expect, test } from "vitest";
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { pathToFileURL } from "node:url";
import type { OpenAPIObject } from "openapi3-ts/oas31";
import type { Type } from "arktype";
import { generateFile } from "../src/generator.ts";
import { mapOpenApiEndpoints } from "../src/map-openapi-endpoints.ts";

test("a schema named Error doesn't replace the global the client's error class extends", async () => {
  const doc = {
    openapi: "3.1.0",
    info: { title: "error-schema", version: "1" },
    paths: {
      "/thing": {
        get: {
          operationId: "getThing",
          responses: {
            "200": { description: "ok", content: { "application/json": { schema: { type: "string" } } } },
            "400": {
              description: "bad",
              content: { "application/json": { schema: { $ref: "#/components/schemas/Error" } } },
            },
          },
        },
      },
    },
    components: {
      schemas: {
        Error: { type: "object", required: ["code"], properties: { code: { type: "integer" } } },
      },
    },
  } as OpenAPIObject;
  const directory = join(__dirname, "tmp/error-schema-name");
  mkdirSync(directory, { recursive: true });
  const file = join(directory, "client.ts");
  writeFileSync(file, generateFile({ ...mapOpenApiEndpoints(doc), runtime: "arktype", includeClient: true }));

  const module = (await import(pathToFileURL(file).href + `?t=${Date.now()}`)) as {
    Error: Type;
    TypedStatusError: new (response: { status: number; statusText: string }) => Error;
  };

  const error = new module.TypedStatusError({ status: 400, statusText: "Bad Request" });
  expect(error).toBeInstanceOf(globalThis.Error);
  expect(error.message).toBe("HTTP 400: Bad Request");
  expect(module.Error.allows({ code: 1 })).toBe(true);
  expect(module.Error.allows({})).toBe(false);
});
