import { blocks as blockSpecs, primitives as primitiveSpecs } from "../catalog";
import { atoms, blocks } from "../registry";
import type { Atom } from "../types";
import { examplesOf } from "./examples";

// The parts of the Components page: every entry with examples, in the groups of the catalog.

const all: ReadonlyArray<Atom> = [...atoms, ...blocks];
const hasExamples = (slug: string) => examplesOf(slug).length > 0;

export const bySlug = new Map(all.filter((a) => hasExamples(a.slug)).map((a) => [a.slug, a]));

export interface Group {
  name: string;
  slugs: string[];
}

const seen = new Set<string>();
export const groups: Group[] = [];
for (const spec of [...primitiveSpecs, ...blockSpecs]) {
  const slugs = spec.entries.filter((s) => bySlug.has(s) && !seen.has(s));
  for (const s of slugs) seen.add(s);
  if (slugs.length > 0) groups.push({ name: spec.title, slugs });
}
const rest = [...bySlug.keys()].filter((s) => !seen.has(s));
if (rest.length > 0) groups.push({ name: "More", slugs: rest });

export const total = bySlug.size;
/** The spec a part is shown in: its summary says what the family is for. */
export const specSummary = new Map<string, string>();
for (const spec of [...primitiveSpecs, ...blockSpecs]) {
  for (const s of spec.entries) if (!specSummary.has(s)) specSummary.set(s, spec.summary);
}
