import { readdirSync, readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { BASE_ITEM, THEME_ITEM } from "./build";
import { MERGED, MERGES } from "../../merges";
import { atoms, blocks, groupOf } from "../../registry";
import { buildFor, entries, fonts, registryFor, sources } from "./registry";

// Vitest hands `?raw` CSS and `?inline` fonts over empty: read them from the disk here.
const packages = new URL("../../../../../packages/", import.meta.url);
for (const path of sources.keys()) {
  if (path.endsWith(".css")) sources.set(path, readFileSync(new URL(path, packages), "utf8"));
}
for (const file of readdirSync(new URL("ui/tokens/fonts/", packages))) {
  fonts[file] = "data:font/otf;base64,AAAA";
}

describe("the shadcn registry of the gallery", () => {
  const registry = registryFor(new URL("https://ui.forgeron.sh"));

  it("has an item per entry, the shared one and the theme", () => {
    expect(registry.items.size).toBe(entries.length + 2);
    expect(registry.items.get(BASE_ITEM)?.files?.map((f) => f.target)).toEqual([
      "components/forgeron/cx.ts",
      "components/forgeron/forgeron.css",
    ]);
    expect(registry.items.get(THEME_ITEM)?.cssVars?.dark?.primary).toBe("#ff4f1f");
    expect(registry.index.items).toHaveLength(registry.items.size);
  });

  it("ships no import a user project cannot resolve, and no token of ours unprefixed", () => {
    for (const item of registry.items.values()) {
      for (const file of item.files ?? []) {
        expect(file.content, `${item.name}: ${file.target}`).not.toMatch(/["']@forgeron\//);
        expect(file.content, `${item.name}: ${file.target}`).not.toMatch(
          /var\(--(bg|ink|line|accent|danger|space-\d+)\)/,
        );
      }
    }
  });

  it("gives the button with what it imports, not the shared files", () => {
    const button = registry.items.get("button")!;
    expect(button.registryDependencies).toEqual(["https://ui.forgeron.sh/r/forgeron.json"]);
    const targets = button.files!.map((f) => f.target);
    expect(targets).toContain("components/forgeron/button.tsx");
    expect(targets).toContain("components/forgeron/led.tsx");
    expect(targets).not.toContain("components/forgeron/cx.ts");
  });

  it("marks an incubating entry with its status and its own URL, and leaves the others alone", () => {
    const button = entries.find((e) => e.slug === "button")!;
    const built = buildFor(new URL("https://ui.forgeron.sh"), [
      button,
      { ...button, slug: "button-incubating", status: "incubating" },
    ]);
    expect(built.items.get("button")?.meta).toBeUndefined();
    expect(built.items.get("button-incubating")?.meta).toEqual({
      status: "incubating",
      url: "https://ui.forgeron.sh/r/incubating/button-incubating.json",
    });
    expect(built.index.items.find((i) => i.name === "button-incubating")?.meta?.url).toContain(
      "/r/incubating/",
    );
  });

  it("keeps every stable item at the root of the registry", () => {
    for (const e of entries.filter((e) => e.status !== "incubating")) {
      expect(registry.items.get(e.slug)?.meta).toBeUndefined();
    }
  });

  it("files the generic items as primitives, not blocks (UI-39)", () => {
    for (const slug of [
      "stat",
      "table",
      "board",
      "data-grid",
      "drawer",
      "app-shell",
      "pager",
      "detail-list",
      "settings-group",
      "tool-card",
      "selection-bar",
    ]) {
      expect([slug, groupOf(slug)]).toEqual([slug, "Atoms"]);
      expect([slug, registry.items.get(slug)?.type]).toEqual([slug, "registry:ui"]);
    }
  });

  it("has no entry for the 22 merged presets, and their parents install them (UI-39)", () => {
    // 15 entries of UI-39 point 3, then 7 of point 4 (the collection view and the issue views).
    expect(MERGED.size).toBe(22);
    for (const slug of MERGED) {
      expect([slug, registry.items.has(slug)]).toEqual([slug, false]);
    }
    for (const [parent, children] of Object.entries(MERGES)) {
      const entry = [...atoms, ...blocks].find((e) => e.slug === parent)!;
      const item = registry.items.get(parent)!;
      expect([parent, item !== undefined]).toEqual([parent, true]);
      expect(entry.presets?.map((p) => p.slug)).toEqual(children);
      for (const child of entry.presets ?? []) {
        for (const name of child.imports) expect(entry.imports).toContain(name);
      }
    }
    // IconButton is defined in identity.tsx: the button's item carries it with the button itself.
    expect(registry.items.get("button")!.files!.map((f) => f.target)).toContain(
      "components/forgeron/identity.tsx",
    );
  });
});
