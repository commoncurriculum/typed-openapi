import { expect, test } from "vitest";
import { type } from "arktype";
import { openApiToIr } from "../src/schema-ir/openapi-to-ir.ts";
import { arktypeAdapter } from "../src/runtimes/arktype/index.ts";
import { createEmitCtx } from "../src/runtimes/types.ts";
import { resolveValidationPolicy } from "../src/runtimes/validation.ts";

test("arktype emits `not: {type: null}` as every other JSON type, with no narrow callback", () => {
  const node = openApiToIr({ not: { type: "null" } }, { getRefName: (r) => r });
  const source = arktypeAdapter.emitNode(node, createEmitCtx(resolveValidationPolicy("strict")));
  const validate = new Function("type", `return ${source}`)(type) as (value: unknown) => unknown;
  const accepts = (value: unknown) => !(validate(value) instanceof type.errors);

  expect(source).not.toContain(".narrow(");
  for (const value of ["", "a", 0, 1.5, true, false, {}, { a: 1 }, [], [null]]) {
    expect([value, accepts(value)]).toEqual([value, true]);
  }
  expect(accepts(null)).toBe(false);
  expect(accepts(undefined)).toBe(false);
});
