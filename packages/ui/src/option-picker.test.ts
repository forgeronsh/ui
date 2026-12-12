// OptionPicker (UI-44, decision UI-39): a value with a mark, chosen in a list. The three pickers of
// a record's properties are its presets (their own tests are in pickers.test.ts, unchanged).
import { createElement as h } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { OptionPicker, PriorityPicker, QuarterPicker, SizePicker } from "./index";

const html = (el: Parameters<typeof renderToStaticMarkup>[0]) => renderToStaticMarkup(el);

const options = [
  { value: "low", label: "Low" },
  { value: "high", label: "High", glyph: h("i", { className: "g" }), hint: "asap" },
] as const;

describe("OptionPicker", () => {
  it("shows the chosen option's name and mark, with its own slot", () => {
    const out = html(h(OptionPicker, { label: "Urgency", options: [...options], value: "high" }));
    expect(out).toContain('data-slot="option-picker"');
    expect(out).toContain("High");
    expect(out).toContain('class="g"');
    expect(out).toContain("fg-selm-chip");
  });
  it("draws the field variant in a form", () => {
    const out = html(h(OptionPicker, { label: "U", options: [...options], variant: "field" }));
    expect(out).not.toContain("fg-selm-chip");
    expect(out).toContain("fg-selm-caret");
  });
  it("takes numbers and null as values", () => {
    const out = html(
      h(OptionPicker, {
        label: "Level",
        options: [
          { value: null, label: "None" },
          { value: 2, label: "Two" },
        ],
        value: null,
      }),
    );
    expect(out).toContain("None");
  });
  it("lets the caller rename the slot", () => {
    const extra = { "data-slot": "mine" } as Record<string, string>;
    const out = html(
      h(OptionPicker, { label: "U", options: [...options], value: "low", ...extra }),
    );
    expect(out).toContain('data-slot="mine"');
  });
});

describe("the presets keep their own slot", () => {
  it("draws the three pickers through OptionPicker", () => {
    expect(html(h(PriorityPicker, { value: 2 }))).toContain('data-slot="priority-picker"');
    expect(html(h(SizePicker, { value: 3 }))).toContain('data-slot="size-picker"');
    expect(html(h(QuarterPicker, { years: [2026], value: "2026-Q1" }))).toContain(
      'data-slot="quarter-picker"',
    );
  });
});
