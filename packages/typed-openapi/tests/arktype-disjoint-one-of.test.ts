import { describe, expect, test } from "vitest";
import { type } from "arktype";
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { pathToFileURL } from "node:url";
import type { OpenAPIObject } from "openapi3-ts/oas31";
import { generateFile } from "../src/generator.ts";
import { mapOpenApiEndpoints } from "../src/map-openapi-endpoints.ts";

type Validator = (value: unknown) => unknown;

const generate = async (name: string, schemas: Record<string, unknown>, additionalPropertiesDefault = false) => {
  const doc = {
    openapi: "3.1.0",
    info: { title: name, version: "1" },
    paths: {},
    components: { schemas },
  } as OpenAPIObject;
  const source = generateFile({
    ...mapOpenApiEndpoints(doc, { openapi: { additionalPropertiesDefault } }),
    runtime: "arktype",
    schemasOnly: true,
  });
  const directory = join(__dirname, "tmp/arktype-disjoint-one-of");
  mkdirSync(directory, { recursive: true });
  const file = join(directory, `${name}.ts`);
  writeFileSync(file, source);
  const module = (await import(pathToFileURL(file).href + `?t=${Date.now()}`)) as Record<string, Validator>;
  const accepts = (schema: string, value: unknown) => !(module[schema]!(value) instanceof type.errors);
  return { source, accepts };
};

const exactlyOneCheck = /allows\(data\)/;

describe("arktype oneOf without an exactly-one check when members cannot overlap", () => {
  test("members with different required literal tags", async () => {
    const { source, accepts } = await generate("tagged", {
      Cat: {
        type: "object",
        required: ["kind", "lives"],
        properties: { kind: { type: "string", enum: ["cat"] }, lives: { type: "integer" } },
      },
      Dog: {
        type: "object",
        required: ["kind"],
        properties: { kind: { type: "string", enum: ["dog"] }, good: { type: "boolean" } },
      },
      Pet: { oneOf: [{ $ref: "#/components/schemas/Cat" }, { $ref: "#/components/schemas/Dog" }] },
    });

    expect(source).not.toMatch(exactlyOneCheck);
    expect(accepts("Pet", { kind: "cat", lives: 9 })).toBe(true);
    expect(accepts("Pet", { kind: "dog" })).toBe(true);
    expect(accepts("Pet", { kind: "cat" })).toBe(false);
    expect(accepts("Pet", { kind: "bird" })).toBe(false);
    expect(accepts("Pet", {})).toBe(false);
  });

  test("members of different JSON types", async () => {
    const { source, accepts } = await generate("domains", {
      Id: { oneOf: [{ type: "string" }, { type: "integer" }, { type: "null" }] },
    });

    expect(source).not.toMatch(exactlyOneCheck);
    expect(accepts("Id", "a")).toBe(true);
    expect(accepts("Id", 1)).toBe(true);
    expect(accepts("Id", null)).toBe(true);
    expect(accepts("Id", true)).toBe(false);
  });

  test("a tag that only a sibling allOf member requires", async () => {
    const { source, accepts } = await generate(
      "sibling-required",
      {
        Filter: {
          allOf: [
            {
              type: "object",
              required: ["operator"],
              properties: { operator: { type: "string" }, values: { type: "array" } },
            },
            {
              oneOf: [
                { type: "object", properties: { operator: { type: "string", enum: ["equals"] } } },
                {
                  type: "object",
                  properties: {
                    operator: { type: "string", enum: ["gt"] },
                    values: { type: "array", items: { type: "number" } },
                  },
                },
              ],
            },
          ],
        },
      },
      true,
    );

    expect(source).not.toMatch(exactlyOneCheck);
    expect(accepts("Filter", { operator: "equals", values: [1, 2] })).toBe(true);
    expect(accepts("Filter", { operator: "gt", values: [1] })).toBe(true);
    expect(accepts("Filter", { operator: "gt", values: ["x"] })).toBe(false);
    expect(accepts("Filter", { operator: "lt", values: [1] })).toBe(false);
  });

  test("keeps the check when an optional tag lets one value match both members", async () => {
    const { source, accepts } = await generate("optional-tag", {
      Shape: {
        oneOf: [
          { type: "object", properties: { kind: { type: "string", enum: ["a"] } } },
          { type: "object", properties: { kind: { type: "string", enum: ["b"] } } },
        ],
      },
    });

    expect(source).toMatch(exactlyOneCheck);
    expect(accepts("Shape", { kind: "a" })).toBe(true);
    expect(accepts("Shape", { kind: "b" })).toBe(true);
    expect(accepts("Shape", {})).toBe(false);
  });

  test("keeps the check when members share values", async () => {
    const { source, accepts } = await generate("shared-values", {
      Level: {
        oneOf: [
          { type: "string", enum: ["low", "mid"] },
          { type: "string", enum: ["mid", "high"] },
        ],
      },
    });

    expect(source).toMatch(exactlyOneCheck);
    expect(accepts("Level", "low")).toBe(true);
    expect(accepts("Level", "high")).toBe(true);
    expect(accepts("Level", "mid")).toBe(false);
  });

  test("members that recurse into the oneOf before their tag", async () => {
    const { source, accepts } = await generate("recursive-tagged", {
      Tree: { oneOf: [{ $ref: "#/components/schemas/A" }, { $ref: "#/components/schemas/B" }] },
      A: {
        type: "object",
        required: ["child", "kind"],
        properties: { child: { $ref: "#/components/schemas/Tree" }, kind: { const: "a" } },
      },
      B: {
        type: "object",
        required: ["child", "kind"],
        properties: { child: { $ref: "#/components/schemas/Tree" }, kind: { const: "b" } },
      },
    });

    expect(source).not.toMatch(exactlyOneCheck);
    expect(accepts("Tree", { kind: "c", child: {} })).toBe(false);
    expect(accepts("Tree", {})).toBe(false);
  });

  test("recursive members that can overlap keep the check", async () => {
    const { source } = await generate("recursive-overlap", {
      Node: {
        oneOf: [
          { type: "object", required: ["next"], properties: { next: { $ref: "#/components/schemas/Node" } } },
          { type: "object", required: ["next"], properties: { next: { $ref: "#/components/schemas/Node" } } },
        ],
      },
    });

    expect(source).toMatch(exactlyOneCheck);
  });

  test("an object enum beside an overlapping object", async () => {
    const { accepts } = await generate("object-enum-overlap", {
      Choice: {
        oneOf: [
          { type: "object", enum: [{ a: 1 }] },
          { type: "object", required: ["a"], properties: { a: { type: "integer" } } },
        ],
      },
    });

    expect(accepts("Choice", { a: 2 })).toBe(true);
    expect(accepts("Choice", { a: 1 })).toBe(false);
    expect(accepts("Choice", { a: "x" })).toBe(false);
  });

  test.each(["none", "zod", "arktype"] as const)(
    "%s generates members that recurse only through unions, keeping the check",
    (runtime) => {
      const doc = {
        openapi: "3.1.0",
        info: { title: "recursive-unions", version: "1" },
        paths: {},
        components: {
          schemas: {
            A: { anyOf: [{ type: "string" }, { $ref: "#/components/schemas/B" }] },
            B: { anyOf: [{ type: "number" }, { $ref: "#/components/schemas/A" }] },
            C: { oneOf: [{ $ref: "#/components/schemas/A" }, { type: "boolean" }] },
          },
        },
      } as OpenAPIObject;

      const source = generateFile({ ...mapOpenApiEndpoints(doc), runtime, schemasOnly: true });

      if (runtime === "arktype") expect(source).toMatch(exactlyOneCheck);
      else expect(source).toContain("C");
    },
  );
});
