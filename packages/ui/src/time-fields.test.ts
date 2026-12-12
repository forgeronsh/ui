// @vitest-environment jsdom
import { act, createElement as h } from "react";
import { createRoot } from "react-dom/client";
import { afterEach, describe, expect, it, vi } from "vitest";
import {
  DurationInput,
  TimezonePicker,
  convertTime,
  formatMinutes,
  formatOffset,
  layoutOverlaps,
  parseMinutes,
  snapMinutes,
  timezoneOffset,
} from "./index";

(globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true;

let host: HTMLElement | undefined;
const roots: Array<ReturnType<typeof createRoot>> = [];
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
  return host;
};

describe("minutes, columns and time zones", () => {
  it("snaps minutes and reads durations", () => {
    expect(snapMinutes(67)).toBe(60);
    expect(snapMinutes(68)).toBe(75);
    expect(snapMinutes(61, 15, "ceil")).toBe(75);
    expect(snapMinutes(74, 15, "floor")).toBe(60);
    expect(formatMinutes(90)).toBe("1 h 30");
    expect(formatMinutes(45)).toBe("45 min");
    expect(parseMinutes("1h30")).toBe(90);
    expect(parseMinutes("1.5h")).toBe(90);
    expect(parseMinutes("45")).toBe(45);
    expect(parseMinutes("soon")).toBeNull();
  });

  it("lays out overlapping events in columns of their cluster", () => {
    const items = [
      { id: "a", start: 540, end: 600 },
      { id: "b", start: 570, end: 630 },
      { id: "c", start: 600, end: 660 },
      { id: "d", start: 720, end: 780 },
    ];
    const placed = layoutOverlaps(items, (i) => i);
    const by = Object.fromEntries(placed.map((p) => [p.item.id, p]));
    expect([by.a!.column, by.a!.columns]).toEqual([0, 2]);
    expect([by.b!.column, by.b!.columns]).toEqual([1, 2]);
    // c starts when a ends: it reuses column 0.
    expect([by.c!.column, by.c!.columns]).toEqual([0, 2]);
    expect([by.d!.column, by.d!.columns]).toEqual([0, 1]);
  });

  it("converts between time zones, daylight saving included", () => {
    expect(convertTime("2026-11-18", "09:00", "Europe/Paris", "America/New_York")).toEqual({
      date: "2026-11-18",
      time: "03:00",
    });
    // Paris is on summer time, New York too: six hours apart; the day changes in Tokyo.
    expect(convertTime("2026-07-01", "20:00", "Europe/Paris", "Asia/Tokyo")).toEqual({
      date: "2026-07-02",
      time: "03:00",
    });
    expect(timezoneOffset("Europe/Paris", Date.UTC(2026, 0, 15, 12))).toBe(60);
    expect(timezoneOffset("Europe/Paris", Date.UTC(2026, 6, 15, 12))).toBe(120);
    expect(formatOffset(330)).toBe("UTC+5:30");
    expect(formatOffset(-300)).toBe("UTC-5");
    expect(formatOffset(0)).toBe("UTC");
  });
});

describe("fields", () => {
  it("DurationInput carries minutes into hours and picks a preset", async () => {
    const onChange = vi.fn<(...args: any[]) => void>();
    const el = await mount(h(DurationInput, { label: "Duration", defaultValue: 75, onChange }));
    const inputs = el.querySelectorAll<HTMLInputElement>("input");
    expect(inputs[0]!.value).toBe("1");
    expect(inputs[1]!.value).toBe("15");
    const preset = [...el.querySelectorAll<HTMLElement>(".fg-dur-preset")].find(
      (b) => b.textContent === "30 min",
    )!;
    await act(async () => preset.click());
    expect(onChange).toHaveBeenLastCalledWith(30);
    expect(preset.getAttribute("aria-pressed")).toBe("true");
  });

  it("TimezonePicker holds a zone", async () => {
    const el = await mount(
      h(TimezonePicker, {
        label: "Time zone",
        defaultValue: "Europe/Paris",
        timezones: ["Europe/Paris", "America/New_York"],
        now: Date.UTC(2026, 10, 18, 12),
      }),
    );
    expect(el.querySelector("input")).not.toBeNull();
    expect((el.querySelector("input") as HTMLInputElement).value).toContain("Europe/Paris");
  });
});
