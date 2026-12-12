/* Blocks of the "editor chrome and guidance" group: the pieces around a canvas or document editor, and onboarding. */
import type { Atom, PropRow } from "../types";

const className: PropRow = { name: "className", type: "string", description: "Extra classes." };
const mac: PropRow = {
  name: "mac",
  type: "boolean",
  description: "Reads ⌘ (true) or Ctrl (false) in the hints. Default: from the platform.",
};

/** Gallery pages of the "editor" blocks, in order. */
export const entries: ReadonlyArray<Atom> = [
  {
    slug: "canvas-toolbar",
    name: "Canvas toolbar",
    summary:
      "The tool dock of an editor: grouped tools, an active one, variants in a menu, undo and redo. Horizontal or vertical.",
    imports: [
      "CanvasToolbar",
      "formatShortcut",
      "CanvasToolbarTools",
      "CanvasToolbarTool",
      "CanvasToolbarSeparator",
      "CanvasToolbarUndo",
      "CanvasToolbarRedo",
    ],
    props: [
      {
        name: "children",
        type: "ReactNode",
        description:
          "The parts: CanvasToolbarTools (every tool), CanvasToolbarTool (one, by `tool`), CanvasToolbarSeparator, CanvasToolbarUndo, CanvasToolbarRedo, in any order. Other children go at the end of the usual dock.",
      },
      { name: "label", type: "string", description: "Names the dock: “Drawing tools”." },
      {
        name: "tools",
        type: "{ id, label, icon, shortcut?, group?, variants?, disabled? }[]",
        description:
          "Tools with the same group sit together, a line between groups. variants: { id, label, icon?, shortcut? }[] in a menu beside the tool; the one chosen gives its icon to it.",
      },
      {
        name: "value / defaultValue / onChange",
        type: "string; string; (id) => void",
        description: "The active tool. Controlled or not.",
      },
      {
        name: "variants / defaultVariants / onVariantChange",
        type: "Record<toolId, variantId>; (toolId, variantId) => void",
        description: "The variant chosen for each tool.",
      },
      {
        name: "orientation",
        type: '"horizontal" | "vertical"',
        default: '"horizontal"',
        description:
          "Arrows move between tools (one tab stop); vertical puts tooltips and menus to the side.",
      },
      {
        name: "onUndo / onRedo / canUndo / canRedo",
        type: "() => void; boolean",
        description: "Undo and redo buttons at the end. ⌘Z and ⇧⌘Z are bound with them.",
      },
      {
        name: "shortcuts",
        type: "boolean",
        default: "true",
        description:
          "Binds each tool's key on the page (not while typing). Hints show in the tooltip.",
      },
      mac,
      {
        name: "floating",
        type: "boolean",
        description: "The shadow of a panel lifted off the canvas.",
      },
      { name: "children", type: "ReactNode", description: "More controls at the end of the dock." },
      className,
    ],
  },
  {
    slug: "stroke-picker",
    name: "Stroke picker",
    summary: "Colour, width, dash, ends and opacity of a line, with a live preview.",
    imports: [
      "StrokePicker",
      "editorDashArray",
      "editorOpacityText",
      "StrokePickerPreview",
      "StrokePickerColor",
      "StrokePickerWidth",
      "StrokePickerDash",
      "StrokePickerCap",
      "StrokePickerOpacity",
      "StyleRow",
    ],
    props: [
      {
        name: "children",
        type: "ReactNode",
        description:
          "The parts, in any order: StrokePickerPreview, Color, Width, Dash, Cap, Opacity. StyleRow lays out a row of your own. Without them: the preview then `fields`.",
      },
      { name: "label", type: "string", description: "Names the panel: “Stroke”." },
      {
        name: "value / defaultValue / onChange",
        type: "{ color: string | null, width, dash, cap, opacity }",
        description:
          "dash: solid, dashed, dotted. cap: butt, round, square. opacity 0 to 1. A null colour is no line.",
      },
      {
        name: "fields",
        type: "(“color” | “width” | “dash” | “cap” | “opacity”)[]",
        description: "Which settings, in order. Default all five.",
      },
      {
        name: "maxWidth / preview",
        type: "number; boolean",
        default: "32 / true",
        description: "The widest line; the preview strip.",
      },
      { name: "disabled", type: "boolean", description: "Greys out the whole panel." },
      className,
    ],
  },
  {
    slug: "fill-picker",
    name: "Fill picker",
    summary: "None, a solid colour or a dither pattern, with opacity.",
    imports: [
      "FillPicker",
      "PatternSwatch",
      "EDITOR_FILL_PATTERNS",
      "editorPatternCells",
      "FillPickerType",
      "FillPickerColor",
      "FillPickerPatterns",
      "FillPickerOpacity",
    ],
    props: [
      {
        name: "children",
        type: "ReactNode",
        description:
          "The parts: FillPickerType, FillPickerColor, FillPickerPatterns, FillPickerOpacity; each shows only when the fill has it. Without them: all of it.",
      },
      { name: "label", type: "string", description: "Names the panel: “Fill”." },
      {
        name: "value / defaultValue / onChange",
        type: "{ type: “none” } | { type: “solid”, color, opacity? } | { type: “pattern”, pattern, color, opacity? }",
        description: "A fill. Switching kind keeps the last colour.",
      },
      {
        name: "patterns",
        type: "string[]",
        description:
          "Pattern ids offered (dots-25, dots-50, dots-75, lines-h, lines-v, hatch, hatch-back, cross). Empty hides the Pattern tab.",
      },
      { name: "opacity", type: "boolean", default: "true", description: "The opacity slider." },
      { name: "disabled", type: "boolean", description: "Greys out the whole panel." },
      className,
    ],
  },
  {
    slug: "shortcuts-sheet",
    name: "Shortcuts sheet",
    summary:
      "A dialog listing the app's shortcuts by section, searchable, built from the same actions as useActions.",
    imports: [
      "ShortcutsSheet",
      "editorShortcutEntries",
      "editorGroupShortcuts",
      "useActions",
      "formatShortcut",
      "ShortcutsSheetContent",
      "ShortcutsSheetSearch",
      "ShortcutsSheetSections",
      "ShortcutsSheetSection",
      "ShortcutsSheetRow",
      "ShortcutsSheetFooter",
    ],
    props: [
      {
        name: "children",
        type: "ReactNode",
        description:
          "The parts, on the Dialog parts: ShortcutsSheetContent (`title`) holding ShortcutsSheetSearch, ShortcutsSheetSections, ShortcutsSheetFooter. Without them: all of it.",
      },
      {
        name: "actions",
        type: "Action[]",
        description: "As given to useActions: those with a shortcut are listed under their group.",
      },
      {
        name: "entries",
        type: "{ id, label, shortcut? | keys?, group?, keywords? }[]",
        description: "More: keys that are not a combination (keys: [“Space”, “drag”]).",
      },
      {
        name: "open / defaultOpen / onOpenChange",
        type: "boolean",
        description: "Controlled or not.",
      },
      {
        name: "hotkey",
        type: "string | false",
        default: '"shift+?"',
        description: "Opens the sheet from anywhere (not while typing).",
      },
      mac,
      {
        name: "title / fallbackGroup / sectionOrder / footer",
        type: "ReactNode; string; string[]; ReactNode",
        description: "Wording, the order of sections, a note under the list.",
      },
    ],
  },
];
