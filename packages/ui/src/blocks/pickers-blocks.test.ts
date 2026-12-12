// @vitest-environment jsdom
// The blocks that pick from a filtered list: all of them are built on the Combobox parts.
import { act, createElement as h } from "react";
import { createRoot } from "react-dom/client";
import { afterEach, describe, expect, it, vi } from "vitest";
import { RecipientInput } from "../index";

(globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true;

let host: HTMLElement | undefined;
let reactRoot: ReturnType<typeof createRoot> | undefined;
afterEach(async () => {
  await act(async () => reactRoot?.unmount());
  reactRoot = undefined;
  host?.remove();
  host = undefined;
  document.body.innerHTML = "";
});
const mount = async (element: Parameters<ReturnType<typeof createRoot>["render"]>[0]) => {
  host = document.createElement("div");
  document.body.append(host);
  reactRoot = createRoot(host);
  await act(async () => reactRoot!.render(element));
  return host;
};
const click = (el: Element | null | undefined) => act(async () => (el as HTMLElement).click());
const key = (el: Element, k: string) =>
  act(async () => {
    el.dispatchEvent(new KeyboardEvent("keydown", { key: k, bubbles: true }));
  });
/** Typed text: the combobox opens its list on an input event that names its `inputType`. */
const typeIn = (el: HTMLInputElement, value: string) =>
  act(async () => {
    Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, "value")!.set!.call(el, value);
    el.dispatchEvent(new InputEvent("input", { bubbles: true, inputType: "insertText" }));
  });

describe("RecipientInput on the combobox", () => {
  const input = (el: HTMLElement) => el.querySelector<HTMLInputElement>("input")!;
  it("commits a typed address on Enter when nothing is suggested, removes with Backspace", async () => {
    const onChange = vi.fn<(value: string[]) => void>();
    const el = await mount(h(RecipientInput, { label: "To", onChange }));
    await typeIn(input(el), "me@x.io");
    await key(input(el), "Enter");
    expect(onChange).toHaveBeenLastCalledWith(["me@x.io"]);
    await key(input(el), "Backspace");
    expect(onChange).toHaveBeenLastCalledWith([]);
  });
  it("removes a chip with its button", async () => {
    const onChange = vi.fn<(value: string[]) => void>();
    const el = await mount(
      h(RecipientInput, { label: "To", defaultValue: ["a@x.io", "b@x.io"], onChange }),
    );
    await click(el.querySelector('[aria-label="Remove a@x.io"]'));
    expect(onChange).toHaveBeenLastCalledWith(["b@x.io"]);
  });
});
