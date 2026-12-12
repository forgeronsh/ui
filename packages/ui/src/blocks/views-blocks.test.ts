// @vitest-environment jsdom
import { act, createElement as h } from "react";
import { createRoot } from "react-dom/client";
import { renderToStaticMarkup as html } from "react-dom/server";
import { afterEach, describe, expect, it, vi } from "vitest";
import {
  Timeline,
  TimelineBar,
  TimelineLabel,
  TimelineRow,
  TimelineRows,
  TimelineScroller,
  TimelineToolbar,
  TimelineTrack,
  projectFields,
  timelinePlace,
  timelineRange,
  type IssueItem,
  type ProjectItem,
  type TimelineDates,
} from "../index";

(globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true;

let host: HTMLElement | undefined;
const roots: Array<ReturnType<typeof createRoot>> = [];
// Unmount, not only remove: a portalled popup left open keeps its focus trap on the body and
// takes the focus of the next test.
afterEach(async () => {
  await act(async () => {
    for (const root of roots.splice(0)) root.unmount();
  });
  host?.remove();
  host = undefined;
});
const mount = async (element: Parameters<ReturnType<typeof createRoot>["render"]>[0]) => {
  host = document.createElement("div");
  document.body.append(host);
  const root = createRoot(host);
  roots.push(root);
  await act(async () => root.render(element));
  return { el: host, root };
};
const key = async (el: Element, k: string, init: KeyboardEventInit = {}) =>
  act(async () => {
    el.dispatchEvent(new KeyboardEvent("keydown", { key: k, bubbles: true, ...init }));
  });

const TODAY = "2026-11-18";

interface Project {
  id: string;
  name: string;
  start?: string;
  end?: string;
  due?: string;
}
const projects: Project[] = [
  { id: "lyon", name: "Lyon depot", start: "2026-11-02", end: "2026-11-27" },
  { id: "audit", name: "Auditor pack", due: "2026-12-15" },
  { id: "racks", name: "Racks", start: "2026-11-16", end: "2026-11-20" },
];

describe("timeline geometry", () => {
  it("aligns the range on whole weeks, months, quarters, with today inside", () => {
    const dates = ["2026-11-02", "2026-12-15"];
    expect(timelineRange(dates, TODAY, "weeks")).toEqual({
      start: "2026-11-02",
      end: "2026-12-27",
      days: 56,
    });
    const months = timelineRange(dates, TODAY, "months");
    expect(months.start).toBe("2026-11-01");
    expect(months.end).toBe("2027-04-30");
    const quarters = timelineRange(dates, TODAY, "quarters");
    expect(quarters.start).toBe("2026-10-01");
    expect(quarters.end).toBe("2027-09-30");
    expect(timelineRange([], "2027-01-06", "weeks").start).toBe("2027-01-04");
  });
  it("places a bar from the start of its first day to the end of its last, a point mid-day", () => {
    const range = timelineRange([], TODAY, "weeks"); // from Monday 2026-11-16
    expect(range.start).toBe("2026-11-16");
    expect(timelinePlace("2026-11-16", "2026-11-20", range, "weeks")).toEqual({
      kind: "bar",
      x: 0,
      width: 5 * 28,
    });
    expect(timelinePlace(null, "2026-11-17", range, "weeks")).toEqual({
      kind: "point",
      x: 28 + 14,
      width: 0,
    });
    expect(timelinePlace("2026-11-16", "2026-11-20", range, "months")?.width).toBe(5 * 6);
    expect(timelinePlace(undefined, null, range, "weeks")).toBeNull();
  });
});

describe("Timeline", () => {
  it("draws rows, bars, points, today, and one tab stop", () => {
    const out = html(
      h(Timeline<Project>, { records: projects, today: TODAY, defaultZoom: "weeks" }),
    );
    expect(out).toContain('data-bar="lyon"');
    expect(out).toContain("fg-tl-point");
    expect(out).toContain("NOV 18");
    expect(out).toContain("Lyon depot, Nov 2 to Nov 27");
    expect(out).toContain("Auditor pack, due Dec 15");
    expect(out.match(/tabindex="0"/g)).toHaveLength(1);
    expect(out).toContain("fg-tl-weekend");
  });
  it("reads issues as they are: id and title, due date as a point", () => {
    const issues: IssueItem[] = [
      { id: "OPS-40", title: "Supplier invoices", status: "todo", due: "2026-11-20" },
    ];
    const out = html(h(Timeline<IssueItem>, { records: issues, today: TODAY }));
    expect(out).toContain('data-record="OPS-40"');
    expect(out).toContain("OPS-40</span>");
    expect(out).toContain("Supplier invoices, due Nov 20");
  });
  it("draws section headers for groups, and folds them", async () => {
    const onCollapsedChange = vi.fn<(keys: string[]) => void>();
    const { el } = await mount(
      h(Timeline<Project>, {
        today: TODAY,
        onCollapsedChange,
        groups: [
          { key: "a", name: "Warehouse", records: projects.slice(0, 2) },
          { key: "b", name: "Finance", records: projects.slice(2) },
        ],
      }),
    );
    expect(el.textContent).toContain("Warehouse");
    const toggle = el.querySelector<HTMLButtonElement>(".fg-tl-toggle")!;
    await act(async () => toggle.click());
    expect(onCollapsedChange).toHaveBeenCalledWith(["a"]);
    expect(el.querySelector('[data-record="lyon"]')).toBeNull();
    expect(el.querySelector('[data-record="racks"]')).not.toBeNull();
  });
  it("changes zoom from the toolbar, and the width with it", async () => {
    const onZoomChange = vi.fn<(z: string) => void>();
    const { el } = await mount(
      h(Timeline<Project>, {
        records: projects,
        today: TODAY,
        defaultZoom: "months",
        onZoomChange,
      }),
    );
    const width = () =>
      (el.querySelector(".fg-tl") as HTMLElement).style.getPropertyValue("--fg-tl-w");
    expect(width()).toBe(`${181 * 6}px`); // Nov 1 2026 → Apr 30 2027
    const weeks = [...el.querySelectorAll<HTMLButtonElement>(".fg-seg-item")].find(
      (b) => b.textContent === "Weeks",
    )!;
    await act(async () => weeks.click());
    expect(onZoomChange).toHaveBeenCalledWith("weeks");
    expect(width()).toBe(`${56 * 28}px`);
    expect(el.querySelector(".fg-tl-weeks")).not.toBeNull();
  });
  it("moves with the arrows and opens with Enter", async () => {
    const onOpen = vi.fn<(id: string) => void>();
    const onSelectedChange = vi.fn<(id: string) => void>();
    const { el } = await mount(
      h(Timeline<Project>, { records: projects, today: TODAY, onOpen, onSelectedChange }),
    );
    const first = el.querySelector<HTMLButtonElement>('[data-record="lyon"]')!;
    first.focus();
    await key(first, "ArrowDown");
    expect(document.activeElement?.getAttribute("data-record")).toBe("audit");
    await key(document.activeElement!, "End");
    expect(document.activeElement?.getAttribute("data-record")).toBe("racks");
    expect(onSelectedChange).toHaveBeenLastCalledWith("racks");
    expect(document.activeElement?.getAttribute("aria-current")).toBe("true");
    await act(async () => (document.activeElement as HTMLElement).click());
    expect(onOpen).toHaveBeenCalledWith("racks");
  });
  it("moves and stretches dates with Alt and the arrows", async () => {
    const onChange = vi.fn<(id: string, d: TimelineDates) => void>();
    const { el } = await mount(
      h(Timeline<Project>, { records: projects, today: TODAY, defaultZoom: "weeks", onChange }),
    );
    const lyon = el.querySelector<HTMLButtonElement>('[data-record="lyon"]')!;
    await key(lyon, "ArrowRight", { altKey: true });
    expect(onChange).toHaveBeenLastCalledWith("lyon", { start: "2026-11-03", end: "2026-11-28" });
    await key(lyon, "ArrowLeft", { altKey: true, shiftKey: true });
    expect(onChange).toHaveBeenLastCalledWith("lyon", { start: "2026-11-02", end: "2026-11-26" });
    const audit = el.querySelector<HTMLButtonElement>('[data-record="audit"]')!;
    await key(audit, "ArrowLeft", { altKey: true });
    expect(onChange).toHaveBeenLastCalledWith("audit", { start: null, end: "2026-12-14" });
  });
  it("moves by a week at the months zoom, and not at all without onChange", async () => {
    const onChange = vi.fn<(id: string, d: TimelineDates) => void>();
    const { el } = await mount(h(Timeline<Project>, { records: projects, today: TODAY, onChange }));
    await key(el.querySelector('[data-record="racks"]')!, "ArrowRight", { altKey: true });
    expect(onChange).toHaveBeenLastCalledWith("racks", { start: "2026-11-23", end: "2026-11-27" });
    expect(html(h(Timeline<Project>, { records: projects, today: TODAY }))).not.toContain(
      "fg-tl-grip",
    );
  });
  it("says so when there is nothing", () => {
    expect(html(h(Timeline<Project>, { records: [], today: TODAY }))).toContain("Nothing to place");
  });
});

describe("views on the records model", () => {
  const items: ProjectItem[] = [
    { id: "a", name: "Alpha", status: "started", target: "2026-11-19", issues: 3, done: 1 },
    { id: "b", name: "Beta", status: "planned", target: "2026-11-19", issues: 1, done: 0 },
    { id: "c", name: "Gamma", status: "planned", issues: 0, done: 0 },
  ];
  it("sections a timeline by a field and ends bars on a date field", () => {
    const out = html(
      h(Timeline<ProjectItem>, {
        records: items,
        today: TODAY,
        fields: projectFields,
        endField: "target",
        groupField: "status",
        labelField: "name",
      }),
    );
    expect(out).toContain("In Progress");
    expect(out).toContain("Planned");
    expect(out.match(/data-bar=/g)).toHaveLength(2);
  });
});

describe("the views blocks in parts", () => {
  it("composes the Timeline and lets a row be drawn from its parts", async () => {
    const { el } = await mount(
      h(
        Timeline<Project>,
        { records: projects, today: TODAY, defaultZoom: "weeks" },
        h(TimelineToolbar),
        h(
          TimelineScroller,
          null,
          h(
            "div",
            null,
            h(TimelineRows<Project>, {
              children: (row) =>
                row.kind === "record"
                  ? h(
                      TimelineRow<Project>,
                      { key: row.key, record: row.record, className: "mine" },
                      h(TimelineLabel<Project>, { record: row.record }),
                      h(
                        TimelineTrack<Project>,
                        { record: row.record },
                        h(TimelineBar<Project>, { record: row.record }),
                      ),
                    )
                  : null,
            }),
          ),
        ),
      ),
    );
    expect(el.querySelector('[data-slot="timeline"]')?.classList.contains("fg-tl-weeks")).toBe(
      true,
    );
    expect(el.querySelectorAll(".fg-tl-row.mine")).toHaveLength(3);
    expect(el.querySelectorAll("[data-bar]")).toHaveLength(3);
    expect(el.querySelector(".fg-tl-pill")).toBeNull();
  });

  it("says it is empty in the parts form too, through the shorthand", async () => {
    const { el } = await mount(
      h(Timeline<Project>, { records: [], today: TODAY, empty: "Nothing" }),
    );
    expect(el.querySelector(".fg-tl-empty")?.textContent).toBe("Nothing");
  });
});
