import { defineConfig } from "tsdown";

export default defineConfig({
  entry: { index: "src/index.ts", "architecture-fixtures": "src/architecture/fixtures.ts" },
  format: "esm",
  dts: true,
  clean: true,
  fixedExtension: false,
  outDir: "dist",
});
