// Layout primitives (UI-42, decision UI-39): each draws its `data-slot`, merges `className`, hands
// everything to its one child with `asChild`, and maps its props to data attributes the stylesheet
// reads (no inline style).
import { createElement as h } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { Grid, Inline, Panel, PanelBody, Section, SectionBody, Stack } from "./layout";

const html = (el: Parameters<typeof renderToStaticMarkup>[0]) => renderToStaticMarkup(el);

describe("Stack", () => {
  it("is a column with a data-slot, a gap and the caller's class", () => {
    const out = html(h(Stack, { gap: 4, className: "mine" }, "x"));
    expect(out).toContain('data-slot="stack"');
    expect(out).toContain('data-gap="4"');
    expect(out).toMatch(/class="fg-stack mine"/);
    expect(out).not.toContain("style=");
  });
  it("draws nothing of its own with asChild", () => {
    const out = html(h(Stack, { asChild: true, gap: 2 }, h("ul", { className: "l" })));
    expect(out).toMatch(/^<ul /);
    expect(out).toContain('data-slot="stack"');
    expect(out).toContain("fg-stack l");
  });
});

describe("Inline", () => {
  it("is a row; align, justify and wrap are attributes", () => {
    const out = html(h(Inline, { gap: 2, align: "start", justify: "between", wrap: true }, "x"));
    expect(out).toContain('data-slot="inline"');
    expect(out).toContain('data-gap="2"');
    expect(out).toContain('data-align="start"');
    expect(out).toContain('data-justify="between"');
    expect(out).toContain("data-wrap");
  });
  it("leaves the attributes out by default", () => {
    const out = html(h(Inline, null, "x"));
    expect(out).not.toContain("data-wrap");
    expect(out).not.toContain("data-justify");
  });
});

describe("Grid", () => {
  it("takes a number of columns and a gap", () => {
    const out = html(h(Grid, { columns: 3, gap: 4 }, "x"));
    expect(out).toContain('data-slot="grid"');
    expect(out).toContain('data-columns="3"');
    expect(out).toContain('data-gap="4"');
    expect(out).toContain("fg-layout-grid");
  });
  it("is one column on its own", () => {
    expect(html(h(Grid, null, "x"))).toContain('data-columns="1"');
  });
});

describe("Panel", () => {
  it("is the framed panel; handles and hatch are attributes", () => {
    const out = html(
      h(Panel, { handles: true, hatch: true, className: "p" }, h(PanelBody, null, "x")),
    );
    expect(out).toContain('data-slot="panel"');
    expect(out).toContain("data-handles");
    expect(out).toContain("data-hatch");
    expect(out).toContain('data-slot="panel-body"');
    expect(out).toContain("fg-panel p");
  });
  it("has neither by default", () => {
    const out = html(h(Panel, null, "x"));
    expect(out).not.toContain("data-handles");
    expect(out).not.toContain("data-hatch");
  });
});

describe("Section", () => {
  it("is a stack of its head, its band and its body", () => {
    const out = html(
      h(Section, { className: "s" }, h(SectionBody, { asChild: true }, h("main", null, "x"))),
    );
    expect(out).toContain('data-slot="section"');
    expect(out).toContain("fg-section s");
    expect(out).toMatch(/<main[^>]*data-slot="section-body"/);
  });
});
