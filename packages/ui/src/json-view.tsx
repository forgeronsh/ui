// The input or output of a step, after the run panels of the Flows prototype: JSON in mono, keys
// in ink, strings in green, numbers and booleans in amber, `null` dim. Selectable, scrolls past
// its height, copied whole with the button. With children, `JsonView` is the root of its parts
// (`JsonViewLabel`, `JsonViewContent`, `JsonViewCopy`, `JsonViewEmpty`); without, the props-driven
// view built from them (D-157).

import { Copy01Icon, Tick02Icon } from "@forgeron/icons";
import { createContext, useContext, useState, type ComponentProps, type ReactNode } from "react";
import { cx } from "./cx";
import { IconButton } from "./identity";

export interface JsonViewProps extends Omit<ComponentProps<"figure">, "className" | "children"> {
  /** Any value JSON can write; `undefined` shows `empty`. */
  value: unknown;
  /** Names the block for assistive technology, and is shown above it. */
  label?: string;
  /** Max height of the text in px before it scrolls; `none` for no limit. */
  maxHeight?: number | "none";
  /** The copy button at the top right. */
  copyable?: boolean;
  empty?: ReactNode;
  /** The parts of a composed view. Without them, the view draws all of its parts. */
  children?: ReactNode;
  className?: string;
}

const WORDS = /(-?\b\d+(?:\.\d+)?(?:[eE][+-]?\d+)?\b)|\b(true|false)\b|\b(null)\b/y;

/** The end of the string that opens at `from`, or -1 when it never closes. */
function stringEnd(text: string, from: number): number {
  for (let i = from + 1; i < text.length; i++) {
    const c = text[i];
    if (c === "\\") i++;
    else if (c === '"') return i + 1;
  }
  return -1;
}

/** The spans of one JSON text: `k` key, `s` string, `n` number, `b` boolean, `z` null. */
export function highlightJson(text: string): ReactNode[] {
  const out: ReactNode[] = [];
  let at = 0;
  // Once a string fails to close, every later quote is escaped inside it: none can close either.
  let open = true;
  const push = (from: number, to: number, kind: string, shown = to) => {
    if (from > at) out.push(text.slice(at, from));
    out.push(
      <span key={from} className={`fg-json-${kind}`}>
        {text.slice(from, shown)}
      </span>,
    );
    if (shown < to) out.push(text.slice(shown, to));
    at = to;
  };
  let i = 0;
  while (i < text.length) {
    if (text[i] === '"' && open) {
      const end = stringEnd(text, i);
      if (end < 0) open = false;
      else {
        let j = end;
        while (j < text.length && /\s/.test(text[j]!)) j++;
        if (text[j] === ":") push(i, j + 1, "k", end);
        else push(i, end, "s");
        i = at;
        continue;
      }
    } else {
      WORDS.lastIndex = i;
      const m = WORDS.exec(text);
      if (m) {
        push(i, i + m[0].length, m[1] ? "n" : m[2] ? "b" : "z");
        i = at;
        continue;
      }
    }
    i++;
  }
  if (at < text.length) out.push(text.slice(at));
  return out;
}

interface JsonState {
  text: string | undefined;
  label: string | undefined;
  copied: boolean;
  copy: () => void;
  blur: () => void;
}

const JsonContext = createContext<JsonState | null>(null);

function useJson(): JsonState {
  const state = useContext(JsonContext);
  if (!state) throw new Error("JsonView parts go inside <JsonView>.");
  return state;
}

/**
 * JSON, coloured by kind, in a block that scrolls. With children: the root of the parts; without:
 * the label, the text and the copy button.
 */
export function JsonView({
  value,
  label,
  maxHeight = 320,
  copyable = true,
  empty = "No data",
  children,
  className,
  ...rest
}: JsonViewProps) {
  const [copied, setCopied] = useState(false);
  const text = value === undefined ? undefined : JSON.stringify(value, null, 2);
  const state: JsonState = {
    text,
    label,
    copied,
    copy: () => {
      if (text === undefined) return;
      void navigator.clipboard?.writeText(text).then(() => setCopied(true));
    },
    blur: () => setCopied(false),
  };
  return (
    <JsonContext.Provider value={state}>
      <figure data-slot="json-view" {...rest} className={cx("fg-json", className)}>
        {children ?? (
          <>
            <JsonViewLabel />
            <JsonViewContent maxHeight={maxHeight} empty={empty}>
              {copyable ? <JsonViewCopy /> : null}
            </JsonViewContent>
          </>
        )}
      </figure>
    </JsonContext.Provider>
  );
}

/** The caption above the text: the `label` of the view. Nothing without one. */
export function JsonViewLabel({ className, children, ...rest }: ComponentProps<"figcaption">) {
  const { label } = useJson();
  const words = children ?? label;
  return words ? (
    <figcaption data-slot="json-view-label" {...rest} className={cx("fg-json-label", className)}>
      {words}
    </figcaption>
  ) : null;
}

export interface JsonViewContentProps extends Omit<
  ComponentProps<"div">,
  "className" | "children"
> {
  maxHeight?: number | "none";
  /** Shown when the value is `undefined`. */
  empty?: ReactNode;
  className?: string;
  /** Rendered next to the text, in its box: the copy button. */
  children?: ReactNode;
}

/** The coloured text, in a box that scrolls and can be reached from the keyboard. */
export function JsonViewContent({
  maxHeight = 320,
  empty = "No data",
  className,
  children,
  ...rest
}: JsonViewContentProps) {
  const { text, label } = useJson();
  if (text === undefined) {
    return (
      <div data-slot="json-view-content" {...rest} className={cx("fg-json-empty", className)}>
        {empty}
      </div>
    );
  }
  return (
    <div data-slot="json-view-content" {...rest} className={cx("fg-json-box", className)}>
      <pre
        className="fg-json-pre"
        style={maxHeight === "none" ? undefined : { maxHeight }}
        // A block that scrolls must be reachable from the keyboard.
        // oxlint-disable-next-line jsx-a11y/no-noninteractive-tabindex
        tabIndex={0}
        aria-label={label ?? "JSON"}
      >
        {highlightJson(text)}
      </pre>
      {children}
    </div>
  );
}

/** The button at the top right that copies the whole text. */
export function JsonViewCopy({
  className,
  ...rest
}: Omit<ComponentProps<"button">, "children" | "onClick">) {
  const { copied, copy, blur } = useJson();
  return (
    <IconButton
      data-slot="json-view-copy"
      {...rest}
      className={cx("fg-json-copy", className)}
      icon={copied ? Tick02Icon : Copy01Icon}
      label={copied ? "Copied" : "Copy JSON"}
      size="sm"
      variant="boxed"
      onClick={copy}
      onBlur={blur}
    />
  );
}
