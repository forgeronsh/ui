import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    include: [
      "apps/*/src/**/*.test.ts",
      "packages/*/src/**/*.test.ts",
      "packages/ui/tokens/*.test.ts",
    ],
    passWithNoTests: true,
  },
});
