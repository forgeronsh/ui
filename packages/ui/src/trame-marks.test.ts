import { createElement as h } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import {
  Count,
  Pills,
  ProgressRing,
  ringCells,
  ringLit,
  ringSteps,
  Shimmer,
  StepsBar,
  progressPercent,
  stepState,
} from "./trame-marks";

describe("progressPercent", () => {
  it("rounds the ratio to a whole percentage", () => {
    expect(progressPercent(1, 3)).toBe(33);
    expect(progressPercent(50, 100)).toBe(50);
  });
  it("stays between 0 and 100", () => {
    expect(progressPercent(-4, 10)).toBe(0);
    expect(progressPercent(12, 10)).toBe(100);
  });
  it("is 0 when max is not positive", () => {
    expect(progressPercent(3, 0)).toBe(0);
    expect(progressPercent(3, Number.NaN)).toBe(0);
  });
});

describe("stepState", () => {
  it("marks steps before the current one done", () => {
    expect([0, 1, 2, 3].map((i) => stepState(i, 2))).toEqual(["done", "done", "current", "todo"]);
  });
  it("marks every step done past the end", () => {
    expect([0, 1].map((i) => stepState(i, 2))).toEqual(["done", "done"]);
  });
});

describe("Count", () => {
  it("caps the number at max", () => {
    expect(renderToStaticMarkup(h(Count, { value: 120, max: 99 }))).toContain(">99+<");
  });
  it("draws the ink key", () => {
    expect(renderToStaticMarkup(h(Count, { value: 3, tone: "ink" }))).toContain("fg-count-ink");
  });
});

describe("Pills", () => {
  const options = [
    { value: "all", label: "All", count: 12 },
    { value: "mine", label: "Mine" },
  ];
  it("presses the first option by default", () => {
    const html = renderToStaticMarkup(h(Pills, { label: "Filter", options }));
    expect(html).toContain('role="group"');
    expect(html).toMatch(
      /class="fg-pill fg-on" aria-pressed="true">All<span[^>]*fg-count fg-count-ink/,
    );
    expect(html).toContain('aria-pressed="false">Mine');
  });
  it("follows a controlled value", () => {
    const html = renderToStaticMarkup(h(Pills, { label: "Filter", options, value: "mine" }));
    expect(html).toContain('class="fg-pill fg-on" aria-pressed="true">Mine');
  });
});

describe("ProgressRing", () => {
  it("is a progress bar when labelled", () => {
    const html = renderToStaticMarkup(h(ProgressRing, { value: 3, max: 4, label: "Upload" }));
    expect(html).toContain('role="progressbar"');
    expect(html).toContain('aria-valuenow="3"');
    expect(html).toContain("--v:75%");
  });
  it("is hidden without a label", () => {
    expect(renderToStaticMarkup(h(ProgressRing, { value: 10 }))).toContain('aria-hidden="true"');
  });
  it("lights its cells clockwise from twelve o'clock, corners left out", () => {
    const cells = ringCells(7);
    expect(cells).toHaveLength(20);
    expect(cells[0]).toEqual([3, 0]);
    expect(cells[1]).toEqual([4, 0]);
    expect(cells.some(([x, y]) => (x === 0 || x === 6) && (y === 0 || y === 6))).toBe(false);
    expect(ringLit(50, 20)).toBe(10);
    expect(ringLit(140, 20)).toBe(20);
  });
  it("goes straight from one fill to another in at most four steps", () => {
    expect(ringSteps(0, 20)).toEqual([5, 10, 15, 20]);
    expect(ringSteps(12, 10)).toEqual([11, 10]);
    expect(ringSteps(4, 4)).toEqual([]);
  });
});

describe("StepsBar", () => {
  it("marks done, current and coming steps", () => {
    const html = renderToStaticMarkup(
      h(StepsBar, { steps: ["Plan", "Build", "Ship"], current: 1 }),
    );
    expect(html).toContain('<li class="fg-done">');
    expect(html).toContain('<li class="fg-on" aria-current="step">');
    expect(html).toContain("<li>");
  });
});

describe("Shimmer", () => {
  it("drops the light when inactive", () => {
    expect(renderToStaticMarkup(h(Shimmer, { children: "Thinking" }))).toContain("fg-shim");
    expect(renderToStaticMarkup(h(Shimmer, { active: false, children: "Done" }))).not.toContain(
      "fg-shim",
    );
  });
});
