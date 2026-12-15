import type { CSSProperties, HTMLAttributes, ReactNode } from "react";
import { useControllableState } from "./hooks/use-controllable";
import { cx } from "./cx";

/* The small marks of Trame (packages/trame/src/kit.css): a count key, filter pills, a ring, a steps bar
   and shimmering text. Each keeps Trame's relief: a key on the surface, an ink key when it leads. */

export interface CountProps extends Omit<
  HTMLAttributes<HTMLSpanElement>,
  "className" | "children"
> {
  value: number;
  /** Above it, the count reads `max+`. */
  max?: number;
  /** `ink`: the ink key, for a count that asks for attention (unread, failing). */
  tone?: "default" | "ink";
  className?: string;
}

/** A number on a small key: the size of a list, unread items, the matches of a filter. */
export function Count({ value, max, tone = "default", className, ...rest }: CountProps) {
  const shown = max !== undefined && value > max ? `${max}+` : String(value);
  return (
    <span
      data-slot="count"
      {...rest}
      className={cx("fg-count", tone === "ink" && "fg-count-ink", className)}
    >
      {shown}
    </span>
  );
}

export interface PillOption<T extends string = string> {
  value: T;
  label: ReactNode;
  /** Drawn as a `Count` after the label. */
  count?: number;
  disabled?: boolean;
}

export interface PillsProps<T extends string = string> extends Omit<
  HTMLAttributes<HTMLDivElement>,
  "className" | "onChange" | "defaultValue"
> {
  options: ReadonlyArray<PillOption<T>>;
  value?: T;
  defaultValue?: T;
  onChange?: (value: T) => void;
  /** Names the group for assistive technology. */
  label: string;
  className?: string;
}

/** Trame's filter pills: one choice among a few views, the chosen one raised as a key. */
export function Pills<T extends string = string>({
  options,
  value,
  defaultValue,
  onChange,
  label,
  className,
  ...rest
}: PillsProps<T>) {
  const [current, setCurrent] = useControllableState<T | undefined>({
    value,
    defaultValue: defaultValue ?? options[0]?.value,
    onChange: onChange as ((next: T | undefined) => void) | undefined,
  });
  return (
    <div
      data-slot="pills"
      role="group"
      aria-label={label}
      {...rest}
      className={cx("fg-pills", className)}
    >
      {options.map((option) => {
        const on = option.value === current;
        return (
          <button
            key={option.value}
            type="button"
            className={cx("fg-pill", on && "fg-on")}
            aria-pressed={on}
            disabled={option.disabled}
            onClick={() => setCurrent(option.value)}
          >
            {option.label}
            {option.count !== undefined ? (
              <Count value={option.count} tone={on ? "ink" : "default"} />
            ) : null}
          </button>
        );
      })}
    </div>
  );
}

export interface ProgressRingProps extends Omit<
  HTMLAttributes<HTMLSpanElement>,
  "className" | "children" | "role"
> {
  /** Between 0 and `max`. */
  value: number;
  max?: number;
  /** Names the ring for assistive technology; without it the ring is decorative. */
  label?: string;
  tone?: "ink" | "success" | "warning" | "danger";
  size?: "sm" | "md" | "lg";
  className?: string;
}

/** Trame's ring: a small squared frame that fills clockwise, for progress inside a row or a badge. */
export function ProgressRing({
  value,
  max = 100,
  label,
  tone = "ink",
  size = "md",
  className,
  style,
  ...rest
}: ProgressRingProps) {
  const percent = progressPercent(value, max);
  const a11y =
    label !== undefined
      ? {
          role: "progressbar",
          "aria-label": label,
          "aria-valuemin": 0,
          "aria-valuemax": max,
          "aria-valuenow": value,
        }
      : { "aria-hidden": true };
  return (
    <span
      data-slot="progress-ring"
      {...a11y}
      {...rest}
      className={cx("fg-ring", `fg-ring-${tone}`, size !== "md" && `fg-ring-${size}`, className)}
      style={{ ...style, "--v": `${percent}%` } as CSSProperties}
    />
  );
}

/** `value` over `max` as a whole percentage, kept between 0 and 100. */
export function progressPercent(value: number, max: number): number {
  if (!(max > 0)) return 0;
  return Math.round(Math.min(Math.max(value / max, 0), 1) * 100);
}

export interface StepsBarProps extends Omit<
  HTMLAttributes<HTMLOListElement>,
  "className" | "children"
> {
  steps: ReadonlyArray<ReactNode>;
  /** The index of the current step, from 0. Steps before it are done; past the end, all are done. */
  current: number;
  className?: string;
}

/** Trame's steps bar: numbered keys joined by dotted rules, the current one in ink, done ones ticked. */
export function StepsBar({ steps, current, className, ...rest }: StepsBarProps) {
  return (
    <ol data-slot="steps-bar" {...rest} className={cx("fg-stepsbar", className)}>
      {steps.map((step, i) => {
        const state = stepState(i, current);
        return (
          <li
            key={i}
            className={
              cx(state === "current" && "fg-on", state === "done" && "fg-done") || undefined
            }
            aria-current={state === "current" ? "step" : undefined}
          >
            <span aria-hidden="true">{i + 1}</span>
            {step}
          </li>
        );
      })}
    </ol>
  );
}

export function stepState(index: number, current: number): "done" | "current" | "todo" {
  if (index < current) return "done";
  return index === current ? "current" : "todo";
}

export interface ShimmerProps extends Omit<HTMLAttributes<HTMLSpanElement>, "className"> {
  /** While false the text is plain: keep the element, stop the light. */
  active?: boolean;
  className?: string;
}

/** Text a light runs across while something is under way ("Thinking…", "Syncing…"). */
export function Shimmer({ active = true, className, ...rest }: ShimmerProps) {
  return (
    <span
      data-slot="shimmer"
      {...rest}
      className={cx(active && "fg-shim", className) || undefined}
    />
  );
}

export interface PixelBarProps extends Omit<HTMLAttributes<HTMLSpanElement>, "className" | "role"> {
  /** Steps done. */
  value: number;
  /** Steps in all: one cell each. */
  max: number;
  /** `ink` (default), or a state colour. */
  tone?: "ink" | "success" | "warning" | "danger";
  /** Names the bar for assistive technology. Without it the bar is decorative. */
  label?: string;
  className?: string;
}

/** Trame's pixel bar: one 6x10 cell per step, dithered when empty, ink on its edge when done. */
export function PixelBar({ value, max, tone = "ink", label, className, ...rest }: PixelBarProps) {
  const cells = Math.max(0, Math.round(max));
  const on = Math.min(Math.max(Math.round(value), 0), cells);
  return (
    <span
      data-slot="pixel-bar"
      {...(label
        ? {
            role: "progressbar",
            "aria-label": label,
            "aria-valuemin": 0,
            "aria-valuemax": cells,
            "aria-valuenow": on,
          }
        : { "aria-hidden": true })}
      {...rest}
      className={cx("fg-pxbar", tone !== "ink" && `fg-pxbar-${tone}`, className)}
    >
      {Array.from({ length: cells }, (_, i) => (
        <i key={i} className={i < on ? "fg-pxbar-on" : undefined} />
      ))}
    </span>
  );
}
