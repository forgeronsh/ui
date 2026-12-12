// The 15 entries that became presets or parts of another (UI-39 point 3). Their exports in
// `@forgeron/ui` stay (IconButton has 5 consumers); only the gallery page and the registry item go:
// the parent's page documents the child, and the parent's item installs the child's files.
import type { Atom } from "./types";

/** Parent slug to the slugs of its presets, in the order the page shows them. */
export const MERGES: Readonly<Record<string, ReadonlyArray<string>>> = {
  "dropdown-menu": ["menu", "action-menu"],
  dialog: ["modal", "alert-dialog"],
  command: ["command-palette"],
  "date-picker": ["date-range-picker"],
  "number-input": ["money-input", "currency-picker"],
  badge: ["tag", "chip"],
  select: ["native-select"],
  resizable: ["split-pane"],
  "input-group": ["search-box"],
  button: ["icon-button"],
  "diff-view": ["version-compare"],
  // UI-39 point 4: the four pieces of a collection screen, and the issue views as presets of the
  // generic record views (their exports stay).
  "collection-view": ["view-header", "filter-bar", "display-menu", "list-view"],
  "record-list": ["issue-list", "projects-table"],
  "record-board": ["issue-board"],
};

/** Every merged slug. */
export const MERGED: ReadonlySet<string> = new Set(Object.values(MERGES).flat());

/**
 * The list without the merged entries, each parent carrying its presets (their imports join its own
 * so that its registry item installs them). `pool` holds every entry the presets are looked up in.
 */
export function foldMerges(list: ReadonlyArray<Atom>, pool: ReadonlyArray<Atom>): Atom[] {
  const bySlug = new Map(pool.map((a) => [a.slug, a]));
  return list
    .filter((a) => !MERGED.has(a.slug))
    .map((a) => {
      const slugs = MERGES[a.slug];
      if (!slugs) return a;
      const presets = slugs.map((s) => {
        const child = bySlug.get(s);
        if (!child) throw new Error(`${a.slug}: the preset ${s} is not an entry`);
        return child;
      });
      return {
        ...a,
        imports: [...new Set([...a.imports, ...presets.flatMap((p) => p.imports)])],
        presets,
      };
    });
}
