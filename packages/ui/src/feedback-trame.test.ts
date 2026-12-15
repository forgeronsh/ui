import { createElement as h } from "react";
import { renderToStaticMarkup as html } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { Alert, AlertDescription, AlertTitle } from "./alert";
import { Badge } from "./badge";
import { Banner } from "./banner";
import { Skeleton, SkeletonGroup, SkeletonText } from "./skeleton";

describe("Badge", () => {
  it("tints a tag in its hue, with a dot, in mono for identifiers", () => {
    const out = html(h(Badge, { tone: "success", dot: true, mono: true }, "Live"));
    expect(out).toContain("fg-badge fg-c-green fg-badge-mono");
    expect(out).toContain("fg-led");
  });
  it("draws the ink tag, the outline badge and a remove button", () => {
    expect(html(h(Badge, { tone: "strong" }, "x"))).toContain("fg-badge fg-badge-ink");
    expect(html(h(Badge, { variant: "outline", tone: "violet" }, "x"))).toContain(
      "fg-badge-outline fg-c-vio",
    );
    expect(html(h(Badge, { onRemove: () => {}, removeLabel: "Remove B2B" }, "B2B"))).toContain(
      'aria-label="Remove B2B"',
    );
  });
  it("renders its child with asChild", () => {
    const out = html(h(Badge, { asChild: true }, h("a", { href: "/x" }, "Link")));
    expect(out).toContain('<a href="/x"');
    expect(out).toContain("fg-badge");
    expect(out).not.toContain("<span");
  });
});

describe("Alert", () => {
  it("tints in its tone, and alerts at once on danger", () => {
    const out = html(
      h(Alert, { tone: "danger" }, h(AlertTitle, null, "T"), h(AlertDescription, null, "D")),
    );
    expect(out).toContain('role="alert"');
    expect(out).toContain("fg-alert fg-c-red");
    expect(out).toContain('<b data-slot="alert-title" class="fg-alert-title">T</b>');
  });
  it("is polite otherwise, and puts the title before the sentence", () => {
    const out = html(h(Alert, { title: "Not published." }, "Triggers wait."));
    expect(out).toContain('role="status"');
    expect(out).toContain("fg-c-blue");
    expect(out).toMatch(/Not published\.<\/b> Triggers wait\./);
  });
});

describe("Banner", () => {
  it("is one sentence and its action", () => {
    const out = html(h(Banner, { action: h("button", null, "Add a card") }, "12 days left."));
    expect(out).toContain('role="status"');
    expect(out).toContain('<span class="fg-banner-text">12 days left.</span><button>');
  });
});

describe("Skeleton", () => {
  it("keeps the shapes silent and announces the wait once", () => {
    const out = html(h(SkeletonGroup, { label: "Loading members" }, h(SkeletonText, { lines: 2 })));
    expect(out).toContain('role="status"');
    expect(out).toContain("Loading members");
    expect(out.match(/aria-hidden="true"/g)?.length).toBeGreaterThanOrEqual(3);
  });
  it("sizes a block and shortens the first line of a paragraph", () => {
    expect(html(h(Skeleton, { width: 120, height: 32 }))).toContain("width:120px;height:32px");
    expect(html(h(SkeletonText, { lines: 3 }))).toMatch(/^<span[^>]*><span[^>]*width:60%/);
  });
});
