import { createElement as h } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { WorkspaceShell } from "./workspace";

describe("WorkspaceShell", () => {
  const out = renderToStaticMarkup(
    h(WorkspaceShell, {
      label: "Administration",
      switcher: h("b", null, "Acme"),
      nav: [{ title: "Places", items: [{ label: "Members", href: "/members", current: true }] }],
      title: "Members",
      children: h("p", null, "Body"),
    }),
  );

  it("has a menu key in the title bar that opens the sidebar on a phone", () => {
    expect(out).toContain('aria-label="Open the menu"');
    expect(out).toContain('aria-expanded="false"');
    expect(out).toContain('aria-controls="fg-ws-side"');
    expect(out).toContain('id="fg-ws-side"');
  });

  it("starts closed: no dialog, no backdrop, the page not inert", () => {
    expect(out).not.toContain('role="dialog"');
    expect(out).not.toContain("fg-ws-scrim");
    expect(out).not.toContain("inert");
    expect(out).not.toContain("data-drawer");
  });
});
