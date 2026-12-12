// Text and ListRow (UI-43, decision UI-39): Text maps its scale to the existing `text-*` classes,
// ListRow is a row of four parts; both draw their `data-slot`, merge `className` and take `asChild`.
import { createElement as h } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { ListRow, ListRowLeading, ListRowMeta, ListRowTitle, ListRowTrailing } from "./list-row";
import { Text, type TextScale } from "./text";

const html = (el: Parameters<typeof renderToStaticMarkup>[0]) => renderToStaticMarkup(el);

describe("Text", () => {
  it("is a span in the body step by default", () => {
    const out = html(h(Text, null, "x"));
    expect(out).toMatch(/^<span /);
    expect(out).toContain('data-slot="text"');
    expect(out).toContain('class="text-body"');
  });
  it("maps every step of the scale to the `text-*` class of the same name", () => {
    const scales: TextScale[] = [
      "pixel-hero",
      "pixel-h2",
      "pixel-h3",
      "title-1",
      "title-2",
      "title-3",
      "lead",
      "body",
      "small",
      "caption",
      "code",
      "code-inline",
      "eyebrow",
      "bit",
    ];
    for (const scale of scales) {
      expect(html(h(Text, { scale }, "x"))).toContain(`class="text-${scale}"`);
    }
  });
  it("draws the tag asked for and merges the caller's class", () => {
    const out = html(h(Text, { as: "h2", scale: "title-2", className: "mine" }, "x"));
    expect(out).toMatch(/^<h2 /);
    expect(out).toContain('class="text-title-2 mine"');
  });
  it("hands everything to its child with asChild", () => {
    const out = html(h(Text, { asChild: true, scale: "small" }, h("label", { htmlFor: "a" })));
    expect(out).toMatch(/^<label /);
    expect(out).toContain('data-slot="text"');
  });
});

describe("ListRow", () => {
  it("is a row of leading, title, meta and trailing", () => {
    const out = html(
      h(
        ListRow,
        { className: "r" },
        h(ListRowLeading, null, "L"),
        h(ListRowTitle, null, "T"),
        h(ListRowMeta, null, "M"),
        h(ListRowTrailing, null, "R"),
      ),
    );
    for (const slot of [
      "list-row",
      "list-row-leading",
      "list-row-title",
      "list-row-meta",
      "list-row-trailing",
    ]) {
      expect(out).toContain(`data-slot="${slot}"`);
    }
    expect(out).toContain("fg-list-row r");
  });
  it("becomes a link with asChild", () => {
    const out = html(h(ListRow, { asChild: true }, h("a", { href: "/x" }, "go")));
    expect(out).toMatch(/^<a /);
    expect(out).toContain('data-slot="list-row"');
    expect(out).toContain('href="/x"');
  });
});
