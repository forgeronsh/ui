import { createElement as h } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import {
  LabelPicker,
  PersonPicker,
  PriorityGlyph,
  PriorityPicker,
  QuarterGlyph,
  QuarterPicker,
  SizePicker,
  StatusGlyph,
  StatusPicker,
  statusFrames,
  sweepFrames,
  type StatusKind,
} from "./index";

// The markup these cases pin, without the shadcn `data-slot` names (data-slot.test.ts checks them).
const html = (...args: Parameters<typeof renderToStaticMarkup>) =>
  renderToStaticMarkup(...args).replace(/ data-slot="[^"]*"/g, "");

describe("glyphs", () => {
  it("draws on the 12-pixel grid, decorative, in the colour of its meaning", () => {
    const out = html(h(StatusGlyph, { status: "progress" }));
    expect(out).toMatch(
      /^<svg class="fg-glyph fg-status-glyph fg-st-progress" viewBox="0 0 12 12"/,
    );
    expect(out).toContain('aria-hidden="true"');
  });
  it("fills more as the status advances: half, three quarters, full", () => {
    const lit = (status: "progress" | "review" | "done") =>
      html(h(StatusGlyph, { status })).split("h1v1h-1z").length - 1;
    expect(lit("review")).toBeGreaterThan(lit("progress"));
    expect(lit("done")).toBeGreaterThan(lit("review"));
  });
  it("goes straight from one status to another, never through those in between", () => {
    const seen = (from: StatusKind, to: StatusKind) =>
      new Set(statusFrames(from, to).map((f) => f.status));
    expect([...seen("backlog", "review")]).toEqual(["review"]);
    expect(seen("review", "todo").has("progress")).toBe(false);
    expect(seen("done", "todo").has("review")).toBe(false);
    expect(statusFrames("backlog", "done").length).toBeLessThan(10);
  });
  it("sweeps a glyph in steps: out from the top, in from the base", () => {
    const from = ["............", "............", "##..........", "##.........."];
    const to = ["............", "............", "............", "##........##"];
    const frames = sweepFrames(from, to, 2);
    expect(frames.at(-1)).toEqual(to);
    // the first step clears from the top row, right to left; the last one lands on `to`
    expect(frames[0]?.[2]).toBe("#...........");
    expect(frames[0]?.[3]).toBe("##..........");
  });
  it("erases the tick from its tip before the disc unfills", () => {
    const frames = statusFrames("done", "review");
    expect(frames.length).toBeGreaterThan(1);
    const first = frames[0]?.rows ?? [];
    // the tip (top right of the tick) is filled back first, its start (left) still a hole
    expect(first[4]?.[9]).toBe("#");
    expect(first[6]?.[2]).toBe(".");
    expect(frames.at(-1)?.status).toBe("review");
  });
  it("sets urgent apart", () => {
    expect(html(h(PriorityGlyph, { level: 1 }))).toContain("fg-pr-urgent");
    expect(html(h(PriorityGlyph, { level: 3 }))).toContain('class="fg-glyph fg-pr"');
  });
  it("fills the cell of the quarter", () => {
    const q1 = html(h(QuarterGlyph, { quarter: 1 }));
    const q4 = html(h(QuarterGlyph, { quarter: 4 }));
    expect(q1).not.toBe(q4);
    expect(q1).toContain("M1 1h1v1h-1z");
  });
});

describe("pickers", () => {
  it("shows the current status with its glyph and name", () => {
    const out = html(h(StatusPicker, { value: "review" }));
    expect(out).toContain("fg-st-review");
    expect(out).toContain("In Review");
    expect(out).toContain("fg-selm-chip");
  });
  it("renames states", () => {
    expect(html(h(StatusPicker, { value: "done", names: { done: "Solved" } }))).toContain("Solved");
  });
  it("keeps the name for assistive technology when only the mark shows", () => {
    const out = html(h(PriorityPicker, { value: 1, markOnly: true }));
    expect(out).toContain('<span class="fg-sr">Urgent</span>');
    expect(out).toContain("fg-selm-mark");
  });
  it("writes sizes and quarters", () => {
    expect(html(h(SizePicker, { value: 3 }))).toContain(">M<");
    expect(html(h(QuarterPicker, { years: [2026], value: "2026-Q4" }))).toContain("Q4 2026");
    expect(html(h(QuarterPicker, { years: [2026], value: null, clearable: true }))).toContain(
      "No quarter",
    );
  });
  it("marks the viewer and names nobody", () => {
    const people = [
      { id: "a", name: "Ana Bel" },
      { id: "b", name: "Cy Dee" },
    ];
    expect(html(h(PersonPicker, { people, me: "a", value: "a" }))).toContain("Ana Bel (you)");
    expect(html(h(PersonPicker, { people, value: null, noneLabel: "No assignee" }))).toContain(
      "No assignee",
    );
  });
  it("lists the chosen labels with their colours", () => {
    const out = html(
      h(LabelPicker, {
        labels: [
          { value: "bug", label: "Bug", color: "red" },
          { value: "ops", label: "Warehouse", color: "orange" },
        ],
        value: ["bug"],
      }),
    );
    expect(out).toContain("background:red");
    expect(out).toContain("Bug");
    expect(out).not.toContain("Warehouse");
    expect(out).toContain("fg-selm-chip");
  });
  it("draws labels as a form field with its caret", () => {
    const out = html(
      h(LabelPicker, {
        labels: [{ value: "bug", label: "Bug", color: "red" }],
        variant: "field",
      }),
    );
    expect(out).not.toContain("fg-selm-chip");
    expect(out).toContain("fg-selm-caret");
  });
});
