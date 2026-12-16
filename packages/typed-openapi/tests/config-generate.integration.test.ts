import { describe, expect, test, vi } from "vitest";
import { mkdirSync, writeFileSync, rmSync, readFileSync, existsSync } from "node:fs";
import { join, relative } from "node:path";
import { $RefParser } from "@apidevtools/json-schema-ref-parser";
import { generateClientFiles } from "../src/generate-client-files.ts";

const tmp = join(__dirname, "../tmp/config-generate-integration");
const pkgRoot = join(__dirname, "..");

describe("generateClientFiles + config file integration", () => {
  test("runtime clients emit declaration sidecars by default and allow opting out", async () => {
    rmSync(tmp, { recursive: true, force: true });
    mkdirSync(tmp, { recursive: true });
    const specPath = join(tmp, "runtime-types.openapi.json");
    writeFileSync(
      specPath,
      JSON.stringify({
        openapi: "3.0.3",
        info: { title: "runtime types", version: "1" },
        paths: { "/hello": { get: { operationId: "getHello", responses: { "200": { description: "ok" } } } } },
      }),
    );

    const runtimeOutput = join(tmp, "runtime.ts");
    await generateClientFiles(specPath, { output: runtimeOutput, runtime: "zod", format: false });
    expect(existsSync(join(tmp, "runtime.types.d.ts"))).toBe(true);

    const optOutOutput = join(tmp, "runtime-opt-out.ts");
    await generateClientFiles(specPath, { output: optOutOutput, runtime: "zod", runtimeTypes: false, format: false });
    expect(existsSync(join(tmp, "runtime-opt-out.types.d.ts"))).toBe(false);

    const typesOnlyOutput = join(tmp, "types-only.ts");
    await generateClientFiles(specPath, { output: typesOnlyOutput, runtime: "none", format: false });
    expect(existsSync(join(tmp, "types-only.types.d.ts"))).toBe(false);
  });

  test("refuses documents that aren't OpenAPI 3 and 3.2 features it doesn't read", async () => {
    rmSync(tmp, { recursive: true, force: true });
    mkdirSync(tmp, { recursive: true });
    const specPath = join(tmp, "unsupported.json");
    const write = (document: object) => writeFileSync(specPath, JSON.stringify(document));
    const generate = () => generateClientFiles(specPath, { output: join(tmp, "out.ts"), runtime: "none" });
    const info = { title: "unsupported", version: "1" };
    const ok = { responses: { "200": { description: "ok" } } };

    write({ swagger: "2.0", info, paths: {} });
    await expect(generate()).rejects.toThrow('is not an OpenAPI 3 document: its "openapi" field is undefined');
    write({ openapi: "3.2.0", info, paths: { "/search": { query: ok } } });
    await expect(generate()).rejects.toThrow('/search: OpenAPI 3.2 "query" isn\'t supported');
    write({ openapi: "3.2.0", info, paths: { "/x": { additionalOperations: { LINK: ok } } } });
    await expect(generate()).rejects.toThrow('/x: OpenAPI 3.2 "additionalOperations" isn\'t supported');
    write({
      openapi: "3.2.0",
      info,
      paths: { "/x": { get: { ...ok, parameters: [{ $ref: "#/components/parameters/Q" }] } } },
      components: { parameters: { Q: { in: "querystring", name: "q", content: {} } } },
    });
    await expect(generate()).rejects.toThrow('/x: OpenAPI 3.2 "querystring" parameters aren\'t supported');
    write({
      openapi: "3.2.0",
      info,
      paths: { "/x": { parameters: [{ in: "querystring", name: "q", content: {} }], get: ok } },
    });
    await expect(generate()).rejects.toThrow('/x: OpenAPI 3.2 "querystring" parameters aren\'t supported');
    write({
      openapi: "3.2.0",
      info,
      paths: { "/x": { get: { ...ok, parameters: [{ in: "querystring", name: "q", content: {} }] } } },
    });
    await expect(generate()).rejects.toThrow('/x: OpenAPI 3.2 "querystring" parameters aren\'t supported');
  });

  test("--modules writes an arktype module tree into a directory named after the input", async () => {
    rmSync(tmp, { recursive: true, force: true });
    mkdirSync(tmp, { recursive: true });
    const specPath = join(tmp, "api.json");
    writeFileSync(
      specPath,
      JSON.stringify({
        openapi: "3.1.0",
        info: { title: "modules", version: "1" },
        paths: { "/hello": { get: { operationId: "getHello", responses: { "200": { description: "ok" } } } } },
        components: { schemas: { Pet: { type: "object", properties: { name: { type: "string" } } } } },
      }),
    );

    await generateClientFiles(specPath, { runtime: "arktype", modules: true, format: false });
    expect(existsSync(join(tmp, "api.json.arktype/schemas/Pet.ts"))).toBe(true);
    expect(existsSync(join(tmp, "api.json.arktype/endpoints/get_GetHello.ts"))).toBe(true);
    writeFileSync(join(tmp, "api.json.arktype/schemas/handwritten.ts"), "export const kept = 1;\n");

    writeFileSync(
      specPath,
      JSON.stringify({
        openapi: "3.1.0",
        info: { title: "modules", version: "1" },
        paths: { "/bye": { get: { operationId: "getBye", responses: { "200": { description: "ok" } } } } },
        components: { schemas: { Cat: { type: "object", properties: { name: { type: "string" } } } } },
      }),
    );
    await generateClientFiles(specPath, { runtime: "arktype", modules: true, format: false });
    expect(existsSync(join(tmp, "api.json.arktype/schemas/Cat.ts"))).toBe(true);
    expect(existsSync(join(tmp, "api.json.arktype/schemas/Pet.ts"))).toBe(false);
    expect(existsSync(join(tmp, "api.json.arktype/endpoints/get_GetHello.ts"))).toBe(false);
    expect(existsSync(join(tmp, "api.json.arktype/schemas/handwritten.ts"))).toBe(true);

    writeFileSync(join(tmp, "outside.ts"), "export const kept = 1;\n");
    writeFileSync(join(tmp, "api.json.arktype/.typed-openapi-modules.json"), JSON.stringify(["../outside.ts"]));
    await generateClientFiles(specPath, { runtime: "arktype", modules: true, format: false });
    expect(existsSync(join(tmp, "outside.ts"))).toBe(true);

    await expect(
      generateClientFiles(specPath, { runtime: "arktype", modules: true, tanstack: true, format: false }),
    ).rejects.toThrow("--modules writes no client");
  });

  test("accepts OpenAPI 3.2 documents and still resolves their refs", async () => {
    rmSync(tmp, { recursive: true, force: true });
    mkdirSync(tmp, { recursive: true });
    const specPath = join(tmp, "openapi-3.2.json");
    writeFileSync(
      specPath,
      JSON.stringify({
        openapi: "3.2.0",
        info: { title: "3.2", version: "1" },
        paths: {
          "/pets": {
            get: {
              operationId: "listPets",
              responses: {
                "200": {
                  description: "ok",
                  content: { "application/json": { schema: { $ref: "#/components/schemas/Pet" } } },
                },
              },
            },
          },
        },
        components: {
          schemas: { Pet: { type: "object", required: ["name"], properties: { name: { type: "string" } } } },
        },
      }),
    );

    const output = join(tmp, "openapi-3.2.ts");
    await generateClientFiles(specPath, { output, runtime: "none", format: false });
    const client = readFileSync(output, "utf8");
    expect(client).toContain("export type Pet = { name: string }");
    expect(client).toContain("Schemas.Pet");

    writeFileSync(
      specPath,
      JSON.stringify({
        openapi: "3.2.0",
        info: { title: "3.2", version: "1" },
        paths: { "/x": { $ref: "#/missing" } },
      }),
    );
    await expect(generateClientFiles(specPath, { output, runtime: "none", format: false })).rejects.toThrow(/missing/);
  });

  test("writes HTTP input output to inputDir when no output is specified", async () => {
    rmSync(tmp, { recursive: true, force: true });
    mkdirSync(tmp, { recursive: true });

    const bundle = vi.spyOn($RefParser.prototype, "bundle").mockResolvedValue({
      openapi: "3.0.3",
      info: { title: "remote", version: "1" },
      paths: {},
    } as never);

    try {
      const input = "https://schemas.example.test/openapi.json";
      const inputDir = relative(pkgRoot, join(tmp, "remote-output"));

      await generateClientFiles(input, { inputDir });

      expect(existsSync(join(tmp, "remote-output", "openapi.json.client.ts"))).toBe(true);
      expect(existsSync(join(pkgRoot, "https:/schemas.example.test"))).toBe(false);

      const output = relative(pkgRoot, join(tmp, "explicit-output.ts"));
      await generateClientFiles(input, { inputDir, output });
      expect(existsSync(join(tmp, "explicit-output.ts"))).toBe(true);
    } finally {
      bundle.mockRestore();
    }
  });

  test("config enables msw, tanstack, transformDates without CLI flags", async () => {
    rmSync(tmp, { recursive: true, force: true });
    mkdirSync(tmp, { recursive: true });

    const openapiPath = join(tmp, "mini.openapi.json");
    writeFileSync(
      openapiPath,
      JSON.stringify({
        openapi: "3.0.3",
        info: { title: "mini", version: "1" },
        paths: {
          "/hello": {
            get: {
              operationId: "getHello",
              responses: {
                "200": {
                  description: "ok",
                  content: {
                    "application/json": {
                      schema: {
                        type: "object",
                        required: ["at", "id"],
                        properties: {
                          at: { type: "string", format: "date-time" },
                          id: { type: "integer", format: "int64" },
                        },
                      },
                    },
                  },
                },
              },
            },
          },
        },
      }),
    );

    // generateClientFiles joins output with process.cwd() — use paths relative to pkg root
    const outRel = relative(pkgRoot, join(tmp, "out.client.ts"));
    const configPath = join(tmp, "typed-openapi.config.json");
    writeFileSync(
      configPath,
      JSON.stringify({
        runtime: "none",
        output: outRel,
        tanstack: true,
        msw: true,
        mswBaseUrl: "https://mini.test",
        transformDates: true,
        transformBigInt: true,
        format: false,
      }),
    );

    const prevCwd = process.cwd();
    process.chdir(pkgRoot);
    try {
      await generateClientFiles(relative(pkgRoot, openapiPath), { config: configPath });
    } finally {
      process.chdir(prevCwd);
    }

    expect(existsSync(join(tmp, "out.client.ts"))).toBe(true);
    expect(existsSync(join(tmp, "tanstack.client.ts"))).toBe(true);
    expect(existsSync(join(tmp, "msw.handlers.ts"))).toBe(true);

    const client = readFileSync(join(tmp, "out.client.ts"), "utf8");
    expect(client).toContain("at: Date");
    expect(client).toContain("id: bigint");
    expect(client).toContain("__reviveTransforms");

    const msw = readFileSync(join(tmp, "msw.handlers.ts"), "utf8");
    expect(msw).toContain("https://mini.test");
    expect(msw).toContain("export const handlers");
    expect(msw).toContain("export const mock = {");
    expect(msw).not.toContain("export const getGet");

    const tanstack = readFileSync(join(tmp, "tanstack.client.ts"), "utf8");
    expect(tanstack).toContain("infiniteQueryOptions");
    expect(tanstack).toContain("queryKeyFactory");
  });

  test("config input alone drives generateClientFiles when CLI input omitted", async () => {
    rmSync(tmp, { recursive: true, force: true });
    mkdirSync(tmp, { recursive: true });

    const realSpec = join(tmp, "only-config.json");
    writeFileSync(
      realSpec,
      JSON.stringify({
        openapi: "3.0.3",
        info: { title: "cfg", version: "1" },
        paths: {
          "/from-config": {
            get: {
              operationId: "getFromConfig",
              responses: { "200": { description: "ok" } },
            },
          },
        },
      }),
    );

    const outRel = relative(pkgRoot, join(tmp, "from-config.client.ts"));
    const configPath = join(tmp, "typed-openapi.config.json");
    writeFileSync(
      configPath,
      JSON.stringify({
        input: relative(pkgRoot, realSpec),
        output: outRel,
        format: false,
      }),
    );

    const prevCwd = process.cwd();
    process.chdir(pkgRoot);
    try {
      await generateClientFiles(undefined, { config: configPath });
    } finally {
      process.chdir(prevCwd);
    }

    const out = readFileSync(join(tmp, "from-config.client.ts"), "utf8");
    expect(out).toContain('"/from-config"');
  });

  test("a config file turns on --modules", async () => {
    rmSync(tmp, { recursive: true, force: true });
    mkdirSync(tmp, { recursive: true });
    const spec = join(tmp, "modules.json");
    writeFileSync(
      spec,
      JSON.stringify({
        openapi: "3.1.0",
        info: { title: "cfg", version: "1" },
        paths: {},
        components: { schemas: { Pet: { type: "object", properties: { name: { type: "string" } } } } },
      }),
    );
    const configPath = join(tmp, "typed-openapi.config.json");
    writeFileSync(configPath, JSON.stringify({ runtime: "arktype", modules: true, format: false }));

    await generateClientFiles(spec, { config: configPath });

    expect(existsSync(join(tmp, "modules.json.arktype/schemas/Pet.ts"))).toBe(true);
  });

  test("CLI input wins over config input", async () => {
    rmSync(tmp, { recursive: true, force: true });
    mkdirSync(tmp, { recursive: true });

    const realSpec = join(tmp, "real.json");
    const fakeSpec = join(tmp, "fake.json");
    writeFileSync(
      realSpec,
      JSON.stringify({
        openapi: "3.0.3",
        info: { title: "real", version: "1" },
        paths: {
          "/real": {
            get: {
              operationId: "getReal",
              responses: { "200": { description: "ok" } },
            },
          },
        },
      }),
    );
    writeFileSync(
      fakeSpec,
      JSON.stringify({
        openapi: "3.0.3",
        info: { title: "fake", version: "1" },
        paths: {
          "/fake": {
            get: {
              operationId: "getFake",
              responses: { "200": { description: "ok" } },
            },
          },
        },
      }),
    );

    const outRel = relative(pkgRoot, join(tmp, "from-cli.client.ts"));
    const configPath = join(tmp, "typed-openapi.config.json");
    writeFileSync(
      configPath,
      JSON.stringify({
        input: relative(pkgRoot, fakeSpec),
        output: outRel,
        format: false,
      }),
    );

    const prevCwd = process.cwd();
    process.chdir(pkgRoot);
    try {
      await generateClientFiles(relative(pkgRoot, realSpec), { config: configPath });
    } finally {
      process.chdir(prevCwd);
    }

    const out = readFileSync(join(tmp, "from-cli.client.ts"), "utf8");
    expect(out).toContain('"/real"');
    expect(out).not.toContain('"/fake"');
  });

  test("openapi.additionalPropertiesDefault opts into OpenAPI open objects", async () => {
    rmSync(tmp, { recursive: true, force: true });
    mkdirSync(tmp, { recursive: true });
    const specPath = join(tmp, "objects.openapi.json");
    writeFileSync(
      specPath,
      JSON.stringify({
        openapi: "3.0.3",
        info: { title: "objects", version: "1" },
        paths: {},
        components: {
          schemas: {
            User: {
              type: "object",
              required: ["id", "name"],
              properties: { id: { type: "integer" }, name: { type: "string" } },
            },
          },
        },
      }),
    );

    const closedOut = join(tmp, "closed.ts");
    await generateClientFiles(specPath, { output: closedOut, runtime: "zod", schemasOnly: true, format: false });
    const closed = readFileSync(closedOut, "utf8");
    expect(closed).toContain("export const User");
    expect(closed).not.toContain("catchall");

    const openOut = join(tmp, "open.ts");
    await generateClientFiles(specPath, {
      output: openOut,
      runtime: "zod",
      schemasOnly: true,
      format: false,
      openapi: { additionalPropertiesDefault: true },
    });
    expect(readFileSync(openOut, "utf8")).toContain("catchall(z.unknown())");
  });
});
