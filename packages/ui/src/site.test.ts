import { renderToStaticMarkup } from "react-dom/server";
import { createElement } from "react";
import { describe, expect, it } from "vitest";
import { LABS, SiteFooter, SiteHeader } from "./site";

describe("the shared frame of the Forgeron sites", () => {
  it("draws the header with the lockup, the pages and one primary key", () => {
    const html = renderToStaticMarkup(
      createElement(SiteHeader, {
        site: "blueprints",
        nav: [{ label: "Library", href: "/library" }],
        current: "/library",
        action: { label: "Install", href: "/#install" },
      }),
    );
    expect(html).toContain('aria-label="Forgeron blueprints, home"');
    expect(html).toContain('aria-current="page"');
    expect(html.match(/fg-btn-primary/g)).toHaveLength(1);
  });

  it("lists every Labs project in the full foot and marks the current one", () => {
    const html = renderToStaticMarkup(createElement(SiteFooter, { current: "font" }));
    for (const p of LABS) expect(html).toContain(p.host);
    expect(html.match(/data-here/g)).toHaveLength(1);
  });

  it("leaves the Labs row and the wordmark out of the compact foot", () => {
    const html = renderToStaticMarkup(createElement(SiteFooter, { variant: "compact" }));
    expect(html).not.toContain("ui.forgeron.sh");
    expect(html).not.toContain("fg-site-wordmark");
  });
});

describe("the hero and the wordmark", () => {
  it("takes the stage first in the stage variant", async () => {
    const { SiteHero } = await import("./site");
    const html = renderToStaticMarkup(
      createElement(SiteHero, { variant: "stage", title: "T" }, createElement("i", { id: "s" })),
    );
    expect(html.indexOf('id="s"')).toBeLessThan(html.indexOf("fg-site-hero-words"));
    expect(html).toContain('data-variant="stage"');
  });

  it("dissolves the wordmark with six dither bands", () => {
    const html = renderToStaticMarkup(createElement(SiteFooter, {}));
    expect(html.match(/<span style="mask-image/g)).toHaveLength(6);
  });
});
