// The layout primitives (UI-39): Stack, Inline, Grid, Panel and Section. The kit's styles are `fg-*`
// classes, so a layout is a primitive with one gap scale (the spacing tokens) and one control height,
// not a utility class per page. Each draws its `data-slot`, takes the caller's `className` and, with
// `asChild`, hands all of it to its one child (DEC-0164). Variants are data attributes read by
// `parts-layout.css`: no inline style.

import { part, type PartProps } from "./part";

/** A step of the spacing scale: `--space-<n>` (4, 8, 12, 16, 24, 32, 48 px). */
export type LayoutGap = 0 | 1 | 2 | 3 | 4 | 6 | 8 | 12;

export interface StackProps extends PartProps<"div"> {
  /** The space between the children. Default 3 (12 px). */
  gap?: LayoutGap;
  /** The cross axis. Default `stretch`. */
  align?: "start" | "center" | "end" | "stretch";
}

/** Children in a column. */
export function Stack({ gap, align, ...rest }: StackProps) {
  return part("div", "stack", "fg-stack", rest, {
    "data-gap": gap,
    "data-align": align,
  });
}

export interface InlineProps extends PartProps<"div"> {
  /** The space between the children. Default 2 (8 px). */
  gap?: LayoutGap;
  /** The cross axis. Default `center`. */
  align?: "start" | "center" | "end" | "baseline";
  /** The main axis. Default `start`. */
  justify?: "start" | "center" | "end" | "between";
  /** Lets the children go to the next line. */
  wrap?: boolean;
}

/** Children in a row, centred on the cross axis. */
export function Inline({ gap, align, justify, wrap, ...rest }: InlineProps) {
  return part("div", "inline", "fg-inline", rest, {
    "data-gap": gap,
    "data-align": align,
    "data-justify": justify,
    "data-wrap": wrap ? "" : undefined,
  });
}

export interface GridProps extends PartProps<"div"> {
  /** Equal columns, 1 to 6, or 12. Default 1. */
  columns?: 1 | 2 | 3 | 4 | 5 | 6 | 12;
  /** The space between the cells. Default 3 (12 px). */
  gap?: LayoutGap;
}

/** Equal columns. */
export function Grid({ columns = 1, gap, ...rest }: GridProps) {
  return part("div", "grid", "fg-layout-grid", rest, {
    "data-columns": columns,
    "data-gap": gap,
  });
}

export interface PanelProps extends PartProps<"div"> {
  /** Small squares on the four corners, as on the frame of an app. */
  handles?: boolean;
  /** The hatched field around the body: it shows in the panel's padding. */
  hatch?: boolean;
}

/** The inset framed panel of the app frame. Put a `PanelBody` in it to have a flat body on the hatch. */
export function Panel({ handles, hatch, ...rest }: PanelProps) {
  return part("div", "panel", "fg-panel", rest, {
    "data-handles": handles ? "" : undefined,
    "data-hatch": hatch ? "" : undefined,
  });
}

/** The flat body of a `Panel`. */
export function PanelBody(props: PartProps<"div">) {
  return part("div", "panel-body", "fg-panel-body", props);
}

/**
 * A page section: its head (`SectionHead`), its band (`SectionBand`) and its body (`SectionBody`),
 * one under the other. The head and the band are the kit's own; this is what stacks them.
 */
export function Section(props: PartProps<"section">) {
  return part("section", "section", "fg-section", props);
}

/** The body of a `Section`. */
export function SectionBody(props: PartProps<"div">) {
  return part("div", "section-body", "fg-section-body", props);
}
