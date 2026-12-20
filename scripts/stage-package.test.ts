import { describe, expect, it } from "vitest";
import { lastVersion, stageManifest } from "./stage-package.ts";

const manifest = {
  name: "@forgeron/ui",
  version: "0.0.0",
  private: true,
  exports: { ".": "./src/index.ts" },
  publishConfig: { access: "public", exports: { ".": "./dist/index.js" } },
  dependencies: { "@forgeron/shaders": "workspace:*", "react-markdown": "10.1.0" },
  devDependencies: { "@ui/tsconfig": "workspace:*" },
};

describe("lastVersion", () => {
  it("takes the highest tag of the package, not of another", () => {
    const tags = ["font-v0.1.0", "font-v0.10.0", "font-v0.9.0", "ui-v3.0.0", "v9.9.9", "font-vx"];
    expect(lastVersion("font", tags)).toBe("0.10.0");
    expect(lastVersion("shaders", tags)).toBeUndefined();
  });
});

describe("stageManifest", () => {
  it("applies publishConfig, pins the siblings and drops what is not published", () => {
    const out = stageManifest(manifest, "1.2.3", () => "0.4.0");
    expect(out.version).toBe("1.2.3");
    expect(out.private).toBeUndefined();
    expect(out.exports).toEqual({ ".": "./dist/index.js" });
    expect(out.dependencies).toEqual({ "@forgeron/shaders": "0.4.0", "react-markdown": "10.1.0" });
    expect(out.devDependencies).toBeUndefined();
    expect(out.publishConfig).toEqual({ access: "public" });
  });

  it("stops when a sibling was never released", () => {
    expect(() => stageManifest(manifest, "1.0.0", () => undefined)).toThrow(
      /release shaders first/,
    );
  });

  it("refuses a version with a v or a suffix", () => {
    expect(() => stageManifest(manifest, "v1.0.0", () => "1.0.0")).toThrow(/X\.Y\.Z/);
  });
});
