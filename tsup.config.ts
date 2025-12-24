import { defineConfig } from "tsup";

export default defineConfig([
  {
    entry: { index: "src/index.ts" },
    format: ["esm", "cjs"],
    dts: true,
    splitting: false,
    sourcemap: true,
    clean: true,
    minify: false,
    shims: true,
    treeshake: true,
    outDir: "dist",
    target: "es2022",
  },
  {
    entry: { cli: "src/cli/index.ts" },
    format: ["esm"],
    dts: true,
    splitting: false,
    sourcemap: true,
    clean: false,
    minify: false,
    shims: true,
    treeshake: true,
    outDir: "dist",
    target: "es2022",
    banner: {
      js: "#!/usr/bin/env node",
    },
  },
]);
