import { describe, expect, test } from "vitest";
import { z } from "zod";
import { type } from "arktype";
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { pathToFileURL } from "node:url";
import type { OpenAPIObject } from "openapi3-ts/oas31";
import { generateFile } from "../src/generator.ts";
import { mapOpenApiEndpoints } from "../src/map-openapi-endpoints.ts";
import { openApiToIr } from "../src/schema-ir/openapi-to-ir.ts";
import { arktypeAdapter } from "../src/runtimes/arktype/index.ts";
import { createEmitCtx } from "../src/runtimes/types.ts";
import { resolveValidationPolicy } from "../src/runtimes/validation.ts";
import { zodAdapter } from "../src/runtimes/zod/index.ts";

describe("uniqueItems / minProperties / maxProperties", () => {
  test("zod emits refine for uniqueItems and property counts", () => {
    const node = openApiToIr(
      {
        type: "object",
        minProperties: 1,
        maxProperties: 3,
        properties: {
          tags: {
            type: "array",
            items: { type: "string" },
            uniqueItems: true,
          },
        },
      },
      { getRefName: (r) => r },
    );
    const src = zodAdapter.emitNode(node, createEmitCtx(resolveValidationPolicy("strict")));
    expect(src).toContain("uniqueItems");
    expect(src).toContain("minProperties");
    expect(src).toContain("maxProperties");

    const schema = new Function("z", `return ${src}`)(z) as z.ZodType;
    expect(schema.safeParse({ tags: ["a", "b"] }).success).toBe(true);
    expect(schema.safeParse({ tags: ["a", "a"] }).success).toBe(false);
    expect(schema.safeParse({}).success).toBe(false); // minProperties 1
  });
});

describe("arktype array length and uniqueness", () => {
  const schema = {
    type: "object",
    required: ["tags"],
    properties: {
      tags: { type: "array", items: { type: "string" }, minItems: 1, maxItems: 2, uniqueItems: true },
      pair: { type: "array", items: { type: "number" }, minItems: 2, maxItems: 2 },
    },
  };

  const cases = [
    { value: { tags: ["a"] }, ok: true },
    { value: { tags: ["a", "b"] }, ok: true },
    { value: { tags: [] }, ok: false },
    { value: { tags: ["a", "b", "c"] }, ok: false },
    { value: { tags: ["a", "a"] }, ok: false },
    { value: { tags: ["a"], pair: [1, 2] }, ok: true },
    { value: { tags: ["a"], pair: [1] }, ok: false },
  ];

  test("plain schemas", () => {
    const node = openApiToIr(schema, { getRefName: (r) => r });
    const src = arktypeAdapter.emitNode(node, createEmitCtx(resolveValidationPolicy("strict")));
    const validate = new Function("type", `return ${src}`)(type) as (value: unknown) => unknown;
    for (const { value, ok } of cases) {
      expect([value, !(validate(value) instanceof type.errors)]).toEqual([value, ok]);
    }
  });

  test("schemas inside a recursive type.module", async () => {
    const doc = {
      openapi: "3.1.0",
      info: { title: "array-bounds", version: "1" },
      paths: {},
      components: {
        schemas: {
          Node: {
            ...schema,
            properties: {
              ...schema.properties,
              children: { type: "array", items: { $ref: "#/components/schemas/Node" }, maxItems: 1 },
              parents: { type: "array", items: { $ref: "#/components/schemas/Node" }, minItems: 1 },
              twins: { type: "array", items: { $ref: "#/components/schemas/Node" }, minItems: 2, maxItems: 2 },
              cousins: { type: "array", items: { $ref: "#/components/schemas/Node" }, uniqueItems: true },
            },
          },
        },
      },
    } as OpenAPIObject;
    const source = generateFile({ ...mapOpenApiEndpoints(doc), runtime: "arktype", schemasOnly: true });
    const directory = join(__dirname, "tmp/array-bounds");
    mkdirSync(directory, { recursive: true });
    const file = join(directory, "schemas.ts");
    writeFileSync(file, source);
    const { Node } = (await import(pathToFileURL(file).href + `?t=${Date.now()}`)) as {
      Node: (value: unknown) => unknown;
    };
    for (const { value, ok } of cases) {
      expect([value, !(Node(value) instanceof type.errors)]).toEqual([value, ok]);
    }
    const child = { tags: ["a"] };
    expect(Node({ tags: ["a"], children: [child] }) instanceof type.errors).toBe(false);
    expect(Node({ tags: ["a"], children: [child, child] }) instanceof type.errors).toBe(true);
    expect(Node({ tags: ["a"], parents: [child] }) instanceof type.errors).toBe(false);
    expect(Node({ tags: ["a"], parents: [] }) instanceof type.errors).toBe(true);
    expect(Node({ tags: ["a"], twins: [child, child] }) instanceof type.errors).toBe(false);
    expect(Node({ tags: ["a"], twins: [child] }) instanceof type.errors).toBe(true);
    expect(Node({ tags: ["a"], twins: [child, child, child] }) instanceof type.errors).toBe(true);
    expect(Node({ tags: ["a"], cousins: [child, { tags: ["b"] }] }) instanceof type.errors).toBe(false);
    expect(Node({ tags: ["a"], cousins: [child, child] }) instanceof type.errors).toBe(true);
    expect(Node({ tags: ["a"], cousins: [{ tags: ["a"] }, { tags: ["a"] }] }) instanceof type.errors).toBe(true);
  });

  test("nullable items with bounds inside a recursive type.module", async () => {
    const doc = {
      openapi: "3.0.3",
      info: { title: "nullable-bounds", version: "1" },
      paths: {},
      components: {
        schemas: {
          Node: {
            type: "object",
            properties: {
              a: {
                type: "array",
                minItems: 1,
                maxItems: 2,
                items: { allOf: [{ $ref: "#/components/schemas/Node" }], nullable: true },
              },
              b: { type: "array", items: { allOf: [{ $ref: "#/components/schemas/Node" }], nullable: true } },
            },
          },
        },
      },
    } as OpenAPIObject;
    const source = generateFile({ ...mapOpenApiEndpoints(doc), runtime: "arktype", schemasOnly: true });
    const directory = join(__dirname, "tmp/array-bounds");
    mkdirSync(directory, { recursive: true });
    const file = join(directory, "nullable.ts");
    writeFileSync(file, source);
    const { Node } = (await import(pathToFileURL(file).href + `?t=${Date.now()}`)) as {
      Node: (value: unknown) => unknown;
    };
    expect(Node({ a: [null, {}] }) instanceof type.errors).toBe(false);
    expect(Node({ a: [] }) instanceof type.errors).toBe(true);
    expect(Node({ a: [{}, {}, {}] }) instanceof type.errors).toBe(true);
    expect(Node({ b: [null] }) instanceof type.errors).toBe(false);
    expect(Node({ b: { b: [] } }) instanceof type.errors).toBe(true);
  });

  test("uniqueItems compares objects by value, in any key order", () => {
    const node = openApiToIr(
      { type: "array", items: { type: "object" }, uniqueItems: true },
      { getRefName: (ref) => ref },
    );
    const validate = new Function(
      "type",
      `return ${arktypeAdapter.emitNode(node, createEmitCtx(resolveValidationPolicy("strict")))}`,
    )(type) as (value: unknown) => unknown;
    expect(
      validate([
        { a: 1, b: 2 },
        { a: 1, b: 3 },
      ]) instanceof type.errors,
    ).toBe(false);
    expect(
      validate([
        { a: 1, b: 2 },
        { b: 2, a: 1 },
      ]) instanceof type.errors,
    ).toBe(true);
  });

  test("a schema named Set", async () => {
    const doc = {
      openapi: "3.1.0",
      info: { title: "set", version: "1" },
      paths: {},
      components: {
        schemas: { Set: { type: "array", items: { type: "string" }, uniqueItems: true } },
      },
    } as OpenAPIObject;
    const source = generateFile({ ...mapOpenApiEndpoints(doc), runtime: "arktype", schemasOnly: true });
    const directory = join(__dirname, "tmp/array-bounds");
    mkdirSync(directory, { recursive: true });
    const file = join(directory, "set.ts");
    writeFileSync(file, source);
    const { Set } = (await import(pathToFileURL(file).href + `?t=${Date.now()}`)) as {
      Set: (value: unknown) => unknown;
    };
    expect(Set(["a", "b"]) instanceof type.errors).toBe(false);
    expect(Set(["a", "a"]) instanceof type.errors).toBe(true);
  });

  test("uniqueItems compares the input, before defaults fill items", async () => {
    const doc = {
      openapi: "3.1.0",
      info: { title: "defaults", version: "1" },
      paths: {},
      components: {
        schemas: {
          Item: { type: "object", properties: { a: { type: "integer", default: 1 } } },
          List: { type: "array", uniqueItems: true, items: { $ref: "#/components/schemas/Item" } },
        },
      },
    } as OpenAPIObject;
    const source = generateFile({ ...mapOpenApiEndpoints(doc), runtime: "arktype", schemasOnly: true });
    const directory = join(__dirname, "tmp/array-bounds");
    mkdirSync(directory, { recursive: true });
    const file = join(directory, "defaults.ts");
    writeFileSync(file, source);
    const { List } = (await import(pathToFileURL(file).href + `?t=${Date.now()}`)) as Record<
      string,
      (value: unknown) => unknown
    >;
    expect(List!([{}, { a: 1 }]) instanceof type.errors).toBe(false);
    expect(List!([{ a: 1 }, { a: 1 }]) instanceof type.errors).toBe(true);
    expect(List!([{ a: "x" }]) instanceof type.errors).toBe(true);
  });

  test("uniqueItems after the date and bigint transforms", async () => {
    const doc = {
      openapi: "3.1.0",
      info: { title: "transforms", version: "1" },
      paths: {},
      components: {
        schemas: {
          Dates: { type: "array", items: { type: "string", format: "date-time" }, uniqueItems: true },
          Ids: {
            type: "array",
            items: { type: "object", properties: { id: { type: "integer", format: "int64" } } },
            uniqueItems: true,
          },
        },
      },
    } as OpenAPIObject;
    const source = generateFile({
      ...mapOpenApiEndpoints(doc),
      runtime: "arktype",
      schemasOnly: true,
      transformDates: true,
      transformBigInt: true,
    });
    const directory = join(__dirname, "tmp/array-bounds");
    mkdirSync(directory, { recursive: true });
    const file = join(directory, "transforms.ts");
    writeFileSync(file, source);
    const { Dates, Ids } = (await import(pathToFileURL(file).href + `?t=${Date.now()}`)) as Record<
      string,
      (value: unknown) => unknown
    >;
    const accepts = (validate: (value: unknown) => unknown, value: unknown) =>
      !(validate(value) instanceof type.errors);
    expect(accepts(Dates!, ["2024-01-01T00:00:00Z", "2024-01-02T00:00:00Z"])).toBe(true);
    expect(accepts(Dates!, ["2024-01-01T00:00:00Z", "2024-01-01T00:00:00Z"])).toBe(false);
    expect(accepts(Dates!, ["2024-01-01T00:00:00Z", "2024-01-01T00:00:00.000Z"])).toBe(true);
    expect(accepts(Dates!, ["2024-01-01T00:00:00Z", 1])).toBe(false);
    expect((Dates!(["2024-01-01T00:00:00Z"]) as Date[])[0]).toBeInstanceOf(Date);
    expect(accepts(Ids!, [{ id: 1 }, { id: 2 }])).toBe(true);
    expect(accepts(Ids!, [{ id: 1 }, { id: 1 }])).toBe(false);
  });
});
