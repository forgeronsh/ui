import { describe, expect, it } from "vitest";
import { buildRegistry, indexOf } from "./registry";

describe("the shadcn registry of the kit", async () => {
  const items = await buildRegistry();
  const byName = new Map(items.map((item) => [item.name, item]));

  it("has unique names and a file with content for each item", () => {
    expect(byName.size).toBe(items.length);
    const bad: string[] = [];
    for (const item of items) {
      if (item.name === "forgeron") continue;
      if (item.files.length === 0) bad.push(`${item.name}: no file`);
      for (const file of item.files) {
        if (!file.content) bad.push(`${item.name}: ${file.path} is empty`);
        if (!file.target.startsWith("components/forgeron/"))
          bad.push(`${item.name}: ${file.target}`);
      }
    }
    expect(bad).toEqual([]);
  });

  it("points every registry dependency at an item that exists", () => {
    const missing: string[] = [];
    for (const item of items) {
      for (const dep of item.registryDependencies ?? []) {
        const name = dep.replace(/^.*\/r\//, "").replace(/\.json$/, "");
        if (!byName.has(name)) missing.push(`${item.name} needs ${name}`);
      }
    }
    expect(missing).toEqual([]);
  });

  it("installs a button with the helpers it imports and the styles", () => {
    const button = byName.get("button");
    expect(button?.registryDependencies?.some((dep) => dep.endsWith("/cx.json"))).toBe(true);
    expect(button?.registryDependencies?.some((dep) => dep.endsWith("/forgeron-styles.json"))).toBe(
      true,
    );
    expect(button?.meta?.exports).toContain("Button");
  });

  it("declares the kit's packages as installable tarballs, never workspace:*", () => {
    const workspace = items.flatMap((item) =>
      (item.dependencies ?? []).filter((dep) => dep.includes("workspace:")),
    );
    expect(workspace).toEqual([]);
    expect(
      byName
        .get("workspace")
        ?.dependencies?.some((dep) => dep.startsWith("@forgeron/icons@https://")),
    ).toBe(true);
  });

  it("inlines the fonts into the styles and leaves no file url behind", () => {
    const styles = byName.get("forgeron-styles");
    const all = styles?.files.map((file) => file.content).join("\n") ?? "";
    expect(all).toContain("data:font/woff2;base64,");
    for (const face of ["Forgeron Text", "Forgeron Pixel", "Forgeron Pixel Mono"]) {
      expect(all).toContain(`font-family: "${face}"`);
    }
    expect(all).not.toMatch(/geist/i);
    expect(all).not.toContain("@forgeron/font/fonts.css");
    expect(all).not.toMatch(/url\("\.{1,2}\/[^"]*fonts\//);
  });

  it("writes an index without file contents", () => {
    const index = indexOf(items) as { items: { files: object[] }[] };
    expect(JSON.stringify(index)).not.toContain("base64");
    expect(index.items.length).toBe(items.length);
  });
});
