// The model of the editor chrome blocks and their pure helpers: shortcuts grouped for a sheet, the
// stroke and fill of a style panel. Nothing here knows an editor: the blocks are driven by props
// and callbacks, so a canvas, a document or a flow editor can use them. Every helper is exported with an `editor` prefix.

import type { Action } from "../hooks/use-actions";
import { formatShortcut } from "../hooks/use-shortcuts";

const finite = (n: number, fallback: number) => (Number.isFinite(n) ? n : fallback);
const clamp = (n: number, min: number, max: number) => Math.min(Math.max(n, min), max);

/* ---------------------------------------------------------------- shortcuts */

export interface EditorShortcutEntry {
  id: string;
  label: string;
  /** A combination as `useShortcuts` writes it: `"mod+shift+z"`. */
  shortcut?: string;
  /** Keys written out when a combination does not say it (`["Space", "drag"]`, `["⌥", "scroll"]`). */
  keys?: ReadonlyArray<string>;
  /** The section it is listed under. */
  group?: string;
  keywords?: ReadonlyArray<string>;
}

export interface EditorShortcutSection {
  name: string;
  items: Array<{ id: string; label: string; keys: string[] }>;
}

/** Every action with a shortcut, nested choices included, as sheet entries. */
export function editorShortcutEntries(actions: ReadonlyArray<Action>): EditorShortcutEntry[] {
  const out: EditorShortcutEntry[] = [];
  const walk = (list: ReadonlyArray<Action>, group?: string) => {
    for (const a of list) {
      const g = a.group ?? group;
      if (a.shortcut)
        out.push({
          id: a.id,
          label: a.label,
          shortcut: a.shortcut,
          ...(g ? { group: g } : {}),
          ...(a.keywords ? { keywords: a.keywords } : {}),
        });
      if (a.actions) walk(a.actions, g);
    }
  };
  walk(actions);
  return out;
}

/** The caps of an entry, for the platform: Ctrl on a PC where a Mac reads ⌘. */
export function editorEntryKeys(entry: EditorShortcutEntry, mac: boolean): string[] {
  if (entry.keys) return [...entry.keys];
  return entry.shortcut ? formatShortcut(entry.shortcut, { mac }) : [];
}

/**
 * Entries grouped in sections, in the order sections first appear, filtered by a query that is
 * matched against the label, the section, the keywords and the keys; empty sections are left out.
 */
export function editorGroupShortcuts(
  entries: ReadonlyArray<EditorShortcutEntry>,
  query = "",
  { mac = true, fallback = "General" }: { mac?: boolean; fallback?: string } = {},
): EditorShortcutSection[] {
  const words = query.toLowerCase().split(/\s+/).filter(Boolean);
  const sections = new Map<string, EditorShortcutSection>();
  for (const entry of entries) {
    const keys = editorEntryKeys(entry, mac);
    if (keys.length === 0) continue;
    const name = entry.group ?? fallback;
    const hay = [entry.label, name, ...(entry.keywords ?? []), ...keys].join(" ").toLowerCase();
    if (!words.every((w) => hay.includes(w))) continue;
    const section = sections.get(name) ?? { name, items: [] };
    section.items.push({ id: entry.id, label: entry.label, keys });
    sections.set(name, section);
  }
  return [...sections.values()];
}

/* ---------------------------------------------------------------- stroke and fill */

export type EditorDash = "solid" | "dashed" | "dotted";
export type EditorCap = "butt" | "round" | "square";

export const EDITOR_DASHES: ReadonlyArray<EditorDash> = ["solid", "dashed", "dotted"];
export const EDITOR_CAPS: ReadonlyArray<EditorCap> = ["butt", "round", "square"];

/**
 * The `stroke-dasharray` of a dash style at a width: dashes of 4 widths and gaps of 3 for dashed,
 * a dot of one width and a gap of two for dotted; `undefined` for solid.
 */
export function editorDashArray(dash: EditorDash, width: number): string | undefined {
  const w = Math.max(width, 1);
  if (dash === "dashed") return `${w * 4} ${w * 3}`;
  if (dash === "dotted") return `${w} ${w * 2}`;
  return undefined;
}

/** An opacity as a percent text, for the label and assistive technology. */
export const editorOpacityText = (opacity: number): string =>
  `${Math.round(clamp(finite(opacity, 1), 0, 1) * 100)}%`;

/** The dither patterns of a fill: 4 x 4 bit maps, `1` is a lit pixel. */
export const EDITOR_FILL_PATTERNS: Readonly<Record<string, ReadonlyArray<string>>> = {
  "dots-25": ["1000", "0000", "0010", "0000"],
  "dots-50": ["1010", "0101", "1010", "0101"],
  "dots-75": ["0111", "1111", "1101", "1111"],
  "lines-h": ["1111", "0000", "1111", "0000"],
  "lines-v": ["1010", "1010", "1010", "1010"],
  hatch: ["1000", "0100", "0010", "0001"],
  "hatch-back": ["0001", "0010", "0100", "1000"],
  cross: ["1001", "0110", "0110", "1001"],
};

export const EDITOR_PATTERN_NAMES: Readonly<Record<string, string>> = {
  "dots-25": "Light dots",
  "dots-50": "Checker",
  "dots-75": "Dense dots",
  "lines-h": "Horizontal lines",
  "lines-v": "Vertical lines",
  hatch: "Hatch",
  "hatch-back": "Back hatch",
  cross: "Cross",
};

/** The lit cells of a pattern, as `[column, row]` pairs; empty for an unknown pattern. */
export function editorPatternCells(id: string): Array<[number, number]> {
  const rows = EDITOR_FILL_PATTERNS[id];
  if (!rows) return [];
  const cells: Array<[number, number]> = [];
  rows.forEach((row, y) =>
    [...row].forEach((c, x) => {
      if (c === "1") cells.push([x, y]);
    }),
  );
  return cells;
}

/** The share of lit pixels of a pattern, 0 to 1. */
export function editorPatternDensity(id: string): number {
  return editorPatternCells(id).length / 16;
}

/** Black or white ink for text over `#RRGGBB`; anything else reads as dark ink. */
export function editorInkOn(hex: string): "#0a0a0a" | "#ffffff" {
  const m = /^#?([0-9a-f]{6})$/i.exec(hex.trim());
  if (!m) return "#0a0a0a";
  const n = parseInt(m[1]!, 16);
  const lin = (c: number) => {
    const v = c / 255;
    return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4;
  };
  const l = 0.2126 * lin((n >> 16) & 255) + 0.7152 * lin((n >> 8) & 255) + 0.0722 * lin(n & 255);
  return l > 0.4 ? "#0a0a0a" : "#ffffff";
}
