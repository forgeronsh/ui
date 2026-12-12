import { defineConfig } from "tsdown";

export default defineConfig({
  entry: { index: "src/index.ts", "dom/index": "src/dom/index.ts" },
  format: "esm",
  dts: true,
  clean: true,
  fixedExtension: false,
  outDir: "dist",
});
