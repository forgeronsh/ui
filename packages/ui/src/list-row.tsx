// ListRow (UI-39): the row of every list in the prototypes: a leading mark, a title, a meta and a
// trailing part. The parts are plain elements with their `data-slot`; give the root `asChild` and an
// `a` or a `button` for a row that opens something.

import { part, type PartProps } from "./part";

/** One row: `ListRowLeading`, `ListRowTitle`, `ListRowMeta` and `ListRowTrailing` in it. */
export function ListRow(props: PartProps<"div">) {
  return part("div", "list-row", "fg-list-row", props);
}

/** An icon, an avatar, a status mark. */
export function ListRowLeading(props: PartProps<"span">) {
  return part("span", "list-row-leading", "fg-list-row-leading", props);
}

/** The row's main text: one line, cut with an ellipsis. */
export function ListRowTitle(props: PartProps<"span">) {
  return part("span", "list-row-title", "fg-list-row-title", props);
}

/** A quiet note after the title: a date, an owner, a count. */
export function ListRowMeta(props: PartProps<"span">) {
  return part("span", "list-row-meta", "fg-list-row-meta", props);
}

/** What sits at the end: a badge, a button, a switch. */
export function ListRowTrailing(props: PartProps<"span">) {
  return part("span", "list-row-trailing", "fg-list-row-trailing", props);
}
