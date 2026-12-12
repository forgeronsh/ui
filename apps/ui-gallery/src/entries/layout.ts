/* The layout primitives (UI-39): Stack, Inline, Grid, Panel, Section. */
import type { Atom, PropRow } from "../types";

const className: PropRow = { name: "className", type: "string", description: "Extra classes." };
const asChild: PropRow = {
  name: "asChild",
  type: "boolean",
  default: "false",
  description: "Gives the element, its `data-slot` and its class to its one child.",
};
const gap = (fallback: string): PropRow => ({
  name: "gap",
  type: "0 | 1 | 2 | 3 | 4 | 6 | 8 | 12",
  default: fallback,
  description: "The space between the children: a step of the spacing scale (`--space-n`).",
});

export const entries: ReadonlyArray<Atom> = [
  {
    slug: "stack",
    name: "Stack",
    summary: "Children in a column, one gap from the spacing scale between them.",
    imports: ["Stack", "type StackProps"],
    props: [
      gap("3"),
      {
        name: "align",
        type: '"start" | "center" | "end" | "stretch"',
        default: '"stretch"',
        description: "The cross axis.",
      },
      asChild,
      className,
    ],
  },
  {
    slug: "inline",
    name: "Inline",
    summary: "Children in a row, centred on the cross axis; wraps on request.",
    imports: ["Inline", "type InlineProps"],
    props: [
      gap("2"),
      {
        name: "align",
        type: '"start" | "center" | "end" | "baseline"',
        default: '"center"',
        description: "The cross axis.",
      },
      {
        name: "justify",
        type: '"start" | "center" | "end" | "between"',
        default: '"start"',
        description: "The main axis.",
      },
      { name: "wrap", type: "boolean", description: "Lets the children go to the next line." },
      asChild,
      className,
    ],
  },
  {
    slug: "grid",
    name: "Grid",
    summary: "Equal columns with one gap. For a layout that changes with the width, compose Stack.",
    imports: ["Grid", "type GridProps"],
    props: [
      {
        name: "columns",
        type: "1 | 2 | 3 | 4 | 5 | 6 | 12",
        default: "1",
        description: "How many equal columns.",
      },
      gap("3"),
      asChild,
      className,
    ],
  },
  {
    slug: "panel",
    name: "Panel",
    summary:
      "The inset framed panel of the app frame: a border, optional corner handles and a hatched field around a flat body.",
    imports: ["Panel", "PanelBody", "type PanelProps"],
    props: [
      {
        name: "handles",
        type: "boolean",
        description: "Small squares on the four corners.",
      },
      {
        name: "hatch",
        type: "boolean",
        description: "The hatched field: it shows in the panel's padding, around a `PanelBody`.",
      },
      asChild,
      className,
    ],
  },
  {
    slug: "section",
    name: "Section",
    summary:
      "A page section: its head (SectionHead), its band (SectionBand) and its body (SectionBody), one under the other.",
    imports: ["Section", "SectionBody", "SectionHead", "SectionBand"],
    props: [asChild, className],
  },
];
