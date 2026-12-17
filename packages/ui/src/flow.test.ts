import { createElement as h } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { LogView } from "./log-view";
import { OutlineRail } from "./outline-rail";
import { Timeline, TimelineItem, TimelineLane, TimelineLanes, TimelinePips } from "./timeline";

describe("Timeline", () => {
  it("marks the current step and says each state to assistive technology", () => {
    const out = renderToStaticMarkup(
      h(
        Timeline,
        null,
        h(TimelineItem, { state: "done", title: "Manager" }),
        h(TimelineItem, { state: "current", title: "Finance" }),
        h(TimelineItem, { state: "todo", title: "Order" }),
      ),
    );
    expect(out).toContain('data-state="current" aria-current="step"');
    expect(out).toContain('<span class="fg-sr">done</span>');
    expect(out).toContain('<span class="fg-sr">to come</span>');
    // A decided step draws its pixel mark, a step to come none.
    expect(out.match(/<svg/g)?.length).toBe(1);
  });

  it("puts lanes side by side inside a step", () => {
    const out = renderToStaticMarkup(
      h(
        TimelineItem,
        { state: "current", title: "Finance and IT" },
        h(
          TimelineLanes,
          null,
          h(TimelineLane, { state: "done", title: "Finance" }),
          h(TimelineLane, { state: "current", title: "IT" }),
        ),
      ),
    );
    expect(out).toContain('class="fg-tl-lanes"');
    expect(out.match(/fg-tl-lane"/g)?.length).toBe(2);
  });
});

describe("TimelinePips", () => {
  it("counts the steps done, leaves skipped ones out and names a refusal", () => {
    expect(
      renderToStaticMarkup(h(TimelinePips, { states: ["done", "skipped", "current", "todo"] })),
    ).toContain('aria-label="1 of 3 steps done"');
    expect(renderToStaticMarkup(h(TimelinePips, { states: ["done", "declined"] }))).toContain(
      'aria-label="1 of 2 steps done, one declined"',
    );
  });
});

describe("LogView", () => {
  it("numbers from start, marks levels and the words searched", () => {
    const out = renderToStaticMarkup(
      h(LogView, {
        start: 11,
        query: "bundle",
        lines: [
          { time: "14:02", text: "Sealing the Bundle" },
          { level: "error", text: "missing permission" },
        ],
      }),
    );
    expect(out).toContain('<span class="fg-log-n" aria-hidden="true">11</span>');
    expect(out).toContain("<mark>Bundle</mark>");
    expect(out).toContain('data-level="error"');
    expect(out).toContain('<span class="fg-sr">Error: </span>');
  });

  it("says when there is nothing", () => {
    expect(renderToStaticMarkup(h(LogView, { lines: [], empty: "Waiting" }))).toContain("Waiting");
  });
});

describe("OutlineRail", () => {
  it("draws a dash and a link per heading, the active one current", () => {
    const out = renderToStaticMarkup(
      h(OutlineRail, {
        active: "b",
        headings: [
          { id: "a", label: "Before you start" },
          { id: "b", label: "Steps", level: 2 },
        ],
      }),
    );
    expect(out).toContain('aria-label="On this page"');
    expect(out.match(/<i /g)?.length).toBe(2);
    expect(out).toContain('href="#b" data-level="2" aria-current="location"');
  });
});
