import { existsSync, readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import type { Atom } from "../types";

// The registry items of the kit (`public/r/<item>.json`, written by `bun scripts/registry.ts` before
// every build): which item a part comes from, and its source. Build time only (Astro frontmatter).

interface Item {
  name: string;
  files: Array<{ path: string; content?: string }>;
}

const dir = join(process.cwd(), "public", "r");
const items: Item[] = existsSync(dir)
  ? readdirSync(dir)
      .filter((f) => f.endsWith(".json") && f !== "registry.json")
      .map((f) => JSON.parse(readFileSync(join(dir, f), "utf8")) as Item)
      .filter((i) => i.name !== "forgeron" && i.name !== "forgeron-styles")
  : [];

const EXPORT = /export\s+(?:default\s+)?(?:async\s+)?(?:function|const|class)\s+(\w+)/g;
const byName = new Map<string, Item>();
for (const item of items) {
  for (const file of item.files) {
    if (!file.path.endsWith(".tsx") || !file.content) continue;
    for (const m of file.content.matchAll(EXPORT)) {
      if (m[1] && !byName.has(m[1])) byName.set(m[1], item);
    }
  }
}

export interface PartItem {
  /** `bunx shadcn@latest add @forgeron/<name>`. */
  name: string;
  /** `components/forgeron/button.tsx`. */
  path: string;
  source: string;
}

/** The registry item a part is installed from, by the first name it imports that an item exports. */
export function itemOf(entry: Pick<Atom, "imports">): PartItem | undefined {
  for (const name of entry.imports) {
    const item = byName.get(name);
    const file = item?.files.find((f) => f.path.endsWith(".tsx") && f.content);
    if (item && file?.content) {
      return {
        name: item.name,
        path: `components/forgeron/${file.path.split("/").pop() ?? file.path}`,
        source: file.content,
      };
    }
  }
  return undefined;
}
