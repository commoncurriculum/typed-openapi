import { describe, expect, test } from "vitest";
import { z } from "zod";
import { type } from "arktype";
import { openApiToIr } from "../src/schema-ir/openapi-to-ir.ts";
import { irToTs } from "../src/schema-ir/ir-to-ts.ts";
import { arktypeAdapter } from "../src/runtimes/arktype/index.ts";
import { zodAdapter } from "../src/runtimes/zod/index.ts";
import { createEmitCtx } from "../src/runtimes/types.ts";
import { resolveValidationPolicy } from "../src/runtimes/validation.ts";

const ctx = createEmitCtx(resolveValidationPolicy("strict"));
const toIr = (schema: unknown) => openApiToIr(schema, { getRefName: (r) => r });

const validators = (schema: unknown) => {
  const node = toIr(schema);
  const ark = new Function("type", `return ${arktypeAdapter.emitNode(node, ctx)}`)(type) as (v: unknown) => unknown;
  const zod = new Function("z", `return ${zodAdapter.emitNode(node, ctx)}`)(z) as z.ZodType;
  return {
    arktype: (value: unknown) => !(ark(value) instanceof type.errors),
    zod: (value: unknown) => zod.safeParse(value).success,
  };
};

describe("enum on array and object schemas", () => {
  const members = {
    type: "array",
    items: { type: "string" },
    enum: [
      ["attributes", "title"],
      ["attributes", "owner", "email"],
    ],
  };

  test("an array enum allows only the listed arrays", () => {
    expect(irToTs(toIr(members))).toBe(
      `((["attributes", "title"] | ["attributes", "owner", "email"]) & Array<string>)`,
    );
    for (const [runtime, accepts] of Object.entries(validators(members))) {
      expect([runtime, accepts(["attributes", "title"])]).toEqual([runtime, true]);
      expect([runtime, accepts(["attributes", "owner", "email"])]).toEqual([runtime, true]);
      expect([runtime, accepts(["attributes", "owner"])]).toEqual([runtime, false]);
      expect([runtime, accepts(["attributes", "title", "x"])]).toEqual([runtime, false]);
      expect([runtime, accepts("attributes")]).toEqual([runtime, false]);
    }
  });

  test("listed values the type forbids are dropped", () => {
    const schema = { type: "array", items: { type: "string" }, enum: [["a"], "a", { a: 1 }, null] };
    for (const [runtime, accepts] of Object.entries(validators(schema))) {
      expect([runtime, accepts(["a"])]).toEqual([runtime, true]);
      expect([runtime, accepts("a")]).toEqual([runtime, false]);
      expect([runtime, accepts({ a: 1 })]).toEqual([runtime, false]);
      expect([runtime, accepts(null)]).toEqual([runtime, false]);
    }
  });

  test("an object enum allows only the listed objects", () => {
    const schema = { type: "object", enum: [{ unit: "day" }, { unit: "week" }] };
    for (const [runtime, accepts] of Object.entries(validators(schema))) {
      expect([runtime, accepts({ unit: "day" })]).toEqual([runtime, true]);
      expect([runtime, accepts({ unit: "year" })]).toEqual([runtime, false]);
      expect([runtime, accepts([{ unit: "day" }])]).toEqual([runtime, false]);
      expect([runtime, accepts({ unit: "day", extra: 1 })]).toEqual([runtime, false]);
    }
  });

  test("required drops listed objects without the key, even with no properties", () => {
    const schema = { type: "object", required: ["a"], enum: [{ a: 1 }, { b: 2 }] };
    for (const [runtime, accepts] of Object.entries(validators(schema))) {
      expect([runtime, accepts({ a: 1 })]).toEqual([runtime, true]);
      expect([runtime, accepts({ b: 2 })]).toEqual([runtime, false]);
    }
  });

  test("the schema's other keywords still apply to listed values", () => {
    const items = { type: "array", items: { type: "string" }, enum: [["a"], [1]] };
    const bounded = { type: "array", items: { type: "string" }, maxItems: 1, enum: [["a"], ["a", "b"]] };
    const required = {
      type: "object",
      required: ["unit"],
      properties: { unit: { type: "string" } },
      enum: [{ unit: "day" }, {}],
    };
    for (const [runtime, accepts] of Object.entries(validators(items))) {
      expect([runtime, accepts(["a"])]).toEqual([runtime, true]);
      expect([runtime, accepts([1])]).toEqual([runtime, false]);
    }
    for (const [runtime, accepts] of Object.entries(validators(bounded))) {
      expect([runtime, accepts(["a"])]).toEqual([runtime, true]);
      expect([runtime, accepts(["a", "b"])]).toEqual([runtime, false]);
    }
    for (const [runtime, accepts] of Object.entries(validators(required))) {
      expect([runtime, accepts({ unit: "day" })]).toEqual([runtime, true]);
      expect([runtime, accepts({})]).toEqual([runtime, false]);
    }
  });
});
