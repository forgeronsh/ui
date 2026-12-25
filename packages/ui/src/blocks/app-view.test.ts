// @vitest-environment jsdom
import { act, createElement as h, type ReactNode } from "react";
import { createRoot, type Root } from "react-dom/client";
import { afterEach, describe, expect, it, vi } from "vitest";
import { FilterLine, ListRow, RowPick, SidePanel, toggleFilter } from "./app-view";
import { Board } from "./board";

(globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true;

let root: Root | undefined;
afterEach(async () => {
  await act(async () => root?.unmount());
  document.body.replaceChildren();
  root = undefined;
});

const draw = async (element: ReactNode) => {
  const host = document.createElement("div");
  document.body.append(host);
  const r = createRoot(host);
  root = r;
  await act(async () => r.render(element));
  return host;
};

describe("filters", () => {
  it("adds and takes out a value, and forgets a field without one", () => {
    const one = toggleFilter({}, "status", "todo");
    expect(one).toEqual({ status: ["todo"] });
    expect(toggleFilter(one, "status", "done")).toEqual({ status: ["todo", "done"] });
    expect(toggleFilter(one, "status", "todo")).toEqual({});
  });

  it("draws no line without a filter", async () => {
    const host = await draw(h(FilterLine, { fields: [], value: {}, onChange: () => {} }));
    expect(host.innerHTML).toBe("");
  });
});

describe("a row", () => {
  it("opens once from its title, and never from a picker", async () => {
    const onOpen = vi.fn<() => void>();
    const host = await draw(
      h(ListRow, {
        title: "Order boxes",
        onOpen,
        start: h(RowPick, null, h("button", { id: "pick" }, "Status")),
      }),
    );
    await act(async () => host.querySelector<HTMLElement>("#pick")?.click());
    expect(onOpen).not.toHaveBeenCalled();
    await act(async () => host.querySelector<HTMLElement>(".fg-ap-t")?.click());
    expect(onOpen).toHaveBeenCalledTimes(1);
  });
});

describe("the side panel", () => {
  it("closes with Escape, but not from a field", async () => {
    const onClose = vi.fn<() => void>();
    const host = await draw(h(SidePanel, { label: "Issue", onClose, children: h("input") }));
    const press = (target: Element) =>
      act(async () => {
        target.dispatchEvent(new KeyboardEvent("keydown", { key: "Escape", bubbles: true }));
      });
    await press(host.querySelector("input") ?? host);
    expect(onClose).not.toHaveBeenCalled();
    await press(document.body);
    expect(onClose).toHaveBeenCalledTimes(1);
  });
});

describe("the board", () => {
  const pointer = (type: string, x: number, y: number) =>
    Object.assign(new MouseEvent(type, { bubbles: true, clientX: x, clientY: y, button: 0 }), {
      pointerType: "mouse",
    });

  it("opens a card on a click and moves it on a drag", async () => {
    const onOpen = vi.fn<(id: string) => void>();
    const onMove = vi.fn<(id: string, column: string, index: number) => void>();
    const host = await draw(
      h(Board<string>, {
        columns: [
          { id: "todo", label: "Todo", items: ["a"] },
          { id: "done", label: "Done", items: [] },
        ],
        idOf: (item: string) => item,
        card: (item: string) => item,
        onOpen,
        onMove,
      }),
    );
    const done = host.querySelector('[data-col="done"]') as Element;
    document.elementsFromPoint = () => [done];
    const card = () => host.querySelector('[data-card="a"]') as Element;

    await act(async () => card().dispatchEvent(pointer("pointerdown", 10, 10)));
    await act(async () => window.dispatchEvent(pointer("pointerup", 10, 10)));
    expect(onOpen).toHaveBeenCalledWith("a");
    expect(onMove).not.toHaveBeenCalled();

    await act(async () => card().dispatchEvent(pointer("pointerdown", 10, 10)));
    await act(async () => window.dispatchEvent(pointer("pointermove", 60, 10)));
    expect(done.querySelector(".fg-kb-drop")).not.toBeNull();
    await act(async () => window.dispatchEvent(pointer("pointerup", 60, 10)));
    expect(onMove).toHaveBeenCalledWith("a", "done", 0);
    expect(onOpen).toHaveBeenCalledTimes(1);
  });
});
