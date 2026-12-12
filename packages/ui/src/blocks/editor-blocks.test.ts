// @vitest-environment jsdom
import { Square01Icon } from "@forgeron/icons";
import { createElement as h } from "react";
import { act } from "react";
import { createRoot } from "react-dom/client";
import { renderToStaticMarkup as html } from "react-dom/server";
import { afterEach, describe, expect, it, vi } from "vitest";
import {
  CanvasToolbar,
  EDITOR_FILL_PATTERNS,
  FillPicker,
  ShortcutsSheet,
  StrokePicker,
  CanvasToolbarTool,
  CanvasToolbarUndo,
  FillPickerColor,
  FillPickerType,
  ShortcutsSheetContent,
  ShortcutsSheetSearch,
  ShortcutsSheetSections,
  StrokePickerPreview,
  StrokePickerWidth,
  editorDashArray,
  editorGroupShortcuts,
  editorInkOn,
  editorPatternCells,
  editorPatternDensity,
  editorShortcutEntries,
} from "../index";

(globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true;

let host: HTMLElement | undefined;
const roots: Array<ReturnType<typeof createRoot>> = [];
const track = (root: ReturnType<typeof createRoot>) => {
  roots.push(root);
  return root;
};
afterEach(async () => {
  await act(async () => {
    for (const root of roots.splice(0)) root.unmount();
  });
  host?.remove();
  host = undefined;
  document.body.innerHTML = "";
  vi.restoreAllMocks();
});
const mount = async (element: Parameters<ReturnType<typeof createRoot>["render"]>[0]) => {
  host = document.createElement("div");
  document.body.append(host);
  const root = track(createRoot(host));
  await act(async () => root.render(element));
  return host;
};
const key = async (el: Element, k: string, init: KeyboardEventInit = {}) =>
  act(async () => {
    el.dispatchEvent(new KeyboardEvent("keydown", { key: k, bubbles: true, ...init }));
  });
const click = async (el: Element) =>
  act(async () => {
    el.dispatchEvent(new MouseEvent("click", { bubbles: true }));
  });
const q = <T extends Element = HTMLElement>(sel: string, root: ParentNode = document) =>
  root.querySelector<T>(sel);
describe("shortcut model", () => {
  const actions = [
    { id: "undo", label: "Undo", shortcut: "mod+z", group: "Edit" },
    {
      id: "tool",
      label: "Tools",
      actions: [{ id: "rect", label: "Rectangle", shortcut: "r" }],
      group: "Tools",
    },
    { id: "plain", label: "No key" },
  ];
  const entries = [
    ...editorShortcutEntries(actions),
    { id: "pan", label: "Pan", keys: ["Space", "drag"], group: "View", keywords: ["move", "hand"] },
  ];

  it("lists actions that have a key, nested ones in their group", () => {
    expect(editorShortcutEntries(actions).map((e) => [e.id, e.group])).toEqual([
      ["undo", "Edit"],
      ["rect", "Tools"],
    ]);
  });

  it("groups by section and reads keys for the platform", () => {
    const mac = editorGroupShortcuts(entries, "", { mac: true });
    expect(mac.map((s) => s.name)).toEqual(["Edit", "Tools", "View"]);
    expect(mac[0]!.items[0]!.keys).toEqual(["⌘", "Z"]);
    expect(editorGroupShortcuts(entries, "", { mac: false })[0]!.items[0]!.keys).toEqual([
      "Ctrl",
      "Z",
    ]);
  });

  it("searches label, section, keywords and keys, all words", () => {
    expect(editorGroupShortcuts(entries, "rect")[0]!.items[0]!.id).toBe("rect");
    expect(editorGroupShortcuts(entries, "hand")[0]!.items[0]!.id).toBe("pan");
    expect(editorGroupShortcuts(entries, "edit z")[0]!.items[0]!.id).toBe("undo");
    expect(editorGroupShortcuts(entries, "space")).toHaveLength(1);
    expect(editorGroupShortcuts(entries, "zzzz")).toEqual([]);
  });

  it("puts entries with no group in the fallback section", () => {
    expect(editorGroupShortcuts([{ id: "x", label: "X", shortcut: "x" }])[0]!.name).toBe("General");
  });
});

describe("style model", () => {
  it("scales dashes with the width", () => {
    expect(editorDashArray("solid", 4)).toBeUndefined();
    expect(editorDashArray("dashed", 2)).toBe("8 6");
    expect(editorDashArray("dotted", 3)).toBe("3 6");
    expect(editorDashArray("dotted", 0)).toBe("1 2");
  });

  it("has 4 x 4 dither patterns with growing density", () => {
    for (const rows of Object.values(EDITOR_FILL_PATTERNS)) {
      expect(rows).toHaveLength(4);
      expect(rows.every((r) => r.length === 4)).toBe(true);
    }
    expect(editorPatternCells("dots-50")).toHaveLength(8);
    expect(editorPatternCells("nope")).toEqual([]);
    expect(editorPatternDensity("dots-25")).toBeLessThan(editorPatternDensity("dots-50"));
    expect(editorPatternDensity("dots-50")).toBeLessThan(editorPatternDensity("dots-75"));
  });

  it("picks an ink", () => {
    expect(editorInkOn("#ffffff")).toBe("#0a0a0a");
    expect(editorInkOn("#000000")).toBe("#ffffff");
    expect(editorInkOn("nope")).toBe("#0a0a0a");
  });
});

describe("CanvasToolbar", () => {
  const tools = [
    { id: "select", label: "Select", icon: Square01Icon, shortcut: "v", group: "pointer" },
    {
      id: "shape",
      label: "Shape",
      icon: Square01Icon,
      shortcut: "r",
      group: "draw",
      variants: [
        { id: "rect", label: "Rectangle", icon: Square01Icon },
        { id: "ellipse", label: "Ellipse", icon: Square01Icon, shortcut: "o" },
      ],
    },
    { id: "text", label: "Text", icon: Square01Icon, shortcut: "t", group: "draw", disabled: true },
  ];

  it("shows the active tool as pressed and changes it on click", async () => {
    const onChange = vi.fn<(...args: unknown[]) => void>();
    const el = await mount(
      h(CanvasToolbar, { label: "Tools", tools, defaultValue: "select", onChange }),
    );
    const bar = q('[role="toolbar"]', el)!;
    expect(bar.getAttribute("aria-label")).toBe("Tools");
    const select = q('[aria-label="Select"]', el)!;
    const shape = [...el.querySelectorAll("button")].find((b) =>
      b.getAttribute("aria-label")?.startsWith("Shape,"),
    )!;
    expect(select.getAttribute("aria-pressed")).toBe("true");
    expect(shape.getAttribute("aria-pressed")).toBe("false");
    await click(shape);
    expect(onChange).toHaveBeenCalledWith("shape");
    expect(shape.getAttribute("aria-pressed")).toBe("true");
    expect(select.getAttribute("aria-pressed")).toBe("false");
  });

  it("marks a disabled tool and does not pick it", async () => {
    const onChange = vi.fn<(...args: unknown[]) => void>();
    const el = await mount(
      h(CanvasToolbar, { label: "Tools", tools, defaultValue: "select", onChange }),
    );
    const text = q('[aria-label="Text"]', el)!;
    expect(text.hasAttribute("data-disabled") || text.hasAttribute("disabled")).toBe(true);
    await click(text);
    expect(onChange).not.toHaveBeenCalled();
  });

  it("picks a tool by its key, a variant by its own, and not while typing", async () => {
    const onChange = vi.fn<(...args: unknown[]) => void>();
    const onVariantChange = vi.fn<(...args: unknown[]) => void>();
    await mount(
      h(CanvasToolbar, {
        label: "Tools",
        tools,
        defaultValue: "select",
        onChange,
        onVariantChange,
      }),
    );
    await key(document.body, "r");
    expect(onChange).toHaveBeenLastCalledWith("shape");
    await key(document.body, "o");
    expect(onVariantChange).toHaveBeenCalledWith("shape", "ellipse");
    onChange.mockClear();
    await key(document.body, "t");
    expect(onChange).not.toHaveBeenCalled();
    const input = document.createElement("input");
    document.body.append(input);
    await key(input, "v");
    input.remove();
    expect(onChange).not.toHaveBeenCalled();
  });

  it("turns off the keys with shortcuts=false and hints undo / redo state", async () => {
    const onChange = vi.fn<(...args: unknown[]) => void>();
    const onUndo = vi.fn<(...args: unknown[]) => void>();
    const el = await mount(
      h(CanvasToolbar, {
        label: "Tools",
        tools,
        defaultValue: "select",
        onChange,
        shortcuts: false,
        onUndo,
        onRedo: vi.fn<(...args: unknown[]) => void>(),
        canRedo: false,
      }),
    );
    await key(document.body, "r");
    expect(onChange).not.toHaveBeenCalled();
    expect(
      q('[aria-label="Redo"]', el)!.hasAttribute("data-disabled") ||
        q('[aria-label="Redo"]', el)!.hasAttribute("disabled"),
    ).toBe(true);
    await click(q('[aria-label="Undo"]', el)!);
    expect(onUndo).toHaveBeenCalledTimes(1);
  });

  it("lays out vertically", () => {
    const out = html(h(CanvasToolbar, { label: "Tools", tools, orientation: "vertical" }));
    expect(out).toContain("fg-toolbar-v");
    expect(out).toContain('aria-orientation="vertical"');
  });
});

describe("StrokePicker and FillPicker", () => {
  it("shows the fields asked for", () => {
    const all = html(h(StrokePicker, { label: "Stroke" }));
    for (const w of [
      "Stroke colour",
      "Stroke width",
      "Stroke style",
      "Stroke ends",
      "Stroke opacity",
    ])
      expect(all).toContain(w);
    const some = html(h(StrokePicker, { label: "Stroke", fields: ["width"], preview: false }));
    expect(some).toContain("Stroke width");
    expect(some).not.toContain("Stroke ends");
    expect(some).not.toContain("fg-edt-style-preview");
  });

  it("changes dash and cap and reports the whole value", async () => {
    const onChange = vi.fn<(...args: unknown[]) => void>();
    const el = await mount(h(StrokePicker, { label: "Stroke", onChange }));
    await click(q('[aria-label="Dashed"]', el)!);
    expect(onChange).toHaveBeenLastCalledWith({
      color: "#ededed",
      width: 2,
      dash: "dashed",
      cap: "butt",
      opacity: 1,
    });
    const round = [...el.querySelectorAll("button")].find((b) => b.textContent === "Round")!;
    await click(round);
    expect(onChange.mock.lastCall![0]).toMatchObject({ dash: "dashed", cap: "round" });
    expect(q("line", q(".fg-edt-style-preview", el)!)!.getAttribute("stroke-dasharray")).toBe(
      "8 6",
    );
  });

  it("switches the fill between none, solid and pattern", async () => {
    const onChange = vi.fn<(...args: unknown[]) => void>();
    const el = await mount(h(FillPicker, { label: "Fill", onChange }));
    expect(el.textContent).toContain("No fill");
    const seg = (name: string) =>
      [...el.querySelectorAll("button")].find((b) => b.textContent === name)!;
    await click(seg("Solid"));
    expect(onChange).toHaveBeenLastCalledWith({ type: "solid", color: "#ff4f1f" });
    await click(seg("Pattern"));
    expect(onChange.mock.lastCall![0]).toMatchObject({ type: "pattern", pattern: "dots-25" });
    const radios = el.querySelectorAll('[role="radio"]');
    expect(radios.length).toBe(Object.keys(EDITOR_FILL_PATTERNS).length);
    await click(radios[2]!);
    expect(onChange.mock.lastCall![0]).toMatchObject({ pattern: "dots-75" });
    expect(radios[2]!.getAttribute("aria-checked")).toBe("true");
  });
});

describe("ShortcutsSheet", () => {
  const actions = [
    { id: "undo", label: "Undo", shortcut: "mod+z", group: "Edit" },
    { id: "rect", label: "Rectangle", shortcut: "r", group: "Tools" },
  ];

  it("renders nothing while closed and opens on ?", async () => {
    const onOpenChange = vi.fn<(...args: unknown[]) => void>();
    await mount(h(ShortcutsSheet, { actions, onOpenChange }));
    expect(q('[role="dialog"]')).toBeNull();
    await key(document.body, "?", { shiftKey: true });
    expect(onOpenChange).toHaveBeenLastCalledWith(true);
    expect(q('[role="dialog"]')).not.toBeNull();
  });

  it("lists sections and keys, and filters by search", async () => {
    await mount(
      h(ShortcutsSheet, {
        actions,
        defaultOpen: true,
        mac: false,
        entries: [{ id: "pan", label: "Pan", keys: ["Space"], group: "View" }],
      }),
    );
    const dialog = q('[role="dialog"]')!;
    expect(dialog.textContent).toContain("Edit");
    expect(dialog.textContent).toContain("Ctrl");
    expect(dialog.querySelectorAll(".fg-edt-sheet-sec")).toHaveLength(3);
    const input = q<HTMLInputElement>('input[type="search"]', dialog)!;
    await act(async () => {
      Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, "value")!.set!.call(
        input,
        "rect",
      );
      input.dispatchEvent(new Event("input", { bubbles: true }));
    });
    expect(dialog.querySelectorAll(".fg-edt-sheet-sec")).toHaveLength(1);
    await act(async () => {
      Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, "value")!.set!.call(input, "zzz");
      input.dispatchEvent(new Event("input", { bubbles: true }));
    });
    expect(dialog.textContent).toContain("No shortcut matches");
  });

  it("closes on Escape", async () => {
    const onOpenChange = vi.fn<(...args: unknown[]) => void>();
    await mount(h(ShortcutsSheet, { actions, defaultOpen: true, onOpenChange }));
    await key(q('[role="dialog"]')!, "Escape");
    expect(onOpenChange).toHaveBeenLastCalledWith(false);
    expect(q('[role="dialog"]')).toBeNull();
  });
});

describe("editor blocks in parts", () => {
  const fn = () => vi.fn<(...args: unknown[]) => void>();

  it("CanvasToolbar parts pick tools, undo and keep the context", async () => {
    const onChange = fn();
    const onUndo = fn();
    const tools = [
      { id: "a", label: "Alpha", icon: Square01Icon },
      { id: "b", label: "Beta", icon: Square01Icon },
    ];
    const el = await mount(
      h(
        CanvasToolbar,
        { label: "Tools", tools, onChange, onUndo, shortcuts: false },
        h(CanvasToolbarTool, { tool: tools[1]! }),
        h(CanvasToolbarUndo),
      ),
    );
    expect(el.querySelectorAll("[data-slot='canvas-toolbar-tool']")).toHaveLength(1);
    await click(q("[data-slot='canvas-toolbar-tool']", el)!);
    expect(onChange).toHaveBeenCalledWith("b");
    await click(q("[data-slot='canvas-toolbar-undo']", el)!);
    expect(onUndo).toHaveBeenCalled();
    expect(() => html(h(CanvasToolbarUndo))).toThrow(/CanvasToolbar/);
  });

  it("StrokePicker and FillPicker take their parts in the order given", async () => {
    const stroke = html(
      h(StrokePicker, { label: "Stroke" }, h(StrokePickerWidth), h(StrokePickerPreview)),
    );
    expect(stroke.indexOf("Width")).toBeLessThan(stroke.indexOf("fg-edt-style-preview"));
    expect(stroke).not.toContain("Ends");
    const onChange = fn();
    const el = await mount(
      h(FillPicker, { label: "Fill", onChange }, h(FillPickerType), h(FillPickerColor)),
    );
    expect(q("[aria-label='Fill type']", el)).not.toBeNull();
    expect(q("[data-slot='fill-picker-patterns']", el)).toBeNull();
  });

  it("ShortcutsSheet parts: your own title and sections", async () => {
    await mount(
      h(
        ShortcutsSheet,
        { open: true, actions: [{ id: "u", label: "Undo", shortcut: "mod+z", group: "Edit" }] },
        h(
          ShortcutsSheetContent,
          { title: "Keys" },
          h(ShortcutsSheetSearch),
          h(ShortcutsSheetSections),
        ),
      ),
    );
    expect(q("[data-slot='shortcuts-sheet-content']")?.textContent).toContain("Keys");
    expect(q("[data-slot='shortcuts-sheet-content']")?.textContent).toContain("Undo");
  });
});
