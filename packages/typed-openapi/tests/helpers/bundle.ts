import { join } from "node:path";
import { build, type Rollup } from "vite";

/** Bundles `directory/app.ts` with Vite, packages left external, and returns the unminified code. */
export const bundleApp = async (directory: string): Promise<string> => {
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
  return output
    .flatMap(({ output: chunks }) => chunks)
    .map((chunk) => (chunk.type === "chunk" ? chunk.code : ""))
    .join("\n");
};
