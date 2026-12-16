import { $RefParser } from "@apidevtools/json-schema-ref-parser";
import type { OpenAPIObject } from "openapi3-ts/oas31";
import { basename, join, dirname, isAbsolute, resolve } from "pathe";
import { type } from "arktype";
import { mkdir, mkdtemp, readdir, rename, rm, writeFile } from "fs/promises";
import type { RuntimeModule } from "./runtimes/arktype/modules.ts";
import {
  allowedRuntimes,
  generateFile,
  generateArktypeModules,
  generateRuntimeTypeDeclarations,
  DEFAULT_SUCCESS_STATUS_CODES,
  DEFAULT_ERROR_STATUS_CODES,
  type GeneratorOptions,
} from "./generator.ts";
import { mapOpenApiEndpoints } from "./map-openapi-endpoints.ts";
import { generateTanstackQueryFile } from "./tanstack-query.generator.ts";
import { prettify } from "./format.ts";
import type { NameTransformOptions, OpenapiConfig } from "./types.ts";
import { generateDefaultFetcher } from "./default-fetcher.generator.ts";
import { generateMswFile } from "./msw.generator.ts";
import {
  findDefaultConfigPath,
  loadConfig,
  mergeConfigWithCli,
  applyGeneratorOptionDefaults,
  validationFromConfig,
} from "./config.ts";

const cwd = process.cwd();
const now = new Date();

async function ensureDir(dirPath: string): Promise<void> {
  try {
    await mkdir(dirPath, { recursive: true });
  } catch (error) {
    console.error(`Error ensuring directory: ${(error as Error).message}`);
  }
}

const validationOptionSchema = type("'loose' | 'formats' | 'strict'").or(
  type({
    "preset?": "'loose' | 'formats' | 'strict'",
    "formats?": "boolean",
    "stringConstraints?": "boolean",
    "numberConstraints?": "boolean",
    "arrayConstraints?": "boolean",
    "objectConstraints?": "boolean",
  }),
);

export const optionsSchema = type({
  "output?": "string",
  "inputDir?": "string",
  "runtime?": allowedRuntimes,
  "validation?": validationOptionSchema,
  "config?": "string",
  "format?": "boolean | 'true' | 'false'",
  "tanstack?": "boolean | string",
  "msw?": "boolean | string",
  "mswFaker?": "boolean",
  "mswBaseUrl?": "string",
  "defaultFetcher?": type("boolean | string").or(
    type({
      "envApiBaseUrl?": "string",
      "clientPath?": "string",
      "fetcherName?": "string",
      "apiName?": "string",
    }),
  ),
  "schemasOnly?": "boolean",
  "modules?": "boolean",
  "includeClient?": "boolean | 'true' | 'false'",
  "jsdoc?": "boolean | 'true' | 'false'",
  "includeDescriptions?": "boolean | 'true' | 'false'",
  "successStatusCodes?": "string",
  "errorStatusCodes?": "string",
  "transformDates?": "boolean",
  "transformBigInt?": "boolean",
  "runtimeTypes?": "boolean",
  "includeDeprecated?": type("('endpoints'|'schemas'|'properties')[]").or("string"),
  "openapi?": type({
    "additionalPropertiesDefault?": "boolean",
  }),
  "openapiAdditionalPropertiesDefault?": "boolean",
});

export type GenerateClientFilesOptions = typeof optionsSchema.infer & {
  nameTransform?: NameTransformOptions;
  /** Custom schema transform (function). See `SchemaTransform`. Config files only (TS/JS). */
  transformSchema?: GeneratorOptions["transformSchema"];
  /** From CLI `--endpoint` (cac may pass string | string[]) */
  endpoint?: string | string[];
  /** From CLI `--schema` */
  schema?: string | string[];
  treeShakeSchemas?: boolean;
  filterEndpoints?: GeneratorOptions["filterEndpoints"];
  filterSchemas?: GeneratorOptions["filterSchemas"];
  endpointPatterns?: string[];
  schemaPatterns?: string[];
  schemaNaming?: GeneratorOptions["schemaNaming"];
  shouldNameSchema?: GeneratorOptions["shouldNameSchema"];
  "schema-naming"?: GeneratorOptions["schemaNaming"];
  client?: GeneratorOptions["client"];
  validateSide?: GeneratorOptions["validateSide"];
  "validate-side"?: GeneratorOptions["validateSide"];
  coerce?: boolean;
  msw?: boolean | string;
  mswFaker?: boolean;
  mswBaseUrl?: string;
  transformDates?: boolean;
  transformBigInt?: boolean;
  "transform-dates"?: boolean;
  "transform-bigint"?: boolean;
  runtimeTypes?: boolean;
  includeDescriptions?: boolean | "true" | "false";
  /** OpenAPI schema interpretation (omitted-keyword defaults, etc.). */
  openapi?: OpenapiConfig;
  "openapi-additional-properties-default"?: boolean;
};

function parseBooleanOption(value: boolean | "true" | "false" | undefined) {
  if (value === "false") {
    return false;
  }

  if (value === "true") {
    return true;
  }

  return value;
}

const asStringArray = (value: string | string[] | undefined): string[] | undefined => {
  if (value === undefined) return undefined;
  return Array.isArray(value) ? value : [value];
};

const parseIncludeDeprecatedOption = (
  value: GeneratorOptions["includeDeprecated"] | string | undefined,
): GeneratorOptions["includeDeprecated"] => {
  if (value === undefined) return undefined;
  return Array.isArray(value)
    ? value
    : (value.split(",").map((item) => item.trim()) as GeneratorOptions["includeDeprecated"]);
};

const getHttpInputFilename = (input: string): string | undefined => {
  try {
    const url = new URL(input);
    if (url.protocol !== "http:" && url.protocol !== "https:") return undefined;
    const segments = url.pathname.split("/").filter(Boolean);
    return segments[segments.length - 1] ?? "openapi";
  } catch {
    return undefined;
  }
};

const modulesMarker = ".typed-openapi-modules";

/** Builds the whole directory beside the old one, then swaps it in, so no module of an older spec survives. */
async function writeModulesDirectory(output: string, modules: RuntimeModule[], format: boolean): Promise<void> {
  const outputPath = resolve(output);
  const paths = new Map<string, string>();
  for (const { path } of modules) {
    const clash = paths.get(path.toLowerCase());
    if (clash) throw new Error(`${clash} and ${path} differ only in case, so not every filesystem can hold both`);
    paths.set(path.toLowerCase(), path);
  }
  const existing = await readdir(outputPath).catch((error: NodeJS.ErrnoException) => {
    if (error.code === "ENOENT") return undefined;
    if (error.code === "ENOTDIR") throw new Error(`${outputPath} is a file; --modules writes a directory there`);
    throw error;
  });
  if (existing?.length && !existing.includes(modulesMarker)) {
    throw new Error(`${outputPath} has files --modules didn't write; it replaces the whole directory, so pick another`);
  }
  await ensureDir(dirname(outputPath));
  const staging = await mkdtemp(`${outputPath}.tmp-`);
  const previous = `${staging}.previous`;
  try {
    // One at a time: a spec has hundreds of modules, more than a default open-file limit allows at once.
    for (const { path, content } of modules) {
      const filePath = join(staging, path);
      await ensureDir(dirname(filePath));
      await writeFile(filePath, await prettify(content, { enabled: format, filePath }));
    }
    await writeFile(join(staging, modulesMarker), "");
    if (existing) await rename(outputPath, previous);
    await rename(staging, outputPath).catch(async (error) => {
      if (existing) await rename(previous, outputPath);
      throw error;
    });
    await rm(previous, { recursive: true, force: true });
  } finally {
    await rm(staging, { recursive: true, force: true });
  }
}

export async function generateClientFiles(input: string | undefined, options: GenerateClientFilesOptions) {
  const configPath = options.config ?? findDefaultConfigPath(cwd);
  const fileConfig = configPath ? await loadConfig(configPath) : undefined;
  if (configPath) console.log(`Using config ${configPath}`);

  const merged = applyGeneratorOptionDefaults(
    mergeConfigWithCli(fileConfig, options as Record<string, unknown>) as GenerateClientFilesOptions,
  ) as GenerateClientFilesOptions;
  const runtime = (merged.runtime ?? "none") as NonNullable<GenerateClientFilesOptions["runtime"]>;
  if (merged.modules && runtime !== "arktype") throw new Error("--modules only supports --runtime arktype");
  if (merged.modules && (merged.schemasOnly || merged.tanstack || merged.defaultFetcher || merged.msw)) {
    throw new Error(
      "--modules writes every schema and endpoint and no client, so it can't be combined with --schemas-only, --tanstack, --default-fetcher or --msw",
    );
  }

  // Prefer CLI positional input; fall back to config `input`.
  const resolvedInput = input || (merged as { input?: string }).input;
  if (!resolvedInput) {
    throw new Error("No OpenAPI input: pass a path argument or set `input` in typed-openapi.config.(ts|json)");
  }
  // swagger-parser's bundle refuses any `openapi` version it doesn't list (3.2 included); its ref parser doesn't.
  const openApiDoc = (await new $RefParser().bundle(resolvedInput)) as OpenAPIObject;
  if (typeof openApiDoc.openapi !== "string" || !openApiDoc.openapi.startsWith("3.")) {
    throw new Error(
      `${resolvedInput} is not an OpenAPI 3 document: its "openapi" field is ${JSON.stringify(openApiDoc.openapi)}`,
    );
  }

  const includeDeprecated = parseIncludeDeprecatedOption(merged.includeDeprecated) ?? ["schemas", "properties"];
  const additionalPropertiesDefault =
    merged.openapiAdditionalPropertiesDefault === true ||
    options["openapi-additional-properties-default"] === true ||
    merged.openapi?.additionalPropertiesDefault === true;

  const ctx = mapOpenApiEndpoints(openApiDoc, {
    ...(merged.nameTransform ? { nameTransform: merged.nameTransform } : {}),
    ...(merged.transformSchema ? { transformSchema: merged.transformSchema } : {}),
    includeDeprecatedEndpoints: includeDeprecated.includes("endpoints"),
    ...(additionalPropertiesDefault ? { openapi: { additionalPropertiesDefault: true } } : {}),
  });
  console.log(`Found ${ctx.endpointList.length} endpoints`);

  // Parse success status codes if provided
  const successStatusCodes = merged.successStatusCodes
    ? (merged.successStatusCodes.split(",").map((code) => parseInt(code.trim(), 10)) as readonly number[])
    : undefined;

  // Parse error status codes if provided
  const errorStatusCodes = merged.errorStatusCodes
    ? (merged.errorStatusCodes.split(",").map((code) => parseInt(code.trim(), 10)) as readonly number[])
    : undefined;

  // Convert string boolean to actual boolean
  const includeClient = parseBooleanOption(merged.includeClient);
  const jsdoc = parseBooleanOption(merged.jsdoc) ?? true;
  const includeDescriptions = parseBooleanOption(merged.includeDescriptions) ?? false;
  const shouldFormat = parseBooleanOption(merged.format) ?? false;

  const validation = validationFromConfig(merged.validation);

  const endpointPatterns = asStringArray(options.endpoint) ?? merged.endpointPatterns ?? options.endpointPatterns;
  const schemaPatterns = asStringArray(options.schema) ?? merged.schemaPatterns ?? options.schemaPatterns;
  const treeShakeSchemas = options.treeShakeSchemas ?? merged.treeShakeSchemas;

  const generatorOptions: GeneratorOptions = {
    ...ctx,
    runtime,
    ...(validation ? { validation } : {}),
    schemasOnly: merged.schemasOnly ?? false,
    ...(options.nameTransform ? { nameTransform: options.nameTransform } : {}),
    ...(merged.transformSchema ? { transformSchema: merged.transformSchema } : {}),
    includeClient: includeClient ?? true,
    jsdoc,
    includeDescriptions,
    includeDeprecated,
    successStatusCodes: successStatusCodes ?? DEFAULT_SUCCESS_STATUS_CODES,
    errorStatusCodes: errorStatusCodes ?? DEFAULT_ERROR_STATUS_CODES,
    ...(endpointPatterns ? { endpointPatterns } : {}),
    ...(schemaPatterns ? { schemaPatterns } : {}),
    ...(treeShakeSchemas !== undefined ? { treeShakeSchemas } : {}),
    ...(options.filterEndpoints ? { filterEndpoints: options.filterEndpoints } : {}),
    ...(options.filterSchemas ? { filterSchemas: options.filterSchemas } : {}),
    ...(() => {
      const schemaNaming = options.schemaNaming ?? options["schema-naming"] ?? merged.schemaNaming;
      return schemaNaming ? { schemaNaming } : {};
    })(),
    ...(options.shouldNameSchema ? { shouldNameSchema: options.shouldNameSchema } : {}),
    ...(() => {
      const client = options.client ?? merged.client;
      return client ? { client } : {};
    })(),
    ...(() => {
      const validateSide = options.validateSide ?? options["validate-side"] ?? merged.validateSide;
      return validateSide ? { validateSide } : {};
    })(),
    ...(options.coerce !== undefined || merged.coerce !== undefined
      ? { coerce: (options.coerce ?? merged.coerce)! }
      : {}),
    ...(() => {
      const transformDates =
        options.transformDates ?? options["transform-dates"] ?? (merged as { transformDates?: boolean }).transformDates;
      return transformDates ? { transformDates: true } : {};
    })(),
    ...(() => {
      const transformBigInt =
        options.transformBigInt ??
        options["transform-bigint"] ??
        (merged as { transformBigInt?: boolean }).transformBigInt;
      return transformBigInt ? { transformBigInt: true } : {};
    })(),
  };

  const suffix = merged.modules ? `.${runtime}` : `.${runtime === "none" ? "client" : runtime}.ts`;
  const httpInputFilename = getHttpInputFilename(resolvedInput);
  const defaultOutput =
    httpInputFilename && merged.inputDir ? join(merged.inputDir, httpInputFilename + suffix) : resolvedInput + suffix;
  const output = merged.output ?? defaultOutput;
  const outputPath = isAbsolute(output) ? output : join(cwd, output);

  if (merged.modules) {
    const modules = generateArktypeModules(generatorOptions);
    await writeModulesDirectory(outputPath, modules, shouldFormat);
    console.log(`Generated ${modules.length} modules in ${outputPath}, done in ${Date.now() - now.getTime()}ms !`);
    return;
  }
  const runtimeTypes = runtime !== "none" && (merged.runtimeTypes ?? true);
  const runtimeTypesPath = outputPath.endsWith(".ts")
    ? `${outputPath.slice(0, -3)}.types.d.ts`
    : `${outputPath}.types.d.ts`;
  // Use the runtime `.js` specifier so NodeNext consumers resolve the sibling `.d.ts`
  // without needing `allowImportingTsExtensions`. The import is type-only and erased from JS.
  const runtimeTypesImport = `./${basename(runtimeTypesPath, ".d.ts")}.js`;
  const content = await prettify(
    generateFile({
      ...generatorOptions,
      ...(runtimeTypes ? { runtimeTypeDeclarations: runtimeTypesImport } : {}),
    }),
    { enabled: shouldFormat, filePath: outputPath },
  );

  console.log("Generating client...", outputPath);
  await ensureDir(dirname(outputPath));
  await writeFile(outputPath, content);

  if (runtimeTypes) {
    const declarationContent = await prettify(generateRuntimeTypeDeclarations(generatorOptions), {
      enabled: shouldFormat,
      filePath: runtimeTypesPath,
    });
    console.log("Generating runtime declarations...", runtimeTypesPath);
    await writeFile(runtimeTypesPath, declarationContent);
  }

  if (options.tanstack || merged.tanstack) {
    const tanstackOpt = options.tanstack ?? merged.tanstack;
    let tanstackOutputPath: string;
    if (typeof tanstackOpt === "string" && isAbsolute(tanstackOpt)) {
      tanstackOutputPath = tanstackOpt;
    } else {
      tanstackOutputPath = join(
        dirname(outputPath),
        typeof tanstackOpt === "string" ? tanstackOpt : `tanstack.client.ts`,
      );
    }
    const tanstackContent = await prettify(
      await generateTanstackQueryFile({
        ...generatorOptions,
        relativeApiClientPath: "./" + basename(outputPath),
        client: generatorOptions.client ?? (runtime === "effect" || runtime === "effect3" ? "effect" : "promise"),
      }),
      { enabled: shouldFormat, filePath: tanstackOutputPath },
    );
    console.log("Generating tanstack client...", tanstackOutputPath);
    await ensureDir(dirname(tanstackOutputPath));
    await writeFile(tanstackOutputPath, tanstackContent);
  }

  const defaultFetcherOpt =
    options.defaultFetcher ?? (merged as { defaultFetcher?: typeof options.defaultFetcher }).defaultFetcher;
  if (defaultFetcherOpt) {
    const fetcherOpts =
      typeof defaultFetcherOpt === "object" && defaultFetcherOpt !== null
        ? defaultFetcherOpt
        : ({} as { envApiBaseUrl?: string; clientPath?: string; fetcherName?: string; apiName?: string });
    const defaultFetcherContent = generateDefaultFetcher({
      envApiBaseUrl: fetcherOpts.envApiBaseUrl,
      clientPath: fetcherOpts.clientPath ?? `./${basename(outputPath)}`,
      fetcherName: fetcherOpts.fetcherName,
      apiName: fetcherOpts.apiName,
      client: generatorOptions.client ?? (runtime === "effect" || runtime === "effect3" ? "effect" : "promise"),
      doc: openApiDoc,
    });
    let defaultFetcherOutputPath: string;
    if (typeof defaultFetcherOpt === "string" && isAbsolute(defaultFetcherOpt)) {
      defaultFetcherOutputPath = defaultFetcherOpt;
    } else {
      defaultFetcherOutputPath = join(
        dirname(outputPath),
        typeof defaultFetcherOpt === "string" ? defaultFetcherOpt : `api.client.ts`,
      );
    }
    const formattedDefaultFetcherContent = await prettify(defaultFetcherContent, {
      enabled: shouldFormat,
      filePath: defaultFetcherOutputPath,
    });
    console.log("Generating default fetcher...", defaultFetcherOutputPath);
    await ensureDir(dirname(defaultFetcherOutputPath));
    await writeFile(defaultFetcherOutputPath, formattedDefaultFetcherContent);
  }

  const mswOpt = options.msw ?? (merged as { msw?: boolean | string }).msw;
  if (mswOpt) {
    let mswOutputPath: string;
    if (typeof mswOpt === "string" && isAbsolute(mswOpt)) {
      mswOutputPath = mswOpt;
    } else {
      mswOutputPath = join(dirname(outputPath), typeof mswOpt === "string" ? mswOpt : `msw.handlers.ts`);
    }
    const mswContent = await prettify(
      generateMswFile({
        endpointList: generatorOptions.endpointList,
        doc: openApiDoc,
        schemaByName: Object.fromEntries(
          generatorOptions.refs.getOrderedSchemas().map(([node, infos]) => [infos.normalized, node]),
        ),
        faker: Boolean(options.mswFaker ?? (merged as { mswFaker?: boolean }).mswFaker),
        baseUrl: options.mswBaseUrl ?? (merged as { mswBaseUrl?: string }).mswBaseUrl ?? "*",
      }),
      { enabled: shouldFormat, filePath: mswOutputPath },
    );
    console.log("Generating MSW handlers...", mswOutputPath);
    await ensureDir(dirname(mswOutputPath));
    await writeFile(mswOutputPath, mswContent);
  }

  console.log(`Done in ${new Date().getTime() - now.getTime()}ms !`);
}
