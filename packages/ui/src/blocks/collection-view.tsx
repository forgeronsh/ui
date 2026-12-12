// CollectionView (UI-37, UI-39): the frame of a screen that shows a collection of records, the one
// the list views, the boards and the tables of the prototypes all repeat: a header on top, the
// filters and the display menu on one row under it, the list below, which scrolls. It lays the four
// pieces out and draws nothing of its own: the header is `ViewHeader`, the filters are `FilterBar`,
// the display menu is `DisplayMenu` and the list is any list or board (`RecordList`, `RecordBoard`,
// `IssueList`...). They stay exported, so a screen can still use them alone.

import { part, type PartProps } from "../part";

/** The frame: header, then filters and display menu on one row, then the list. */
export function CollectionView(props: PartProps<"div">) {
  return part("div", "collection-view", "fg-collection-view", props);
}

/** The top of the screen: a `ViewHeader`. */
export function CollectionViewHeader(props: PartProps<"div">) {
  return part("div", "collection-view-header", "fg-collection-view-header", props);
}

/** The filters, on the left of the row under the header: a `FilterBar`. */
export function CollectionViewFilters(props: PartProps<"div">) {
  return part("div", "collection-view-filters", "fg-collection-view-filters", props);
}

/** The display options, on the right of the same row: a `DisplayMenu` and a `LayoutSwitch`. */
export function CollectionViewDisplayMenu(props: PartProps<"div">) {
  return part("div", "collection-view-display-menu", "fg-collection-view-display-menu", props);
}

/** The list, a board or a table: it takes the rest of the height and scrolls. */
export function CollectionViewList(props: PartProps<"div">) {
  return part("div", "collection-view-list", "fg-collection-view-list", props);
}
