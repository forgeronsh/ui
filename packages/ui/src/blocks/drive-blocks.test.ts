// @vitest-environment jsdom
import { act, createElement as h } from "react";
import { createRoot } from "react-dom/client";
import { renderToStaticMarkup as html } from "react-dom/server";
import { afterEach, describe, expect, it, vi } from "vitest";
import {
  acceptsFile,
  DRIVE_DRAG_TYPE,
  DropZone,
  FileBrowser,
  FileBrowserHeader,
  FileBrowserRow,
  FileBrowserTiles,
  fileKindOf,
  FileTypeMark,
  formatBytes,
  formatWhen,
  SelectionBar,
  selectionAfterClick,
  sortDriveItems,
  UploadQueue,
  UploadQueueHeader,
  UploadQueueList,
  UploadQueueRow,
  uploadSummary,
  type DriveItem,
} from "../index";

(globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true;

let host: HTMLElement | undefined;
afterEach(() => {
  host?.remove();
  host = undefined;
});
const mount = async (element: Parameters<ReturnType<typeof createRoot>["render"]>[0]) => {
  host = document.createElement("div");
  document.body.append(host);
  const root = createRoot(host);
  await act(async () => root.render(element));
  return host;
};
const key = async (el: Element, k: string, init: KeyboardEventInit = {}) =>
  act(async () => {
    el.dispatchEvent(new KeyboardEvent("keydown", { key: k, bubbles: true, ...init }));
  });
const click = async (el: Element, init: MouseEventInit = {}) =>
  act(async () => {
    el.dispatchEvent(new MouseEvent("click", { bubbles: true, ...init }));
  });
/** A drag event with a fake DataTransfer: jsdom has none. */
const drag = async (
  el: Element,
  type: string,
  data: { types: string[]; files?: File[]; get?: Record<string, string> },
) =>
  act(async () => {
    const event = new Event(type, { bubbles: true, cancelable: true });
    Object.defineProperty(event, "dataTransfer", {
      value: {
        types: data.types,
        files: data.files ?? [],
        getData: (t: string) => data.get?.[t] ?? "",
        setData: () => {},
        dropEffect: "none",
        effectAllowed: "all",
      },
    });
    el.dispatchEvent(event);
  });
const typeInto = async (input: HTMLInputElement, value: string) =>
  act(async () => {
    const setter = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, "value")!.set!;
    setter.call(input, value);
    input.dispatchEvent(new Event("input", { bubbles: true }));
  });

describe("drive parts", () => {
  it("finds the kind of a file from its name", () => {
    expect(fileKindOf("Q3 report.PDF")).toBe("pdf");
    expect(fileKindOf("plan.xlsx")).toBe("sheet");
    expect(fileKindOf("photo.jpeg")).toBe("image");
    expect(fileKindOf("notes.md")).toBe("text");
    expect(fileKindOf("archive.tar.gz")).toBe("archive");
    expect(fileKindOf("Makefile")).toBe("other");
    expect(fileKindOf(".env")).toBe("other");
  });
  it("writes sizes and dates for people", () => {
    expect(formatBytes(840)).toBe("840 B");
    expect(formatBytes(12_400)).toBe("12 KB");
    expect(formatBytes(3_100_000)).toBe("3.1 MB");
    expect(formatBytes(undefined)).toBe("—");
    expect(formatWhen("2026-11-18 09:42", "2026-11-18")).toBe("09:42");
    expect(formatWhen("2026-11-12 09:42", "2026-11-18")).toBe("Nov 12");
    expect(formatWhen("2025-03-02", "2026-11-18")).toBe("Mar 2, 2025");
  });
  it("draws a decorative mark, named when it stands alone", () => {
    expect(html(h(FileTypeMark, { kind: "pdf" }))).toContain('aria-hidden="true"');
    expect(html(h(FileTypeMark, { kind: "pdf", label: "PDF" }))).toContain('aria-label="PDF"');
  });
});

describe("selection", () => {
  const order = ["a", "b", "c", "d", "e"];
  it("selects alone, toggles with ⌘, runs with ⇧", () => {
    expect(selectionAfterClick(["a", "b"], order, "c", {}, "a")).toEqual(["c"]);
    expect(selectionAfterClick(["a"], order, "c", { mod: true }, "a")).toEqual(["a", "c"]);
    expect(selectionAfterClick(["a", "c"], order, "c", { mod: true }, "a")).toEqual(["a"]);
    expect(selectionAfterClick(["b"], order, "d", { shift: true }, "b")).toEqual(["b", "c", "d"]);
    expect(selectionAfterClick(["e"], order, "c", { shift: true, mod: true }, "a")).toEqual([
      "e",
      "a",
      "b",
      "c",
    ]);
  });
  it("orders folders first, then by the key", () => {
    const items: DriveItem[] = [
      { id: "1", name: "b.pdf", size: 10 },
      { id: "2", name: "Zeta", kind: "folder" },
      { id: "3", name: "a.pdf", size: 30 },
    ];
    expect(sortDriveItems(items, { key: "name", direction: "asc" }).map((i) => i.id)).toEqual([
      "2",
      "3",
      "1",
    ]);
    expect(sortDriveItems(items, { key: "size", direction: "desc" }).map((i) => i.id)).toEqual([
      "2",
      "3",
      "1",
    ]);
  });
});

const ITEMS: DriveItem[] = [
  {
    id: "f1",
    name: "Contracts",
    kind: "folder",
    modified: "2026-11-10 10:00",
    owner: "Léa Martin",
  },
  { id: "a", name: "Dock plan.pdf", size: 240_000, modified: "2026-11-18 09:12", owner: "me" },
  { id: "b", name: "Tariffs 2027.xlsx", size: 52_000, modified: "2026-11-12 16:00" },
  { id: "c", name: "Yard.jpg", size: 1_800_000, modified: "2026-10-02 08:00", starred: true },
];

describe("FileBrowser", () => {
  it("lists folders first, with sortable headers and the selection marked", () => {
    const out = html(h(FileBrowser, { items: ITEMS, today: "2026-11-18", defaultSelected: ["b"] }));
    expect(out).toContain('role="grid"');
    expect(out).toContain('aria-multiselectable="true"');
    expect(out.indexOf("Contracts")).toBeLessThan(out.indexOf("Dock plan.pdf"));
    expect(out).toContain('aria-sort="ascending"');
    expect(out).toContain("09:12");
    expect(out).toMatch(/aria-selected="true"[^>]*>[\s\S]*?Tariffs 2027/);
  });
  it("selects by click, ⇧ click and ⌘ click, and opens on a double click", async () => {
    const onSelectedChange = vi.fn<(...args: unknown[]) => void>();
    const onOpen = vi.fn<(...args: unknown[]) => void>();
    const el = await mount(h(FileBrowser, { items: ITEMS, onSelectedChange, onOpen }));
    const row = (id: string) => el.querySelector(`[data-fb-item="${id}"]`)!;
    await click(row("a"));
    expect(onSelectedChange).toHaveBeenLastCalledWith(["a"]);
    await click(row("c"), { shiftKey: true });
    expect(onSelectedChange).toHaveBeenLastCalledWith(["a", "b", "c"]);
    await click(row("f1"), { metaKey: true });
    expect(onSelectedChange).toHaveBeenLastCalledWith(["a", "b", "c", "f1"]);
    await act(async () => {
      row("b").dispatchEvent(new MouseEvent("dblclick", { bubbles: true }));
    });
    expect(onOpen).toHaveBeenCalledWith("b");
  });
  it("moves with the arrows, extends with ⇧, selects all, clears, opens, deletes", async () => {
    const onSelectedChange = vi.fn<(...args: unknown[]) => void>();
    const onOpen = vi.fn<(...args: unknown[]) => void>();
    const onDelete = vi.fn<(...args: unknown[]) => void>();
    const el = await mount(
      h(FileBrowser, { items: ITEMS, onSelectedChange, onOpen, onDelete, defaultSelected: ["f1"] }),
    );
    const first = el.querySelector<HTMLElement>('[data-fb-item="f1"]')!;
    expect(first.tabIndex).toBe(0);
    first.focus();
    await key(first, "ArrowDown");
    expect(onSelectedChange).toHaveBeenLastCalledWith(["a"]);
    expect(document.activeElement?.getAttribute("data-fb-item")).toBe("a");
    await key(document.activeElement!, "ArrowDown", { shiftKey: true });
    expect(onSelectedChange).toHaveBeenLastCalledWith(["a", "b"]);
    await key(document.activeElement!, "a", { metaKey: true });
    expect(onSelectedChange).toHaveBeenLastCalledWith(["f1", "a", "b", "c"]);
    await key(document.activeElement!, "Delete");
    expect(onDelete).toHaveBeenCalledWith(["f1", "a", "b", "c"]);
    await key(document.activeElement!, "Escape");
    expect(onSelectedChange).toHaveBeenLastCalledWith([]);
    await key(document.activeElement!, "Enter");
    expect(onOpen).toHaveBeenCalledWith("b");
  });
  it("renames in place with F2", async () => {
    const onRename = vi.fn<(...args: unknown[]) => void>();
    const el = await mount(h(FileBrowser, { items: ITEMS, onRename, defaultSelected: ["a"] }));
    const row = el.querySelector<HTMLElement>('[data-fb-item="a"]')!;
    row.focus();
    await key(row, "F2");
    const input = el.querySelector<HTMLInputElement>(".fg-fbr-rename")!;
    expect(input).not.toBeNull();
    expect(input.selectionEnd).toBe("Dock plan".length);
    await typeInto(input, "Dock plan v2.pdf");
    await key(input, "Enter");
    expect(onRename).toHaveBeenCalledWith("a", "Dock plan v2.pdf");
    expect(el.querySelector(".fg-fbr-rename")).toBeNull();
  });
  it("selects the item under a right click and offers the menu of the selection", async () => {
    const menu = vi.fn<(ids: string[]) => { id: string; label: string }[]>((ids: string[]) =>
      ids.length ? [{ id: "trash", label: `Trash ${ids.length}` }] : [],
    );
    const onSelectedChange = vi.fn<(...args: unknown[]) => void>();
    const el = await mount(h(FileBrowser, { items: ITEMS, menu, onSelectedChange }));
    await act(async () => {
      el.querySelector('[data-fb-item="b"]')!.dispatchEvent(
        new MouseEvent("contextmenu", { bubbles: true, cancelable: true }),
      );
    });
    expect(onSelectedChange).toHaveBeenLastCalledWith(["b"]);
    expect(menu).toHaveBeenCalledWith(["b"]);
  });
  it("moves dragged items onto a folder and uploads files dropped on it", async () => {
    const onMove = vi.fn<(...args: unknown[]) => void>();
    const onDropFiles = vi.fn<(...args: unknown[]) => void>();
    const el = await mount(h(FileBrowser, { items: ITEMS, onMove, onDropFiles }));
    const folder = el.querySelector('[data-fb-item="f1"]')!;
    expect(el.querySelector('[data-fb-item="a"]')!.getAttribute("draggable")).toBe("true");
    await drag(folder, "dragover", { types: [DRIVE_DRAG_TYPE] });
    expect(folder.className).toContain("fg-fbr-over");
    await drag(folder, "drop", {
      types: [DRIVE_DRAG_TYPE],
      get: { [DRIVE_DRAG_TYPE]: JSON.stringify(["a", "b"]) },
    });
    expect(onMove).toHaveBeenCalledWith(["a", "b"], "f1");
    const file = new File(["x"], "scan.pdf", { type: "application/pdf" });
    await drag(folder, "drop", { types: ["Files"], files: [file] });
    expect(onDropFiles).toHaveBeenCalledWith([file], "f1");
    await drag(el.querySelector(".fg-fbr")!, "drop", { types: ["Files"], files: [file] });
    expect(onDropFiles).toHaveBeenLastCalledWith([file], null);
  });
  it("shows folders and files apart in the grid, and an empty folder", () => {
    const out = html(h(FileBrowser, { items: ITEMS, layout: "grid" }));
    expect(out).toContain('aria-label="Folders"');
    expect(out).toContain('aria-label="Files"');
    expect(out).toContain("fg-fbr-paper");
    expect(html(h(FileBrowser, { items: [] }))).toContain("This folder is empty");
  });
});

describe("SelectionBar", () => {
  it("counts, clears, runs an action and keeps the rest behind ⋯", async () => {
    const run = vi.fn<(...args: unknown[]) => void>();
    const onClear = vi.fn<(...args: unknown[]) => void>();
    expect(html(h(SelectionBar, { count: 0, onClear, actions: [] }))).toBe("");
    const el = await mount(
      h(SelectionBar, {
        count: 3,
        onClear,
        inline: 2,
        actions: [
          { id: "share", label: "Share", run },
          { id: "download", label: "Download" },
          { id: "trash", label: "Move to trash", danger: true },
        ],
      }),
    );
    expect(el.textContent).toContain("3 selected");
    await click([...el.querySelectorAll("button")].find((b) => b.textContent === "Share")!);
    expect(run).toHaveBeenCalled();
    expect(el.querySelector('[aria-label="More actions"]')).not.toBeNull();
    expect(el.textContent).not.toContain("Move to trash");
    await key(el.querySelector('[role="toolbar"]')!, "Escape");
    expect(onClear).toHaveBeenCalled();
  });
});

describe("DropZone and UploadQueue", () => {
  it("accepts files by extension and family", () => {
    expect(acceptsFile({ name: "a.PDF", type: "" }, ".pdf")).toBe(true);
    expect(acceptsFile({ name: "a.png", type: "image/png" }, ".pdf, image/*")).toBe(true);
    expect(acceptsFile({ name: "a.zip", type: "application/zip" }, ".pdf,image/*")).toBe(false);
    expect(acceptsFile({ name: "a.zip", type: "" })).toBe(true);
  });
  it("passes the dropped files that match, and the others apart", async () => {
    const onFiles = vi.fn<(...args: unknown[]) => void>();
    const onReject = vi.fn<(...args: unknown[]) => void>();
    const el = await mount(h(DropZone, { onFiles, onReject, accept: ".pdf" }));
    const zone = el.querySelector(".fg-dropzone")!;
    const ok = new File(["x"], "a.pdf");
    const bad = new File(["x"], "b.exe");
    await drag(zone, "dragenter", { types: ["Files"] });
    expect(zone.className).toContain("fg-dropzone-active");
    await drag(zone, "drop", { types: ["Files"], files: [ok, bad] });
    expect(onFiles).toHaveBeenCalledWith([ok]);
    expect(onReject).toHaveBeenCalledWith([bad]);
    expect(zone.className).not.toContain("fg-dropzone-active");
  });
  it("follows each file, with cancel and retry", async () => {
    const onCancel = vi.fn<(...args: unknown[]) => void>();
    const onRetry = vi.fn<(...args: unknown[]) => void>();
    const items = [
      { id: "1", name: "a.pdf", size: 1000, progress: 1, status: "done" as const },
      { id: "2", name: "b.png", size: 2000, progress: 0.4, status: "uploading" as const },
      {
        id: "3",
        name: "c.zip",
        size: 3000,
        progress: 0,
        status: "failed" as const,
        error: "Too large",
      },
    ];
    expect(uploadSummary(items)).toBe("Uploading 3 of 3");
    expect(uploadSummary([items[0]!, items[2]!])).toBe("1 failed, 1 uploaded");
    const el = await mount(h(UploadQueue, { items, onCancel, onRetry }));
    expect(el.querySelector('[role="progressbar"]')!.getAttribute("aria-valuenow")).toBe("40");
    expect(el.textContent).toContain("Too large");
    await click(el.querySelector('[aria-label="Cancel b.png"]')!);
    expect(onCancel).toHaveBeenCalledWith("2");
    await click(el.querySelector('[aria-label="Retry c.zip"]')!);
    expect(onRetry).toHaveBeenCalledWith("3");
    await click(el.querySelector('[aria-label="Hide uploads"]')!);
    expect(el.querySelector(".fg-upq-list")).toBeNull();
  });
});

describe("drive block parts", () => {
  const raw = html;
  // The dialogs of the parts form sit in a portal: unmount them between cases.
  let unmount: (() => Promise<void>) | undefined;
  afterEach(async () => {
    await unmount?.();
    unmount = undefined;
  });
  const mountP = async (element: Parameters<ReturnType<typeof createRoot>["render"]>[0]) => {
    const target = document.createElement("div");
    document.body.append(target);
    const root = createRoot(target);
    unmount = async () => {
      await act(async () => root.unmount());
      target.remove();
    };
    await act(async () => root.render(element));
    return target;
  };

  it("lays out a FileBrowser from its parts and forwards className and rest", async () => {
    const el = await mountP(
      h(
        FileBrowser,
        { items: ITEMS, className: "mine", onSelectedChange: () => {} },
        h(FileBrowserHeader, { className: "head" }),
        ...ITEMS.slice(0, 2).map((item) =>
          h(FileBrowserRow, { key: item.id, item, className: "r" }),
        ),
      ),
    );
    expect(el.querySelector("[data-slot=file-browser]")?.className).toContain("mine");
    expect(el.querySelector("[data-slot=file-browser-header]")?.className).toContain("head");
    const rows = el.querySelectorAll("[data-slot=file-browser-row]");
    expect(rows).toHaveLength(2);
    expect(rows[0]!.className).toContain("fg-fbr-item r");
    expect(rows[0]!.getAttribute("data-fb-item")).toBe(ITEMS[0]!.id);
  });
  it("draws the tiles of a grid on their own", async () => {
    const el = await mountP(h(FileBrowser, { items: ITEMS, layout: "grid" }, h(FileBrowserTiles)));
    expect(el.querySelector("[data-slot=file-browser-tiles]")).toBeTruthy();
    expect(el.querySelector("[data-slot=file-browser-cards]")).toBeNull();
  });
  it("places the parts of an UploadQueue", () => {
    const item = {
      id: "u",
      name: "plan.pdf",
      size: 1000,
      progress: 0.5,
      status: "uploading" as const,
    };
    const queue = raw(
      h(
        UploadQueue,
        { items: [item] },
        h(UploadQueueHeader),
        h(UploadQueueList, null, h(UploadQueueRow, { item, className: "r" })),
      ),
    );
    expect(queue).toContain('data-slot="upload-queue-row"');
    expect(queue).toContain("fg-upq-row fg-upq-uploading r");
    expect(queue).not.toContain("fg-upq-foot");
  });
});
