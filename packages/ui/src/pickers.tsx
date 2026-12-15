// Pickers for the properties of a record (an issue, a lead, a ticket): a chip that says the
// current value with its mark, a list with the same marks. Each is a preset: its options are
// exported (`statusOptions`, `priorityOptions`, `sizeOptions`, `quarterOptions`, `personOptions`)
// so a caller can compose `Select`'s parts, `SelectMenu` or `Combobox` with them (D-156).

import { Avatar } from "./avatar";
import {
  PriorityGlyph,
  QuarterGlyph,
  SizeGlyph,
  StatusGlyph,
  type PriorityLevel,
  type SizeLevel,
  type StatusKind,
} from "./glyphs";
import type { ComponentProps, ReactNode } from "react";
import { SelectMenu, type SelectMenuOption } from "./overlays";
import {
  Select,
  SelectContent,
  SelectFieldLabel,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./select";

interface PickerBase<T> extends Omit<
  ComponentProps<"div">,
  "onChange" | "defaultValue" | "children" | "className" | "value"
> {
  value?: T;
  defaultValue?: T;
  onChange?: (value: T) => void;
  /** `chip` (default) on a record; `field` in a form. */
  variant?: "chip" | "field";
  /** Shows the mark alone in the chip, for dense rows. */
  markOnly?: boolean;
  /** Opens and closes the list from outside, e.g. from a shortcut. */
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  /** Drawn in the trigger in place of the value: a row's own mark, when the row is the chip. */
  children?: ReactNode;
  className?: string;
}

const pass = <T,>(
  {
    value,
    defaultValue,
    onChange,
    variant,
    markOnly,
    open,
    onOpenChange,
    children,
    className,
    ...rest
  }: PickerBase<T>,
  parse: (v: string | null) => T,
  show: (v: T) => string,
) => ({
  ...rest,
  variant: variant ?? "chip",
  ...(markOnly ? { markOnly: true } : {}),
  ...(className ? { className: className } : {}),
  ...(value !== undefined ? { value: show(value) } : {}),
  ...(defaultValue !== undefined ? { defaultValue: show(defaultValue) } : {}),
  ...(open !== undefined ? { open: open } : {}),
  ...(onOpenChange ? { onOpenChange: onOpenChange } : {}),
  ...(children !== undefined ? { children: children } : {}),
  onChange: (v: string | null) => onChange?.(parse(v)),
});

/* ---------------------------------------------------------------- option picker */

/** One option of an `OptionPicker`: a typed value, its name, a mark and a hint. */
export interface OptionPickerOption<T extends string | number | null> {
  value: T;
  label: string;
  /** The mark drawn before the name, in the chip and in the list. */
  glyph?: ReactNode;
  /** A quiet note after the name in the list. */
  hint?: string;
}

export interface OptionPickerProps<T extends string | number | null> extends PickerBase<T> {
  /** What the picker is called, for assistive technology and the list. */
  label: string;
  options: ReadonlyArray<OptionPickerOption<T>>;
  /** Drawn in the chip while no option matches the value. */
  placeholder?: string;
  /** Shows 1, 2, 3... before the options: the digits choose them. */
  numbered?: boolean;
  /** What `onChange` reports when the list reports no option. Default: the first option. */
  fallback?: T;
}

/** The value of an option as the list holds it: a string, `_` for null. */
const optionKey = (value: string | number | null) => (value === null ? "_" : String(value));

/**
 * A value with a mark, chosen in a list of options: the base of `PriorityPicker`, `SizePicker` and
 * `QuarterPicker`, which are its presets. Values may be strings, numbers or `null`.
 */
export function OptionPicker<T extends string | number | null>({
  label,
  options,
  placeholder,
  numbered,
  fallback,
  ...props
}: OptionPickerProps<T>) {
  return (
    <SelectMenu
      label={label}
      {...(placeholder ? { placeholder } : {})}
      {...(numbered ? { numbered: true } : {})}
      options={options.map((o) => ({
        value: optionKey(o.value),
        label: o.label,
        ...(o.glyph !== undefined ? { glyph: o.glyph } : {}),
        ...(o.hint !== undefined ? { hint: o.hint } : {}),
      }))}
      data-slot="option-picker"
      {...pass(
        props,
        (v) =>
          options.find((o) => optionKey(o.value) === v)?.value ??
          (fallback !== undefined ? fallback : options[0]!.value),
        optionKey,
      )}
    />
  );
}

/* ---------------------------------------------------------------- status */

export const STATUS_NAMES: Record<StatusKind, string> = {
  backlog: "Backlog",
  todo: "Todo",
  progress: "In Progress",
  review: "In Review",
  done: "Done",
  canceled: "Canceled",
};

export interface StatusPickerProps extends PickerBase<StatusKind> {
  /** The states offered, in order; all six by default. */
  statuses?: ReadonlyArray<StatusKind>;
  /** Other names for the states, e.g. `{ review: "Waiting on client" }`. */
  names?: Partial<Record<StatusKind, string>>;
}

const ALL_STATUSES: ReadonlyArray<StatusKind> = [
  "backlog",
  "todo",
  "progress",
  "review",
  "done",
  "canceled",
];

/** The six states with their glyph, in order; `value` is the state. */
export const statusOptions: ReadonlyArray<SelectMenuOption> = ALL_STATUSES.map((s) => ({
  value: s,
  label: STATUS_NAMES[s],
  glyph: <StatusGlyph status={s} />,
}));

/** Backlog to Done: the glyph tells the state, the digits choose it. */
export function StatusPicker({ statuses = ALL_STATUSES, names, ...props }: StatusPickerProps) {
  return (
    <SelectMenu
      label="Status"
      numbered
      options={statuses.map((s) => ({
        ...statusOptions[ALL_STATUSES.indexOf(s)]!,
        ...(names?.[s] ? { label: names[s] } : {}),
      }))}
      data-slot="status-picker"
      {...pass(
        props,
        (v) => (v ?? "todo") as StatusKind,
        (v) => v,
      )}
    />
  );
}

/* ---------------------------------------------------------------- priority */

export const PRIORITY_NAMES: Record<PriorityLevel, string> = {
  0: "No priority",
  1: "Urgent",
  2: "High",
  3: "Medium",
  4: "Low",
};

export type PriorityPickerProps = PickerBase<PriorityLevel>;

const PRIORITY_OPTIONS: ReadonlyArray<OptionPickerOption<PriorityLevel>> = (
  [0, 1, 2, 3, 4] as const
).map((p) => ({ value: p, label: PRIORITY_NAMES[p], glyph: <PriorityGlyph level={p} /> }));

/** No priority to Low with their bars; `value` is the level as a string. */
export const priorityOptions: ReadonlyArray<SelectMenuOption> = PRIORITY_OPTIONS.map((o) => ({
  ...o,
  value: String(o.value),
}));

/** No priority, Urgent, High, Medium, Low: bars, and an ink square for urgent. A preset of `OptionPicker`. */
export function PriorityPicker(props: PriorityPickerProps) {
  return (
    <OptionPicker
      label="Priority"
      options={PRIORITY_OPTIONS}
      fallback={0}
      data-slot="priority-picker"
      {...props}
    />
  );
}

/* ---------------------------------------------------------------- size */

export const SIZE_NAMES: Record<SizeLevel, string> = {
  0: "No estimate",
  1: "XS",
  2: "S",
  3: "M",
  4: "L",
  5: "XL",
};

export interface SizePickerProps extends PickerBase<SizeLevel> {
  /** Points shown next to each size, e.g. `[0, 1, 2, 3, 5, 8]`; none by default. */
  points?: ReadonlyArray<number>;
}

const sizePickerOptions = (points?: ReadonlyArray<number>): OptionPickerOption<SizeLevel>[] =>
  ([0, 1, 2, 3, 4, 5] as const).map((l) => {
    const pts = points?.[l];
    return {
      value: l,
      label: SIZE_NAMES[l],
      glyph: <SizeGlyph level={l} />,
      ...(pts !== undefined && l > 0 ? { hint: `${pts} pt` } : {}),
    };
  });

/** XS to XL (and no estimate) with their triangle; `points` adds “n pt” hints. */
export const sizeOptions = (points?: ReadonlyArray<number>): SelectMenuOption[] =>
  sizePickerOptions(points).map((o) => ({ ...o, value: String(o.value) }));

/** The estimate of a piece of work, XS to XL: Linear's triangle, filled from its base. A preset of `OptionPicker`. */
export function SizePicker({ points, ...props }: SizePickerProps) {
  return (
    <OptionPicker
      label="Size"
      options={sizePickerOptions(points)}
      fallback={0}
      data-slot="size-picker"
      {...props}
    />
  );
}

/* ---------------------------------------------------------------- quarter */

const QUARTER_MONTHS = ["Jan – Mar", "Apr – Jun", "Jul – Sep", "Oct – Dec"];

export interface QuarterPickerProps extends PickerBase<string | null> {
  /** The years offered, e.g. `[2026, 2027]`; values read `2026-Q4`. */
  years: ReadonlyArray<number>;
  /** Offers "No quarter". */
  clearable?: boolean;
}

const quarterPickerOptions = (years: ReadonlyArray<number>): OptionPickerOption<string | null>[] =>
  years.flatMap((y) =>
    ([1, 2, 3, 4] as const).map((q) => ({
      value: `${y}-Q${q}`,
      label: `Q${q} ${y}`,
      glyph: <QuarterGlyph quarter={q} />,
      hint: QUARTER_MONTHS[q - 1]!,
    })),
  );

/** The four quarters of each year, `2026-Q4`, with the months as hint. */
export const quarterOptions = (years: ReadonlyArray<number>): SelectMenuOption[] =>
  quarterPickerOptions(years).map((o) => ({ ...o, value: optionKey(o.value) }));

/** A quarter of a year, `2026-Q4`: the four cells mark which one. A preset of `OptionPicker`. */
export function QuarterPicker({ years, clearable, ...props }: QuarterPickerProps) {
  const options = quarterPickerOptions(years);
  return (
    <OptionPicker
      label="Quarter"
      placeholder="Quarter"
      options={clearable ? [{ value: null, label: "No quarter" }, ...options] : options}
      fallback={null}
      data-slot="quarter-picker"
      {...props}
    />
  );
}

/* ---------------------------------------------------------------- person */

export interface Person {
  id: string;
  name: string;
  /** A team, a role: shown at the end of the row. */
  hint?: string;
  /** A picture, else the initials. */
  src?: string;
}

export interface PersonPickerProps extends PickerBase<string | null> {
  /** The question: "Assignee", "Author", "Owner". */
  label?: string;
  people: ReadonlyArray<Person>;
  /** The person viewing: marked "(you)" and listed first. */
  me?: string;
  /** The entry for nobody, e.g. "No assignee"; absent, someone must be chosen. */
  noneLabel?: string;
}

/** The people with their avatar, `me` first and marked “(you)”; `value` is the id. */
export const personOptions = (people: ReadonlyArray<Person>, me?: string): SelectMenuOption[] =>
  (me ? [...people.filter((p) => p.id === me), ...people.filter((p) => p.id !== me)] : people).map(
    (p) => ({
      value: p.id,
      label: p.id === me ? `${p.name} (you)` : p.name,
      glyph: <Avatar name={p.name} size={16} {...(p.src ? { src: p.src } : {})} />,
      ...(p.hint ? { hint: p.hint } : {}),
    }),
  );

/** Someone from the workspace: an assignee, an author, an owner. Typing a name jumps to it. */
export function PersonPicker({
  label = "Assignee",
  people,
  me,
  noneLabel,
  ...props
}: PersonPickerProps) {
  const options = personOptions(people, me);
  return (
    <SelectMenu
      label={label}
      placeholder={noneLabel ?? label}
      options={
        noneLabel
          ? [{ value: "_", label: noneLabel, glyph: <span className="fg-av-none" /> }, ...options]
          : options
      }
      data-slot="person-picker"
      {...pass(
        props,
        (v) => (v === "_" ? null : v),
        (v) => v ?? "_",
      )}
    />
  );
}

/* ---------------------------------------------------------------- labels */

export interface LabelOption {
  value: string;
  label: string;
  /** Any CSS colour: the square before the name. */
  color: string;
}

export interface LabelPickerProps extends Omit<
  ComponentProps<"button">,
  "onChange" | "defaultValue" | "children" | "className" | "value"
> {
  labels: ReadonlyArray<LabelOption>;
  value?: ReadonlyArray<string>;
  defaultValue?: ReadonlyArray<string>;
  onChange?: (value: string[]) => void;
  /** `chip` (default) on a record; `field` in a form, 32px with its caret. */
  variant?: "chip" | "field";
  /** Opens and closes the list from outside, e.g. from a shortcut. */
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  /** Drawn in the trigger in place of the chosen labels. */
  children?: ReactNode;
  className?: string;
}

/** Several labels at once: the list stays open while they are ticked. */
export function LabelPicker({
  labels,
  value,
  defaultValue,
  onChange,
  variant = "chip",
  open,
  onOpenChange,
  children,
  className,
  ...rest
}: LabelPickerProps) {
  const byValue = new Map(labels.map((l) => [l.value, l]));
  const swatch = (l: LabelOption) => (
    <span className="fg-swatch-mark" style={{ background: l.color }} />
  );
  return (
    <Select
      multiple
      items={labels.map((l) => ({ value: l.value, label: l.label }))}
      {...(value !== undefined ? { value: [...value] } : {})}
      {...(defaultValue !== undefined ? { defaultValue: [...defaultValue] } : {})}
      onValueChange={(next) => onChange?.(next as string[])}
      {...(open !== undefined ? { open } : {})}
      {...(onOpenChange ? { onOpenChange: (next: boolean) => onOpenChange(next) } : {})}
    >
      <SelectFieldLabel className="fg-sr">Labels</SelectFieldLabel>
      <SelectTrigger data-slot="label-picker" {...rest} variant={variant} className={className}>
        {children ?? (
          <SelectValue>
            {(chosen: string[]) =>
              chosen.length === 0 ? (
                <span className="fg-selm-empty">Labels</span>
              ) : (
                chosen.map((v) => {
                  const l = byValue.get(v);
                  return l ? (
                    <span key={v} className="fg-label-chip">
                      {swatch(l)}
                      {l.label}
                    </span>
                  ) : null;
                })
              )
            }
          </SelectValue>
        )}
      </SelectTrigger>
      <SelectContent>
        {labels.map((l) => (
          <SelectItem key={l.value} value={l.value} checkbox glyph={swatch(l)}>
            {l.label}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}
