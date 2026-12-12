/* The layout primitives (UI-39): Stack, Inline, Grid, Panel, Section, ListRow, Text and OptionPicker. */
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
  {
    slug: "list-row",
    name: "List row",
    summary:
      "The row of every list: a leading mark, a title that takes the room, a quiet meta and a trailing part, on one height. With asChild it is a link or a button.",
    imports: ["ListRow", "ListRowLeading", "ListRowTitle", "ListRowMeta", "ListRowTrailing"],
    props: [
      {
        name: "ListRowLeading",
        type: "span",
        description: "An icon, an avatar, a status mark.",
      },
      {
        name: "ListRowTitle",
        type: "span",
        description: "The main text, one line cut with an ellipsis.",
      },
      { name: "ListRowMeta", type: "span", description: "A date, an owner, a count." },
      { name: "ListRowTrailing", type: "span", description: "A badge, a button, a switch." },
      asChild,
      className,
    ],
  },
  {
    slug: "text",
    name: "Text",
    summary: "The type scale as a primitive: a step of the scale on the tag that fits.",
    imports: ["Text", "type TextProps", "type TextScale"],
    props: [
      {
        name: "scale",
        type: '"pixel-hero" | "pixel-h2" | "pixel-h3" | "title-1" | "title-2" | "title-3" | "lead" | "body" | "small" | "caption" | "code" | "code-inline" | "eyebrow" | "bit"',
        default: '"body"',
        description: "The step: the `text-*` class of the same name in the tokens.",
      },
      {
        name: "as",
        type: '"span" | "p" | "div" | "strong" | "em" | "code" | "h1" to "h6"',
        default: '"span"',
        description: "The tag drawn.",
      },
      asChild,
      className,
    ],
  },
  {
    slug: "option-picker",
    name: "Option picker",
    summary:
      "A value with a mark, chosen in a list: the base of the priority, size and quarter pickers, which are its presets.",
    imports: ["OptionPicker", "type OptionPickerOption", "type OptionPickerProps"],
    props: [
      { name: "label", type: "string", description: "What the picker is called." },
      {
        name: "options",
        type: "{ value, label, glyph?, hint? }[]",
        description: "The options. `value` is a string, a number or `null`.",
      },
      { name: "value / defaultValue", type: "T", description: "Controlled or not." },
      { name: "onChange", type: "(value: T) => void", description: "On each choice." },
      {
        name: "variant",
        type: '"chip" | "field"',
        default: '"chip"',
        description: "A record's property, or a form control.",
      },
      {
        name: "markOnly",
        type: "boolean",
        description: "The mark alone in the chip, for dense rows.",
      },
      { name: "numbered", type: "boolean", description: "Digits before the options choose them." },
      { name: "placeholder", type: "string", description: "Drawn while no option matches." },
      {
        name: "fallback",
        type: "T",
        description:
          "What onChange reports when the list reports nothing. Default: the first option.",
      },
      className,
    ],
  },
];
