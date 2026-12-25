// @vitest-environment jsdom
import { act, createElement as h, type ReactNode } from "react";
import { createRoot, type Root } from "react-dom/client";
import { renderToStaticMarkup } from "react-dom/server";
import { afterEach, describe, expect, it, vi } from "vitest";
import { AppTiles, tileColumns } from "./app-tiles";
import { AccountMenu, AppSwitcher } from "./workspace";
import { NotificationBell, type WorkspaceNotification } from "./workspace-notifications";

(globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true;

let root: Root | undefined;
let phone = false;
vi.stubGlobal("matchMedia", (query: string) => ({
  matches: phone && query.includes("max-width"),
  addEventListener: () => {},
  removeEventListener: () => {},
}));
afterEach(async () => {
  await act(async () => root?.unmount());
  document.body.replaceChildren();
  root = undefined;
  phone = false;
});

const open = async (element: ReactNode) => {
  const host = document.createElement("div");
  document.body.append(host);
  const r = createRoot(host);
  root = r;
  await act(async () => r.render(element));
  await act(async () => host.querySelector("button")?.click());
  return document.querySelector(".fg-ws-panel");
};

const apps = [
  { id: "tasks", name: "Tasks", url: "/tasks", waiting: 2 },
  { id: "notes", name: "Notes", url: "/notes" },
];

describe("AppSwitcher", () => {
  it("marks the app you are in, counts what waits and leads back to the Hub", async () => {
    const panel = await open(
      h(AppSwitcher, { organization: "Acme", apps, current: "tasks", hub: "/hub" }),
    );
    expect(panel?.getAttribute("aria-label")).toBe("Apps");
    expect(panel?.querySelector('[aria-current="page"]')?.textContent).toContain("Tasks");
    expect(panel?.querySelectorAll(".fg-ws-num")).toHaveLength(1);
    expect(panel?.querySelector('a[href="/hub"]')?.textContent).toBe("Back to the Hub");
  });

  it("does not lead to the Hub from the Hub, but does from a place that is not an app", async () => {
    const hub = await open(h(AppSwitcher, { organization: "Acme", apps, hub: "/hub" }));
    expect(hub?.querySelector('a[href="/hub"]')).toBeNull();
    await act(async () => root?.unmount());
    const account = await open(
      h(AppSwitcher, { organization: "Acme", apps, hub: "/hub", place: { name: "Account" } }),
    );
    expect(account?.querySelector('a[href="/hub"]')).not.toBeNull();
  });

  it("comes from the bottom of the screen on a phone", async () => {
    phone = true;
    const panel = await open(h(AppSwitcher, { organization: "Acme", apps }));
    expect(panel?.getAttribute("data-side")).toBe("bottom");
    expect(panel?.querySelector("h2")?.textContent).toBe("Apps");
  });
});

describe("AccountMenu", () => {
  it("offers the theme only to a caller that can change it", async () => {
    const person = { name: "Ada" };
    expect((await open(h(AccountMenu, { person })))?.textContent).not.toContain("Theme");
    await act(async () => root?.unmount());
    const onThemeChange = vi.fn<(theme: string) => void>();
    const panel = await open(h(AccountMenu, { person, theme: "light", onThemeChange }));
    const dark = [...(panel?.querySelectorAll("button") ?? [])].find(
      (b) => b.textContent === "Dark",
    );
    await act(async () => dark?.click());
    expect(onThemeChange).toHaveBeenCalledWith("dark");
  });
});

describe("NotificationBell", () => {
  const notes: WorkspaceNotification[] = Array.from({ length: 8 }, (_, i) => ({
    id: String(i),
    app: { name: "Tasks" },
    title: `Note ${i}`,
    href: "#n",
    when: "1 h",
    read: i > 1,
  }));

  it("says how many are unread and shows the six latest", async () => {
    const onOpen = vi.fn<(n: WorkspaceNotification) => void>();
    const panel = await open(h(NotificationBell, { notifications: notes, unread: 2, onOpen }));
    expect(document.querySelector(".fg-ws-bell")?.getAttribute("aria-label")).toBe(
      "Notifications, 2 unread",
    );
    expect(panel?.querySelectorAll("a.fg-ws-note")).toHaveLength(6);
    expect(panel?.querySelectorAll(".fg-ws-dot")).toHaveLength(2);
    await act(async () => panel?.querySelector<HTMLElement>("a.fg-ws-note")?.click());
    expect(onOpen).toHaveBeenCalledWith(notes[0]);
  });

  it("tells an empty list from one that could not come", async () => {
    const none = await open(h(NotificationBell, { notifications: [], unread: 0 }));
    expect(none?.textContent).toContain("Nothing yet");
    await act(async () => root?.unmount());
    const failed = await open(
      h(NotificationBell, { notifications: undefined, unread: 0, error: "Out of reach." }),
    );
    expect(failed?.textContent).toContain("Out of reach.");
  });
});

describe("AppTiles", () => {
  it("fills its rows", () => {
    expect([1, 3, 6, 7, 8, 9, 10, 11, 12].map(tileColumns)).toEqual([1, 3, 6, 4, 4, 5, 5, 6, 6]);
  });

  it("draws eleven apps at most, then the page of all of them", () => {
    const many = Array.from({ length: 14 }, (_, i) => ({ id: `a${i}`, name: `A${i}`, url: "#" }));
    const out = renderToStaticMarkup(h(AppTiles, { apps: many, allHref: "/apps" }));
    expect(out.match(/class="fg-apptile"/g)).toHaveLength(11);
    expect(out).toContain('href="/apps"');
  });
});
