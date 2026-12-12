// CollectionView (UI-47, decision UI-39 point 4): the frame of a collection screen, built from the
// pieces that stay exported (ViewHeader, FilterBar, DisplayMenu, a list).
import { createElement as h } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import {
  CollectionView,
  CollectionViewDisplayMenu,
  CollectionViewFilters,
  CollectionViewHeader,
  CollectionViewList,
  DisplayMenu,
  FilterBar,
  ViewHeader,
} from "../index";

const html = (el: Parameters<typeof renderToStaticMarkup>[0]) => renderToStaticMarkup(el);

describe("CollectionView", () => {
  it("lays out its four parts, each with its slot", () => {
    const out = html(
      h(
        CollectionView,
        { className: "mine" },
        h(CollectionViewHeader, null, "H"),
        h(CollectionViewFilters, null, "F"),
        h(CollectionViewDisplayMenu, null, "D"),
        h(CollectionViewList, null, "L"),
      ),
    );
    for (const slot of [
      "collection-view",
      "collection-view-header",
      "collection-view-filters",
      "collection-view-display-menu",
      "collection-view-list",
    ]) {
      expect(out).toContain(`data-slot="${slot}"`);
    }
    expect(out).toContain("fg-collection-view mine");
    expect(out.indexOf(">H<")).toBeLessThan(out.indexOf(">F<"));
    expect(out.indexOf(">D<")).toBeLessThan(out.indexOf(">L<"));
  });
  it("hands everything to its child with asChild", () => {
    const out = html(h(CollectionView, { asChild: true }, h("main", { id: "m" })));
    expect(out).toMatch(/^<main /);
    expect(out).toContain('data-slot="collection-view"');
  });
  it("keeps the pieces it is built from exported", () => {
    expect([ViewHeader, FilterBar, DisplayMenu].every((c) => typeof c === "function")).toBe(true);
  });
});
