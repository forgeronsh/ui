// The entries of the gallery: what each one is, what to import and its props. The page of an entry
// shows them with its examples (`src/examples/<slug>/`); catalog.ts places the entries in the specs.

import { blocks as blockSpecs, primitives as primitiveSpecs, type Spec } from "./catalog";
import type { Atom } from "./types";

const entries: ReadonlyArray<Atom> = [
  {
    slug: "button",
    name: "Button",
    summary: "An action, or a link that looks like one. One primary per view.",
    imports: ["Button", "IconButton"],
    props: [
      {
        name: "variant",
        type: '"primary" | "secondary" | "ink" | "ghost" | "danger"',
        default: '"secondary"',
        description:
          "Every variant is a key with relief: primary and ink are the ink key, secondary the surface key, ghost takes a fill on hover, danger is destructive.",
      },
      {
        name: "size",
        type: '"sm" | "md" | "lg"',
        default: '"md"',
        description: "24 px in a bar, 32 or 38 px.",
      },
      {
        name: "marker",
        type: "boolean",
        description: "The square marker before the label.",
      },
      {
        name: "kbd",
        type: "string",
        description: "A shortcut on the right, e.g. ⌘K.",
      },
      {
        name: "href",
        type: "string",
        description: "Renders an anchor styled as a button.",
      },
      {
        name: "className",
        type: "string",
        description: "Extra classes.",
      },
    ],
  },
  {
    slug: "icon-button",
    name: "Icon button",
    summary: "A square button that holds one pixel icon: every toolbar.",
    imports: ["IconButton"],
    props: [
      {
        name: "icon",
        type: "IconDefinition",
        description: "The pixel icon.",
      },
      {
        name: "label",
        type: "string",
        description: "Its name: an icon alone has none.",
      },
      {
        name: "variant",
        type: '"ghost" | "boxed"',
        default: '"ghost"',
        description: "Framed on hover, or always.",
      },
      {
        name: "size",
        type: '"sm" | "md"',
        default: '"md"',
        description: "24 or 28 px.",
      },
      {
        name: "href",
        type: "string",
        description: "Renders an anchor.",
      },
      {
        name: "className",
        type: "string",
        description: "Extra classes.",
      },
    ],
  },
  {
    slug: "input",
    name: "Input",
    summary: "One line of text, or several with Textarea. 30 px, a sunken field.",
    imports: ["Input", "Textarea"],
    props: [
      {
        name: "mono",
        type: "boolean",
        description: "For what gets copied: domains, ids.",
      },
      {
        name: "...rest",
        type: "InputHTMLAttributes",
        description: "Every attribute of the native element.",
      },
      {
        name: "className",
        type: "string",
        description: "Extra classes.",
      },
    ],
  },
  {
    slug: "field",
    name: "Field",
    summary: "A label, a control, a hint and an error, tied together.",
    imports: ["Field", "Input"],
    props: [
      {
        name: "label",
        type: "ReactNode",
        description: "Above the control.",
      },
      {
        name: "hint",
        type: "ReactNode",
        description: "Help under the control.",
      },
      {
        name: "error",
        type: "ReactNode",
        description: "What happened, then what to do.",
      },
      {
        name: "children",
        type: "(control) => ReactNode",
        description: "Spread `control` on the input: id, aria-describedby, aria-invalid.",
      },
      {
        name: "className",
        type: "string",
        description: "Extra classes.",
      },
    ],
  },
  {
    slug: "input-group",
    name: "Input group",
    summary: "One frame around an input and what sits beside it: an icon, a unit, a button.",
    imports: [
      "InputGroup",
      "InputGroupAddon",
      "InputGroupInput",
      "InputGroupTextarea",
      "InputGroupButton",
      "InputGroupText",
      "SearchBox",
    ],
    props: [
      {
        name: "InputGroup",
        type: "div",
        description:
          "The frame: it draws the border and the focus ring; the control inside is bare.",
      },
      {
        name: "InputGroupAddon",
        type: '"inline-start" | "inline-end" | "block-start" | "block-end"',
        default: '"inline-start"',
        description: "align: before or after the control, or on a line above or below it.",
      },
      {
        name: "InputGroupInput / InputGroupTextarea",
        type: "input / textarea",
        description: "The control. SearchBox is a preset over these parts.",
      },
      {
        name: "InputGroupButton",
        type: '"xs" | "sm" | "icon-xs" | "icon-sm"',
        default: '"xs"',
        description: "A small Button for an addon (size, variant: ghost by default).",
      },
      {
        name: "className",
        type: "string",
        description: "Merged with the component's classes.",
      },
    ],
  },
  {
    slug: "search-box",
    name: "Search box",
    summary: "The magnifier, the query and the shortcut that reaches it.",
    imports: ["SearchBox"],
    props: [
      {
        name: "shortcut",
        type: "string | string[]",
        description: "Keys shown at the end.",
      },
      {
        name: "...rest",
        type: "InputHTMLAttributes",
        description: "placeholder, value, onChange…",
      },
      {
        name: "className",
        type: "string",
        description: "Extra classes.",
      },
    ],
  },
  {
    slug: "select",
    name: "Select",
    summary:
      "One choice in a list that opens below: icons, hints, typeahead. Composed from parts, with a props shorthand (`SelectMenu`) and the option presets of the pickers.",
    imports: [
      "Select",
      "SelectTrigger",
      "SelectValue",
      "SelectContent",
      "SelectItem",
      "SelectGroup",
      "SelectLabel",
      "SelectSeparator",
      "SelectMenu",
      "statusOptions",
      "priorityOptions",
      "sizeOptions",
      "quarterOptions",
      "personOptions",
    ],
    props: [
      {
        name: "Select parts",
        type: "Select, SelectTrigger, SelectValue, SelectContent, SelectItem, SelectGroup, SelectLabel, SelectSeparator",
        description:
          "shadcn's composition, on Base UI: Select without options takes value / defaultValue / onValueChange / items, the parts draw ours (D-156).",
      },
      {
        name: "label",
        type: "string",
        description: "Names the control.",
      },
      {
        name: "showLabel",
        type: "boolean",
        description: "Writes the label above.",
      },
      {
        name: "options",
        type: "{ value, label, icon?, hint?, disabled? }[]",
        description: "The choices.",
      },
      {
        name: "value / defaultValue",
        type: "string | null",
        description: "Controlled or not.",
      },
      {
        name: "onChange",
        type: "(value: string | null) => void",
        description: "On a new choice.",
      },
      {
        name: "variant",
        type: '"field" | "chip"',
        default: '"field"',
        description: "A form control, or a property chip.",
      },
      {
        name: "size",
        type: '"sm" | "md"',
        default: '"md"',
        description: "The field at 32px, or 26px in a dense row or a popover.",
      },
      {
        name: "placeholder",
        type: "string",
        default: '"Choose…"',
        description: "While nothing is chosen.",
      },
      {
        name: "className",
        type: "string",
        description: "Extra classes.",
      },
      {
        name: "statusOptions",
        type: "SelectMenuOption[]",
        description: "The six states: value is the state, glyph its mark.",
      },
      {
        name: "priorityOptions",
        type: "SelectMenuOption[]",
        description: "No priority to Low; value is the level as a string.",
      },
      {
        name: "sizeOptions(points?)",
        type: "(points?: number[]) => SelectMenuOption[]",
        description: "No estimate, XS to XL; `points` adds “n pt” hints.",
      },
      {
        name: "quarterOptions(years)",
        type: "(years: number[]) => SelectMenuOption[]",
        description: "Q1 to Q4 of each year, values like 2026-Q4, months as hint.",
      },
      {
        name: "personOptions(people, me?)",
        type: "(people: Person[], me?: string) => SelectMenuOption[]",
        description: "Avatar glyph, hint, `me` first and marked “(you)”; value is the id.",
      },
      {
        name: "SelectItem glyph / hint / checkbox",
        type: "ReactNode / ReactNode / boolean",
        description: "A mark before the text, mono text at the end, a ticking box for multiple.",
      },
      {
        name: "SelectTrigger variant",
        type: '"field" | "chip"',
        default: '"field"',
        description: "chip: a property of a record, 26px, no caret.",
      },
    ],
  },
  {
    slug: "combobox",
    name: "Combobox",
    summary:
      "Pick one or several among many by typing. Options can come from a server, and the text can become one. Composed from parts, with a props shorthand.",
    imports: [
      "Combobox",
      "ComboboxChip",
      "ComboboxChips",
      "ComboboxChipsInput",
      "ComboboxContent",
      "ComboboxEmpty",
      "ComboboxInput",
      "ComboboxInputGroup",
      "ComboboxItem",
      "ComboboxList",
      "ComboboxValue",
      "type ComboboxOption",
    ],
    props: [
      {
        name: "label",
        type: "string",
        description: "Names the control for assistive technology.",
      },
      {
        name: "options",
        type: "ComboboxOption[]",
        description: "{ value, label, hint?, glyph?, disabled? }.",
      },
      {
        name: "multiple",
        type: "boolean",
        default: "false",
        description: "Several choices, shown as chips. Then value is string[].",
      },
      {
        name: "value / defaultValue",
        type: "string | null (string[] with multiple)",
        description: "Controlled or not.",
      },
      {
        name: "onChange",
        type: "(value) => void",
        description: "On every change.",
      },
      {
        name: "onInputChange",
        type: "(query: string) => void",
        description: "Hears every key: ask a server, pass the answer as options.",
      },
      {
        name: "filter",
        type: "boolean",
        default: "true",
        description: "false when options are already filtered by the caller.",
      },
      {
        name: "loading",
        type: "boolean",
        description: "Says so in the list.",
      },
      {
        name: "onCreate",
        type: "(label) => ComboboxOption | void",
        description: "Turns the text typed into a choice; adds a Create row.",
      },
      {
        name: "emptyText / createLabel",
        type: "string / (query) => string",
        description: "The words of the empty and create rows.",
      },
      {
        name: "clearable",
        type: "boolean",
        default: "true",
        description: "A button that removes the choice (single only).",
      },
      {
        name: "placeholder",
        type: "string",
        description: "In the text box.",
      },
      {
        name: "disabled",
        type: "boolean",
        description: "Not editable.",
      },
      {
        name: "id / aria-describedby / aria-invalid",
        type: "string / string / boolean",
        description: "From `Field`'s function form: the label, hint and error stay tied.",
      },
      {
        name: "className",
        type: "string",
        description: "Extra classes.",
      },
    ],
  },
  {
    slug: "native-select",
    name: "Native select",
    summary: "The browser's own select: phone pickers for free, plain options only.",
    imports: ["Select"],
    props: [
      {
        name: "options",
        type: "{ value, label, disabled? }[]",
        description: "The choices.",
      },
      {
        name: "placeholder",
        type: "ReactNode",
        description: "Shown while nothing is chosen.",
      },
      {
        name: "...rest",
        type: "SelectHTMLAttributes",
        description: "value, onChange, disabled…",
      },
      {
        name: "className",
        type: "string",
        description: "Extra classes.",
      },
    ],
  },
  {
    slug: "checkbox",
    name: "Checkbox",
    summary: "A square box that fills with ink when checked.",
    imports: ["Checkbox"],
    props: [
      {
        name: "Checkbox (no label)",
        type: "checked / defaultChecked / onCheckedChange",
        description:
          "Without label: shadcn's checkbox on Base UI, next to a <Label htmlFor> (D-156).",
      },
      {
        name: "label",
        type: "ReactNode",
        description: "Always written next to the box.",
      },
      {
        name: "...rest",
        type: "InputHTMLAttributes",
        description: "checked, defaultChecked, onChange…",
      },
      {
        name: "className",
        type: "string",
        description: "Extra classes.",
      },
    ],
  },
  {
    slug: "radio",
    name: "Radio group",
    summary:
      "One choice among a few, all visible. The chosen box holds a square. Composed from parts, with a props shorthand.",
    imports: ["RadioGroup", "RadioGroupItem"],
    props: [
      {
        name: "RadioGroup + RadioGroupItem",
        type: "value / defaultValue / onValueChange; item: value",
        description: "Without options: shadcn's composed radio group (D-156).",
      },
      {
        name: "label",
        type: "ReactNode",
        description: "The question, said once (legend).",
      },
      {
        name: "options",
        type: "{ value, label, hint?, disabled? }[]",
        description: "The choices.",
      },
      {
        name: "value / defaultValue",
        type: "string",
        description: "Controlled or not.",
      },
      {
        name: "onChange",
        type: "(value: string) => void",
        description: "On a new choice.",
      },
      {
        name: "direction",
        type: '"column" | "row"',
        default: '"column"',
        description: "Stacked or side by side.",
      },
      {
        name: "name",
        type: "string",
        description: "Made up when absent.",
      },
      {
        name: "className",
        type: "string",
        description: "Extra classes.",
      },
    ],
  },
  {
    slug: "switch",
    name: "Switch",
    summary: "An on/off setting that applies at once.",
    imports: ["Switch"],
    props: [
      {
        name: "Switch (no label)",
        type: 'checked / defaultChecked / onCheckedChange / size: "default" | "sm"',
        description: "Without label: shadcn's switch on Base UI (D-156).",
      },
      {
        name: "label",
        type: "ReactNode",
        description: "Says what turns on.",
      },
      {
        name: "...rest",
        type: "InputHTMLAttributes",
        description: "checked, defaultChecked, onChange, disabled…",
      },
      {
        name: "className",
        type: "string",
        description: "Extra classes.",
      },
    ],
  },
  {
    slug: "tabs",
    name: "Tabs",
    summary:
      "Views of one page; arrows, Home and End move between them. Composed from parts, with a props shorthand.",
    imports: ["Tabs", "TabsList", "TabsTrigger", "TabsContent"],
    props: [
      {
        name: "Tabs parts",
        type: "Tabs (value / defaultValue / onValueChange), TabsList, TabsTrigger, TabsContent",
        description:
          "shadcn's composition: Tabs without tabs is the root, a value ties a trigger to its content (D-156).",
      },
      {
        name: "label",
        type: "string",
        description: "Names the tab list.",
      },
      {
        name: "tabs",
        type: "{ id, label }[]",
        description: "The tabs.",
      },
      {
        name: "value",
        type: "string",
        description: "The selected id.",
      },
      {
        name: "onChange",
        type: "(id: string) => void",
        description: "On a new tab.",
      },
      {
        name: "children",
        type: "ReactNode",
        description: "The panel of the selected tab.",
      },
      {
        name: "className",
        type: "string",
        description: "Extra classes.",
      },
    ],
  },
  {
    slug: "pills",
    name: "Pills",
    summary: "Trame's filter pills: one view among a few, the chosen one raised as a key.",
    imports: ["Pills"],
    props: [
      {
        name: "options",
        type: "{ value, label, count?, disabled? }[]",
        description: "The views; a count is drawn as a Count after the label.",
      },
      {
        name: "value / defaultValue",
        type: "string",
        description: "The chosen view; the first by default.",
      },
      {
        name: "onChange",
        type: "(value) => void",
        description: "Hears every choice.",
      },
      {
        name: "label",
        type: "string",
        description: "Names the group for assistive technology.",
      },
      {
        name: "className",
        type: "string",
        description: "Extra classes.",
      },
    ],
  },
  {
    slug: "segmented",
    name: "Segmented",
    summary:
      "A switch between a few views or modes of the same thing. Composed from parts, with a props shorthand.",
    imports: ["Segmented", "SegmentedItem"],
    props: [
      {
        name: "label",
        type: "string",
        description: "Names the group, e.g. View.",
      },
      {
        name: "options",
        type: "{ value, label, ariaLabel? }[]",
        description: "The segments.",
      },
      {
        name: "value",
        type: "string",
        description: "The chosen one.",
      },
      {
        name: "onChange",
        type: "(value: string) => void",
        description: "On a click.",
      },
      {
        name: "size",
        type: '"default" | "sm"',
        default: '"default"',
        description: "32 px in a form, or 24 px and quieter in a bar.",
      },
      {
        name: "iconOnly",
        type: "boolean",
        description: "Square segments for icons.",
      },
      {
        name: "className",
        type: "string",
        description: "Extra classes.",
      },
    ],
  },
  {
    slug: "toggle-group",
    name: "Toggle group",
    summary: "A row of toggles, one or several pressed at once.",
    imports: ["ToggleGroup", "ToggleGroupItem"],
    props: [
      {
        name: "ToggleGroup",
        type: "value / defaultValue: string[], onValueChange",
        description: 'The pressed values. multiple (or type="multiple") lets several be pressed.',
      },
      {
        name: "variant / size",
        type: "as Toggle",
        description: "On the group; the items inherit them.",
      },
      {
        name: "ToggleGroupItem",
        type: "value: string",
        description: "One toggle; a Toggle with the group's look.",
      },
      {
        name: "className",
        type: "string",
        description: "Merged with the component's classes.",
      },
    ],
  },
  {
    slug: "toggle",
    name: "Toggle",
    summary: "A button that stays down when on, plain or outlined.",
    imports: ["Toggle"],
    props: [
      {
        name: "pressed / defaultPressed",
        type: "boolean",
        description: "Controlled or initial state.",
      },
      {
        name: "onPressedChange",
        type: "(pressed: boolean) => void",
        description: "Fires on each change.",
      },
      {
        name: "variant",
        type: '"default" | "outline"',
        default: '"default"',
        description: "Flat or with a border.",
      },
      {
        name: "size",
        type: '"default" | "sm" | "lg"',
        default: '"default"',
        description: "32, 28 or 40px high.",
      },
      {
        name: "className",
        type: "string",
        description: "Merged with the component's classes.",
      },
    ],
  },
  {
    slug: "slider",
    name: "Slider",
    summary: "A value on a track, or a range between two, with ticks and a written value.",
    imports: ["Slider"],
    props: [
      {
        name: "Slider (no label)",
        type: "value / defaultValue: number[], onValueChange, min, max, step",
        description: "Without label: shadcn's slider on Base UI, one thumb per value (D-156).",
      },
      {
        name: "label",
        type: "string",
        description:
          "Names the slider; a range's thumbs read “from” and “to” for assistive technology.",
      },
      {
        name: "value / defaultValue",
        type: "number | [number, number]",
        description: "Controlled or not. An array makes it a range.",
      },
      {
        name: "onChange",
        type: "(value) => void",
        description: "On every change.",
      },
      {
        name: "onChangeEnd",
        type: "(value) => void",
        description: "Pointer released or key pressed: the moment to save.",
      },
      {
        name: "min / max / step",
        type: "number",
        default: "0 / 100 / 1",
        description: "The limits and the grain.",
      },
      {
        name: "largeStep",
        type: "number",
        description: "Page Up and Page Down. Default ten steps.",
      },
      {
        name: "marks",
        type: "(number | { value, label? })[]",
        description: "Ticks under the track.",
      },
      {
        name: "showValue / formatValue",
        type: "boolean / (n) => string",
        description: "The value at the end of the label row, and how it is written.",
      },
      {
        name: "minGap",
        type: "number",
        default: "0",
        description: "Steps a thumb keeps from the next.",
      },
      {
        name: "disabled",
        type: "boolean",
        description: "Not editable.",
      },
      {
        name: "className",
        type: "string",
        description: "Extra classes.",
      },
    ],
  },
  {
    slug: "badge",
    name: "Badge",
    summary:
      "Trame's tags: a tinted key to classify, the bordered badge for a ticket's labels, with a dot, an icon or a remove button.",
    imports: ["Badge", "EnvTag", "Tag", "Chip"],
    props: [
      {
        name: "tone",
        type: '"neutral" | "strong" | "success" | "warning" | "danger" | "info" | "violet"',
        default: '"neutral"',
        description: "The hue: grey, ink, green, amber, red, blue, violet.",
      },
      {
        name: "variant",
        type: '"tag" | "outline" | "plain"',
        default: '"tag"',
        description:
          "Three levels of presence: the tinted tag for what matters, the bordered label, and plain (a dot or an icon and a word) for rows and cards.",
      },
      {
        name: "dot",
        type: "boolean",
        description: "A square dot in the tone's colour.",
      },
      {
        name: "icon",
        type: "IconDefinition",
        description: "A pixel icon before the text.",
      },
      {
        name: "onRemove",
        type: "() => void",
        description: "Shows a remove button.",
      },
      {
        name: "removeLabel",
        type: "string",
        default: '"Remove"',
        description: "The remove button's name.",
      },
      {
        name: "mono",
        type: "boolean",
        description: "Sets an identifier in mono.",
      },
      {
        name: "asChild",
        type: "boolean",
        description: "The one child element becomes the badge.",
      },
      {
        name: "env (EnvTag)",
        type: '"production" | "channel" | "preview"',
        description: "The channel of a version, told by shape.",
      },
      {
        name: "className",
        type: "string",
        description: "Extra classes.",
      },
    ],
  },
  {
    slug: "tag",
    name: "Tag",
    summary: "A bracketed mono label: section names, file metadata, versions.",
    imports: ["Tag"],
    props: [
      {
        name: "strong",
        type: "ReactNode",
        description: "The part set in ink.",
      },
      {
        name: "children",
        type: "ReactNode",
        description: "The rest, in muted ink.",
      },
      {
        name: "className",
        type: "string",
        description: "Extra classes.",
      },
    ],
  },
  {
    slug: "chip",
    name: "Chip",
    summary: "A small framed word, one of a set; the active one lights in ink.",
    imports: ["Chip"],
    props: [
      {
        name: "active",
        type: "boolean",
        description: "The selected one of the set.",
      },
      {
        name: "className",
        type: "string",
        description: "Extra classes.",
      },
    ],
  },
  {
    slug: "count",
    name: "Count",
    summary: "A number on a small key: the size of a list, unread items, the matches of a filter.",
    imports: ["Count"],
    props: [
      {
        name: "value",
        type: "number",
        description: "The number.",
      },
      {
        name: "max",
        type: "number",
        description: "Above it, the count reads max+.",
      },
      {
        name: "tone",
        type: '"default" | "ink"',
        default: '"default"',
        description: "Ink: the ink key, for a count that asks for attention.",
      },
      {
        name: "className",
        type: "string",
        description: "Extra classes.",
      },
    ],
  },
  {
    slug: "status",
    name: "Status",
    summary:
      "A state in a word: a tone indicator and its label; the states of a record named once. Composed from parts, with a props shorthand.",
    imports: ["Status", "StatusIndicator", "StatusLabel", "StatusOf", "defineStatuses"],
    props: [
      {
        name: "tone",
        type: '"neutral" | "success" | "warning" | "danger" | "accent" | "strong"',
        default: '"neutral"',
        description: "The color of the indicator, as Led's; strong is drawn in the text color.",
      },
      {
        name: "label",
        type: "ReactNode",
        description:
          "With it, Status is the props-driven one: the dot and the word. Without, the root of the parts.",
      },
      {
        name: "glyph",
        type: "ReactNode",
        description: "Props-driven form: a mark in place of the dot.",
      },
      {
        name: "StatusIndicator",
        type: "children?: ReactNode",
        description:
          "The Led of the root's tone; children replace it with any glyph. Decorative: the word is the state.",
      },
      {
        name: "StatusLabel",
        type: "span",
        description: "The state in a word, what assistive technology reads.",
      },
      {
        name: "asChild",
        type: "boolean",
        description: "The one child element becomes the root.",
      },
      {
        name: "className",
        type: "string",
        description: "On the root and on each part.",
      },
      {
        name: "defineStatuses",
        type: "({ key: { label, tone, glyph?, order? } }) => StatusSet",
        description:
          "Names the states once: items (options for SelectMenu and pickers), get, label, tone, has, keys; StatusKey<typeof set> is the key union.",
      },
      {
        name: "StatusOf",
        type: "{ set, value }",
        description: "A state of a set: its indicator (glyph if any) and its word.",
      },
    ],
  },
  {
    slug: "status-picker",
    name: "Status picker",
    summary: "Backlog to Done: the glyph tells the state, the digits choose it.",
    imports: ["StatusPicker"],
    props: [
      {
        name: "value",
        type: "StatusKind",
        description: "backlog, todo, progress, review, done, canceled.",
      },
      {
        name: "statuses",
        type: "StatusKind[]",
        default: "all six",
        description: "The states offered, in order.",
      },
      {
        name: "names",
        type: "Partial<Record<StatusKind, string>>",
        description: "Other names for the states.",
      },
      {
        name: "value / defaultValue",
        type: "see type",
        description: "Controlled or not.",
      },
      {
        name: "onChange",
        type: "(value) => void",
        description: "On a new choice.",
      },
      {
        name: "variant",
        type: '"chip" | "field"',
        default: '"chip"',
        description: "A record's property, or a form control.",
      },
      {
        name: "markOnly",
        type: "boolean",
        description: "The mark alone, for dense rows.",
      },
      {
        name: "className",
        type: "string",
        description: "Extra classes.",
      },
    ],
  },
  {
    slug: "priority-picker",
    name: "Priority picker",
    summary: "No priority to Urgent: bars, and an ink square for urgent. A preset of OptionPicker.",
    imports: ["PriorityPicker"],
    props: [
      {
        name: "value",
        type: "0 | 1 | 2 | 3 | 4",
        description: "None, urgent, high, medium, low.",
      },
      {
        name: "value / defaultValue",
        type: "see type",
        description: "Controlled or not.",
      },
      {
        name: "onChange",
        type: "(value) => void",
        description: "On a new choice.",
      },
      {
        name: "variant",
        type: '"chip" | "field"',
        default: '"chip"',
        description: "A record's property, or a form control.",
      },
      {
        name: "markOnly",
        type: "boolean",
        description: "The mark alone, for dense rows.",
      },
      {
        name: "className",
        type: "string",
        description: "Extra classes.",
      },
    ],
  },
  {
    slug: "estimate-picker",
    name: "Estimate picker",
    summary:
      "No estimate to XL: Linear's triangle, filled from its base; a change fills or empties it in steps. SizePicker, a preset of OptionPicker.",
    imports: ["SizePicker"],
    props: [
      {
        name: "value",
        type: "0 | 1 | 2 | 3 | 4 | 5",
        description: "No estimate, XS, S, M, L, XL.",
      },
      { name: "value / defaultValue", type: "see type", description: "Controlled or not." },
      { name: "onChange", type: "(value) => void", description: "On a new choice." },
      {
        name: "points",
        type: "number[]",
        description: "Points shown next to each size, e.g. [0, 1, 2, 3, 5, 8].",
      },
      { name: "markOnly", type: "boolean", description: "The mark alone, for dense rows." },
    ],
  },
  {
    slug: "quarter-picker",
    name: "Quarter picker",
    summary:
      "A quarter of a year, its cell lit in a square of four. QuarterPicker, a preset of OptionPicker.",
    imports: ["QuarterPicker"],
    props: [
      { name: "years", type: "number[]", description: "The years offered." },
      { name: "value / defaultValue", type: '"YYYY-Qn" | null', description: "Controlled or not." },
      { name: "onChange", type: "(value) => void", description: "On a new choice." },
      { name: "clearable", type: "boolean", description: "Offers no quarter." },
    ],
  },
  {
    slug: "cycle-picker",
    name: "Cycle picker",
    summary:
      "A cycle, Linear's way: its pixel ring lit as far as it has run, the dates as hint, the current one named. CyclePicker, a preset of OptionPicker.",
    imports: ["CyclePicker"],
    props: [
      { name: "cycles", type: "Cycle[]", description: "id, number, name?, start and end (ISO)." },
      {
        name: "today",
        type: "string",
        description: "The day that says which cycle is current; today by default.",
      },
      {
        name: "value / defaultValue",
        type: "string | null",
        description: "The id, controlled or not.",
      },
      { name: "onChange", type: "(value) => void", description: "On a new choice." },
      { name: "clearable", type: "boolean", description: "Offers no cycle." },
    ],
  },
  {
    slug: "project-picker",
    name: "Project picker",
    summary: "A project with Linear's box in its colour. ProjectPicker, a preset of OptionPicker.",
    imports: ["ProjectPicker"],
    props: [
      { name: "projects", type: "Project[]", description: "id, name, color?, hint?." },
      {
        name: "value / defaultValue",
        type: "string | null",
        description: "The id, controlled or not.",
      },
      { name: "onChange", type: "(value) => void", description: "On a new choice." },
      { name: "clearable", type: "boolean", description: "Offers no project." },
    ],
  },
  {
    slug: "milestone-picker",
    name: "Milestone picker",
    summary:
      "A milestone: Linear's diamond filled from its base as it is done, a change fills it in steps; progress and target date as hint.",
    imports: ["MilestonePicker"],
    props: [
      {
        name: "milestones",
        type: "Milestone[]",
        description: "id, name, progress (0 to 100), target?.",
      },
      {
        name: "value / defaultValue",
        type: "string | null",
        description: "The id, controlled or not.",
      },
      { name: "onChange", type: "(value) => void", description: "On a new choice." },
      { name: "clearable", type: "boolean", description: "Offers no milestone." },
    ],
  },
  {
    slug: "rating-picker",
    name: "Rating picker",
    summary: "Attio's rating: no rating to five pixel stars, the digits choose.",
    imports: ["RatingPicker"],
    props: [
      { name: "max", type: "number", default: "5", description: "The most stars." },
      {
        name: "value / defaultValue",
        type: "number",
        description: "The stars, controlled or not.",
      },
      { name: "onChange", type: "(value) => void", description: "On a new choice." },
      { name: "markOnly", type: "boolean", description: "The stars alone, for dense rows." },
    ],
  },
  {
    slug: "record-picker",
    name: "Record picker",
    summary:
      "A link to another record, Attio's relation: a company, a deal, a contact, with its logo or initials and its domain.",
    imports: ["RecordPicker"],
    props: [
      { name: "label", type: "string", description: "What the records are: Company, Deal." },
      { name: "records", type: "RecordRef[]", description: "id, name, hint?, src?." },
      {
        name: "noneLabel",
        type: "string",
        description: "The entry for none; absent, one must be chosen.",
      },
      {
        name: "value / defaultValue",
        type: "string | null",
        description: "The id, controlled or not.",
      },
      { name: "onChange", type: "(value) => void", description: "On a new choice." },
    ],
  },
  {
    slug: "money-input",
    name: "Money input",
    summary:
      "An amount and its currency, as in Attio: the currency a chip with its symbol, the amount with thousands and decimals once the field is left.",
    imports: ["MoneyInput"],
    props: [
      {
        name: "value / defaultValue",
        type: "{ amount: number | null; currency: string }",
        description: "Controlled or not.",
      },
      { name: "onChange", type: "(value) => void", description: "On a new amount or currency." },
      {
        name: "currencies",
        type: "string[]",
        default: '["EUR", "USD", "GBP", "CHF"]',
        description: "ISO codes offered.",
      },
      {
        name: "locale",
        type: "string",
        description: "How the amount reads; the browser's by default.",
      },
      { name: "label", type: "string", default: '"Amount"', description: "Names the field." },
    ],
  },
  {
    slug: "avatar",
    name: "Avatar",
    summary:
      "A person's picture, else their pixel initials, on a small key. Composed from parts, with a props shorthand.",
    imports: ["Avatar", "AvatarImage", "AvatarFallback"],
    props: [
      {
        name: "Avatar parts",
        type: "Avatar (size: default | sm | lg), AvatarImage, AvatarFallback",
        description: "Without name: the root of shadcn's parts, on Base UI (D-156).",
      },
      {
        name: "name",
        type: "string",
        description: "Name or email; the initials come from it.",
      },
      {
        name: "size",
        type: "number",
        default: "24",
        description: "In px.",
      },
      {
        name: "src",
        type: "string",
        description: "The picture, when there is one.",
      },
      {
        name: "className",
        type: "string",
        description: "Extra classes.",
      },
    ],
  },
  {
    slug: "avatar-group",
    name: "Avatar group",
    summary: "The people on a record, overlapping, the rest counted.",
    imports: ["AvatarGroup", "AvatarGroupCount"],
    props: [
      {
        name: "AvatarGroup parts",
        type: "AvatarGroup (no names; Avatars as children), AvatarGroupCount size",
        description: "AvatarGroup with names is built from them; AvatarGroupCount is the +3.",
      },
      {
        name: "names",
        type: "string[]",
        description: "Names or emails, in order.",
      },
      {
        name: "max",
        type: "number",
        default: "4",
        description: "Avatars before the +n square.",
      },
      {
        name: "size",
        type: "number",
        default: "24",
        description: "In px.",
      },
      {
        name: "label",
        type: "string",
        description: "Said once, e.g. 6 members.",
      },
      {
        name: "className",
        type: "string",
        description: "Extra classes.",
      },
    ],
  },
  {
    slug: "kbd",
    name: "Kbd",
    summary:
      "A keyboard shortcut, one framed cap per key. Composed from parts, with a props shorthand.",
    imports: ["Kbd", "KbdGroup"],
    props: [
      {
        name: "Kbd (no keys) / KbdGroup",
        type: "children",
        description:
          "Without keys: one key cap from its children; KbdGroup groups several (D-156).",
      },
      {
        name: "keys",
        type: "string | string[]",
        description: "One key, or one entry per key.",
      },
      {
        name: "className",
        type: "string",
        description: "Extra classes.",
      },
    ],
  },
  {
    slug: "tooltip",
    name: "Tooltip",
    summary:
      "A few words on hover or focus of a control. Not shown on touch. Composed from parts, with a props shorthand.",
    imports: ["Tooltip", "TooltipProvider", "TooltipTrigger", "TooltipContent"],
    props: [
      {
        name: "Tooltip parts",
        type: "TooltipProvider, Tooltip, TooltipTrigger (asChild), TooltipContent (side)",
        description: "shadcn's composition: Tooltip without content is the root (D-156).",
      },
      {
        name: "content",
        type: "ReactNode",
        description: "What the control does.",
      },
      {
        name: "kbd",
        type: "string",
        description: "Its shortcut.",
      },
      {
        name: "side",
        type: '"top" | "bottom" | "left" | "right"',
        default: '"top"',
        description: "Where it opens.",
      },
      {
        name: "children",
        type: "ReactElement",
        description: "The control, which takes a ref.",
      },
      {
        name: "className",
        type: "string",
        description: "Extra classes.",
      },
    ],
  },
  {
    slug: "progress",
    name: "Progress",
    summary: "How far a piece of work or a quota has gone.",
    imports: ["Progress"],
    props: [
      {
        name: "Progress (no label)",
        type: "value: number (0–100)",
        description: "Without label: shadcn's progress (D-156).",
      },
      {
        name: "label",
        type: "string",
        description: "Written above, said to screen readers.",
      },
      {
        name: "value",
        type: "number",
        description: "Absent: no known end.",
      },
      {
        name: "max",
        type: "number",
        default: "100",
        description: "The end.",
      },
      {
        name: "showValue",
        type: "boolean",
        description: "Writes the percentage.",
      },
      {
        name: "tone",
        type: '"accent" | "success" | "danger"',
        default: '"accent"',
        description: "Work, done, overrun.",
      },
      {
        name: "className",
        type: "string",
        description: "Extra classes.",
      },
    ],
  },
  {
    slug: "steps-bar",
    name: "Steps bar",
    summary: "Numbered keys joined by dotted rules: the current step in ink, done ones ticked.",
    imports: ["StepsBar"],
    props: [
      {
        name: "steps",
        type: "ReactNode[]",
        description: "The label of each step.",
      },
      {
        name: "current",
        type: "number",
        description: "The index of the current step, from 0; past the end, every step is done.",
      },
      {
        name: "className",
        type: "string",
        description: "Extra classes.",
      },
    ],
  },
  {
    slug: "progress-ring",
    name: "Progress ring",
    summary:
      "Trame's ring in pixels: two-pixel cells lit clockwise from twelve o'clock; a new value lights or dims them in a few steps, straight to the new fill.",
    imports: ["ProgressRing"],
    props: [
      {
        name: "value",
        type: "number",
        description: "Between 0 and max.",
      },
      {
        name: "max",
        type: "number",
        default: "100",
        description: "The end.",
      },
      {
        name: "tone",
        type: '"ink" | "success" | "warning" | "danger"',
        default: '"ink"',
        description: "The colour of the filled part.",
      },
      {
        name: "size",
        type: '"sm" | "md" | "lg"',
        default: '"md"',
        description: "12, 14 or 20 px.",
      },
      {
        name: "label",
        type: "string",
        description: "Makes it a progress bar for assistive technology; without it, decorative.",
      },
      {
        name: "className",
        type: "string",
        description: "Extra classes.",
      },
    ],
  },
  {
    slug: "skeleton",
    name: "Skeleton",
    summary:
      "The shape of what is coming, crossed by Trame's dither shimmer: one wave for every skeleton of a group.",
    imports: ["Skeleton", "SkeletonText", "SkeletonGroup"],
    props: [
      {
        name: "className / style",
        type: "HTMLAttributes<span>",
        description: "Size it with your classes, as in shadcn; width and height win when given.",
      },
      {
        name: "width / height",
        type: "number | string",
        description: "Skeleton: its box.",
      },
      {
        name: "lines",
        type: "number",
        description: "SkeletonText: how many lines.",
      },
      {
        name: "label",
        type: "string",
        description: "SkeletonGroup: the wait, said once.",
      },
      {
        name: "className",
        type: "string",
        description: "Extra classes.",
      },
    ],
  },
  {
    slug: "shimmer",
    name: "Shimmer",
    summary: "Text a light runs across while something is under way.",
    imports: ["Shimmer"],
    props: [
      {
        name: "active",
        type: "boolean",
        default: "true",
        description: "While false the text is plain.",
      },
      {
        name: "className",
        type: "string",
        description: "Extra classes.",
      },
    ],
  },
  {
    slug: "pixel-loader",
    name: "Pixel loader",
    summary:
      "Trame's loaders: a 3x3 to 9x9 grid whose cells light up in steps, in one of ten patterns.",
    imports: ["PixelLoader", "PIXEL_LOADER_PATTERNS", "pixelLoaderCells"],
    props: [
      {
        name: "pattern",
        type: '"wave" | "rings" | "fold" | "diagonal" | "sweep" | "orbit" | "radar" | "spiral" | "snake" | "rain"',
        default: '"wave"',
        description: "How the light moves across the grid.",
      },
      {
        name: "cells",
        type: "number",
        default: "3",
        description: "Cells per side, 2 to 9.",
      },
      {
        name: "size",
        type: '"sm" | "md" | "lg" | "xl"',
        default: '"md"',
        description: "Cell size 2, 3, 5 or 8 px; denser grids step down.",
      },
      {
        name: "speed",
        type: '"slow" | "normal" | "fast"',
        default: '"normal"',
        description: "2.2, 1.4 or 0.9 s per loop.",
      },
      {
        name: "label",
        type: "string",
        description: "Announced as a status; without it the loader is decorative.",
      },
      {
        name: "className",
        type: "string",
        description: "Extra classes.",
      },
    ],
  },
  {
    slug: "toast",
    name: "Toast",
    summary:
      "A short confirmation at the bottom right, with an undo. Composed from parts, with a props shorthand.",
    imports: [
      "Toast",
      "Toaster",
      "ToastAction",
      "ToastContent",
      "ToastDescription",
      "ToastTitle",
      "useToast",
    ],
    props: [
      {
        name: "limit (Toaster)",
        type: "number",
        default: "3",
        description: "How many show at once.",
      },
      {
        name: "add (useToast)",
        type: "({ title, description?, type?, actionProps?, timeout? }) => id",
        description: "Shows one.",
      },
      {
        name: "type",
        type: '"success" | "danger" | "loading"',
        description:
          "Its icon; loading shows the pixel loader. A title alone is the short ink toast.",
      },
      {
        name: "inline (Toaster)",
        type: "boolean",
        description: "Holds the toasts in the flow instead of bottom right.",
      },
      {
        name: "className",
        type: "string",
        description: "Extra classes.",
      },
    ],
  },
  {
    slug: "banner",
    name: "Banner",
    summary:
      "Trame's banner: a slab that stays while the situation lasts, one sentence and one action.",
    imports: ["Banner"],
    props: [
      {
        name: "icon",
        type: "IconDefinition",
        description: "A pixel icon before the text.",
      },
      {
        name: "children",
        type: "ReactNode",
        description: "The sentence.",
      },
      {
        name: "action",
        type: "ReactNode",
        description: "A small button: the next thing to do.",
      },
      {
        name: "className",
        type: "string",
        description: "Extra classes.",
      },
    ],
  },
  {
    slug: "alert",
    name: "Alert",
    summary:
      "Trame's alert: a slab tinted in its hue, in the flow of the page. The bold first words say what happened.",
    imports: ["Alert", "AlertTitle", "AlertDescription"],
    props: [
      {
        name: "tone",
        type: '"info" | "success" | "warning" | "danger" | "neutral"',
        default: '"info"',
        description: "The hue and the icon. Warning and danger are announced at once.",
      },
      {
        name: "title",
        type: "ReactNode",
        description: "The bold first words.",
      },
      {
        name: "icon",
        type: "IconDefinition | null",
        description: "Replaces the tone's icon.",
      },
      {
        name: "parts",
        type: "AlertTitle, AlertDescription",
        description: "The bold words and the rest of the sentence, in place of title.",
      },
      {
        name: "className",
        type: "string",
        description: "Extra classes.",
      },
    ],
  },
  {
    slug: "breadcrumb",
    name: "Breadcrumb",
    summary:
      "Where the page sits: its parents as links, the page last. Composed from parts, with a props shorthand.",
    imports: [
      "Breadcrumb",
      "BreadcrumbList",
      "BreadcrumbItem",
      "BreadcrumbLink",
      "BreadcrumbPage",
      "BreadcrumbSeparator",
      "BreadcrumbEllipsis",
    ],
    props: [
      {
        name: "Breadcrumb parts (no items)",
        type: "BreadcrumbList, BreadcrumbItem, BreadcrumbLink (asChild), BreadcrumbPage, BreadcrumbSeparator, BreadcrumbEllipsis",
        description: "Without items, shadcn's composed breadcrumb (D-156).",
      },
      {
        name: "items",
        type: "{ label, href?, icon? }[]",
        description: "Parents first; the last one is the page.",
      },
      {
        name: "className",
        type: "string",
        description: "Extra classes.",
      },
    ],
  },
  {
    slug: "pagination",
    name: "Pagination",
    summary:
      "Page links in a nav: previous, numbers, ellipsis, next. The current page is outlined.",
    imports: [
      "Pagination",
      "PaginationContent",
      "PaginationItem",
      "PaginationLink",
      "PaginationPrevious",
      "PaginationNext",
      "PaginationEllipsis",
    ],
    props: [
      {
        name: "PaginationLink isActive",
        type: "boolean",
        description: 'The current page: outlined, `aria-current="page"`.',
      },
      {
        name: "PaginationLink size",
        type: '"icon" | "default" | "sm" | "lg"',
        default: '"icon"',
        description: "The size of the button the link is drawn as.",
      },
      {
        name: "PaginationLink asChild",
        type: "boolean",
        description: "Draws your router's link instead of an `a`.",
      },
      {
        name: "PaginationPrevious / PaginationNext text",
        type: "ReactNode",
        default: '"Previous" / "Next"',
        description: "The label next to the arrow.",
      },
      {
        name: "className",
        type: "string",
        description: "On every part.",
      },
    ],
  },
  {
    slug: "led",
    name: "Led",
    summary: "A 6 px square: a status next to its word, or the marker of the lab language.",
    imports: ["Led"],
    props: [
      {
        name: "tone",
        type: '"neutral" | "success" | "warning" | "danger" | "accent" | "current"',
        default: '"neutral"',
        description: "Current takes the text colour.",
      },
      {
        name: "label",
        type: "string",
        description: "Names a LED that stands alone.",
      },
      {
        name: "className",
        type: "string",
        description: "Extra classes.",
      },
    ],
  },
  {
    slug: "label-picker",
    name: "Label picker",
    summary: "Several labels at once, each with its colour.",
    imports: ["LabelPicker"],
    props: [
      {
        name: "labels",
        type: "{ value, label, color }[]",
        description: "The labels offered.",
      },
      {
        name: "value / defaultValue",
        type: "string[]",
        description: "Controlled or not.",
      },
      {
        name: "onChange",
        type: "(value: string[]) => void",
        description: "On each tick.",
      },
      {
        name: "variant",
        type: '"chip" | "field"',
        default: '"chip"',
        description: "A record's property, or a form control.",
      },
      {
        name: "className",
        type: "string",
        description: "Extra classes.",
      },
    ],
  },
  {
    slug: "person-picker",
    name: "Person picker",
    summary: "An assignee, an author, an owner: you first, typing a name jumps to it.",
    imports: ["PersonPicker"],
    props: [
      {
        name: "label",
        type: "string",
        default: '"Assignee"',
        description: "Assignee, Author, Owner.",
      },
      {
        name: "people",
        type: "{ id, name, hint?, src? }[]",
        description: "The people offered.",
      },
      {
        name: "me",
        type: "string",
        description: "The viewer: listed first, marked (you).",
      },
      {
        name: "noneLabel",
        type: "string",
        description: "The entry for nobody, e.g. No assignee.",
      },
      {
        name: "value / defaultValue",
        type: "see type",
        description: "Controlled or not.",
      },
      {
        name: "onChange",
        type: "(value) => void",
        description: "On a new choice.",
      },
      {
        name: "variant",
        type: '"chip" | "field"',
        default: '"chip"',
        description: "A record's property, or a form control.",
      },
      {
        name: "markOnly",
        type: "boolean",
        description: "The mark alone, for dense rows.",
      },
      {
        name: "className",
        type: "string",
        description: "Extra classes.",
      },
    ],
  },
  {
    slug: "dropdown-menu",
    name: "Dropdown menu",
    summary:
      "A menu from a button, composed as in shadcn: items, labels, checkboxes, radios, shortcuts.",
    imports: [
      "DropdownMenu",
      "DropdownMenuTrigger",
      "DropdownMenuContent",
      "DropdownMenuItem",
      "DropdownMenuLabel",
      "DropdownMenuSeparator",
      "DropdownMenuShortcut",
      "DropdownMenuGroup",
      "DropdownMenuCheckboxItem",
      "DropdownMenuRadioGroup",
      "DropdownMenuRadioItem",
      "DropdownMenuSub",
      "DropdownMenuSubTrigger",
      "DropdownMenuSubContent",
      "Menu",
      "ActionMenu",
      "ContextMenu",
      "ContextMenuTrigger",
      "ContextMenuContent",
      "ContextMenuItem",
      "ContextMenuLabel",
      "ContextMenuSeparator",
      "ContextMenuShortcut",
      "ContextMenuGroup",
      "ContextMenuCheckboxItem",
      "ContextMenuRadioGroup",
      "ContextMenuRadioItem",
      "ContextMenuSub",
      "ContextMenuSubTrigger",
      "ContextMenuSubContent",
    ],
    props: [
      {
        name: "DropdownMenu",
        type: "open / defaultOpen / onOpenChange / modal",
        description: "The root.",
      },
      {
        name: "DropdownMenuContent",
        type: '{ side?, align?: "start" | "center" | "end", sideOffset? }',
        default: '"bottom", "start", 4',
        description: "The menu, in a portal. Arrows and typeahead move; Escape returns focus.",
      },
      {
        name: "DropdownMenuItem",
        type: '{ variant?: "default" | "destructive", inset?, onClick, disabled }',
        description: "One action.",
      },
      {
        name: "DropdownMenuCheckboxItem / RadioGroup / RadioItem",
        type: "checked, onCheckedChange / value, onValueChange",
        description: "Choices that stay; a tick marks them.",
      },
      {
        name: "className",
        type: "string",
        description: "Extra classes.",
      },
    ],
  },
  {
    slug: "menu",
    name: "Menu",
    summary:
      "A button that opens links, actions and one-of-many choices. Composed from parts, with a props shorthand.",
    imports: [
      "Menu",
      "DropdownMenuTrigger",
      "DropdownMenuContent",
      "DropdownMenuItem",
      "DropdownMenuLabel",
      "DropdownMenuSeparator",
    ],
    props: [
      {
        name: "no entries",
        type: "open / defaultOpen / onOpenChange",
        description: "Without entries, Menu is the root of the DropdownMenu parts (D-156).",
      },
      {
        name: "entries",
        type: "MenuEntry[]",
        description:
          "{ kind: link | action | radio | heading | text | separator, label, … }; consecutive radios form one choice.",
      },
      {
        name: "trigger",
        type: "ReactNode",
        description: "What the button shows.",
      },
      {
        name: "label",
        type: "string",
        description: "Names the button and the menu.",
      },
      {
        name: "placement / align",
        type: "below | above / start | center | end",
        default: "below / start",
        description: "Where it opens against the button.",
      },
    ],
  },
  {
    slug: "action-menu",
    name: "Action menu",
    summary:
      "The actions on a record behind “…” or a right click, with submenus. Composed from parts, with a props shorthand.",
    imports: [
      "ActionMenu",
      "DropdownMenuContent",
      "DropdownMenuItem",
      "DropdownMenuSeparator",
      "DropdownMenuShortcut",
      "DropdownMenuSub",
      "DropdownMenuSubContent",
      "DropdownMenuSubTrigger",
      "DropdownMenuTrigger",
      "ContextMenu",
      "ContextMenuTrigger",
      "ContextMenuContent",
      "ContextMenuItem",
      "ContextMenuLabel",
      "ContextMenuSeparator",
      "ContextMenuShortcut",
      "ContextMenuGroup",
      "ContextMenuCheckboxItem",
      "ContextMenuRadioGroup",
      "ContextMenuRadioItem",
      "ContextMenuSub",
      "ContextMenuSubTrigger",
      "ContextMenuSubContent",
    ],
    props: [
      {
        name: "ContextMenu parts",
        type: "ContextMenuTrigger, ContextMenuContent, ContextMenuItem (variant, inset), ContextMenuLabel, ContextMenuSeparator…",
        description: "Without items, ContextMenu is shadcn's root, as the dropdown menu (D-156).",
      },
      {
        name: "items",
        type: "ActionMenuEntry[]",
        description:
          "{ id, label, icon?, glyph?, kbd?, danger?, checked?, items? }, { separator: true }, { heading }.",
      },
      {
        name: "onSelect",
        type: "(id: string) => void",
        description: "The row chosen, in the menu or a submenu.",
      },
      {
        name: "trigger",
        type: "ReactElement",
        description: "ActionMenu: the control that opens it, e.g. an IconButton.",
      },
      {
        name: "children",
        type: "ReactNode",
        description: "ContextMenu: the area that opens it on right click.",
      },
      {
        name: "open / onOpenChange",
        type: "boolean / (open) => void",
        description: "Optional.",
      },
      {
        name: "label",
        type: "string",
        description: "Names the menu, e.g. Actions on OPS-40.",
      },
      {
        name: "no items",
        type: "open / defaultOpen / onOpenChange",
        description:
          "Without items, ActionMenu is the root of the DropdownMenu parts: DropdownMenuTrigger, DropdownMenuContent, DropdownMenuItem, DropdownMenuSub… (D-156).",
      },
    ],
  },
  {
    slug: "date-picker",
    name: "Date picker",
    summary:
      "A date behind a chip: quick picks first, then the month. Composed from parts, with a props shorthand.",
    imports: [
      "DatePicker",
      "DatePickerCalendar",
      "DatePickerContent",
      "DatePickerPresets",
      "DatePickerTrigger",
      "DateRangePicker",
      "DateRangePickerCalendar",
      "DateRangePickerContent",
      "DateRangePickerFooter",
      "DateRangePickerPresets",
      "DateRangePickerTrigger",
      "type DateRange",
    ],
    props: [
      {
        name: "label",
        type: "string",
        description: "e.g. Due date.",
      },
      {
        name: "value / defaultValue",
        type: "string | null",
        description: "YYYY-MM-DD, or none.",
      },
      {
        name: "onChange",
        type: "(value: string | null) => void",
        description: "On a choice or a removal.",
      },
      {
        name: "presets",
        type: "{ label, value }[]",
        default: "duePresets(today)",
        description: "Quick picks; [] for none.",
      },
      {
        name: "clearable",
        type: "boolean",
        default: "true",
        description: "Offers to remove the date.",
      },
      {
        name: "variant",
        type: '"chip" | "field"',
        default: '"chip"',
        description: "A record's property, or a form control.",
      },
      {
        name: "className",
        type: "string",
        description: "Extra classes.",
      },
    ],
  },
  {
    slug: "calendar",
    name: "Calendar",
    summary:
      "A month of days, Monday first, driven from the keyboard. Composed from parts, with a props shorthand.",
    imports: [
      "Calendar",
      "CalendarGrid",
      "CalendarHeader",
      "CalendarNext",
      "CalendarPrevious",
      "CalendarTitle",
    ],
    props: [
      {
        name: "value",
        type: "string",
        description: "The chosen day, YYYY-MM-DD.",
      },
      {
        name: "onChange",
        type: "(value: string) => void",
        description: "On a choice.",
      },
      {
        name: "today",
        type: "string",
        default: "the device's date",
        description: "Outlined.",
      },
      {
        name: "min / max",
        type: "string",
        description: "Days outside cannot be chosen.",
      },
      {
        name: "label",
        type: "string",
        default: '"Calendar"',
        description: "Names the grid.",
      },
      {
        name: "className",
        type: "string",
        description: "Extra classes.",
      },
    ],
  },
  {
    slug: "due-date",
    name: "Due date",
    summary: "Tomorrow, end of week, next week, in two weeks, or a day of the month.",
    imports: ["DatePicker"],
    props: [
      {
        name: "label",
        type: "string",
        description: "Due date, Start date…",
      },
      {
        name: "presets",
        type: "{ label, value }[]",
        default: "duePresets(today)",
        description: "The quick picks.",
      },
      {
        name: "clearable",
        type: "boolean",
        default: "true",
        description: "Offers to remove the date.",
      },
      {
        name: "value / defaultValue",
        type: "see type",
        description: "Controlled or not.",
      },
      {
        name: "onChange",
        type: "(value) => void",
        description: "On a new choice.",
      },
      {
        name: "variant",
        type: '"chip" | "field"',
        default: '"chip"',
        description: "A record's property, or a form control.",
      },
      {
        name: "markOnly",
        type: "boolean",
        description: "The mark alone, for dense rows.",
      },
      {
        name: "className",
        type: "string",
        description: "Extra classes.",
      },
    ],
  },
  {
    slug: "tag-input",
    name: "Tag input",
    summary:
      "Tags typed in: a separator or Enter ends one, a paste is split, Backspace removes the last.",
    imports: ["TagInput", "TagInputList", "TagInputTags", "TagInputTag", "TagInputField"],
    props: [
      {
        name: "TagInput parts",
        type: "TagInput (no label; value / defaultValue / onChange, separators, validate, max, allowDuplicates, disabled), TagInputList, TagInputTags, TagInputTag value, TagInputField",
        description:
          "TagInput with a label is built from them; compose your own as shadcn would. It is free text: to choose among options, use the ComboboxChips parts. useTagInput reads the tags.",
      },
      {
        name: "label",
        type: "string",
        description: "Names the field for assistive technology.",
      },
      {
        name: "value / defaultValue",
        type: "string[]",
        description: "Controlled or not.",
      },
      {
        name: "onChange",
        type: "(value: string[]) => void",
        description: "On every change.",
      },
      {
        name: "separators",
        type: "RegExp",
        default: "/[\\s,;]+/",
        description: "What ends a tag, typed or pasted. Use /[,;\\n]+/ for tags with spaces.",
      },
      {
        name: "validate",
        type: "(tag) => boolean",
        description: "A tag that fails is marked and announced, and kept.",
      },
      {
        name: "max",
        type: "number",
        description: "At most this many tags.",
      },
      {
        name: "allowDuplicates",
        type: "boolean",
        default: "false",
        description: "The same tag twice.",
      },
      {
        name: "placeholder",
        type: "string",
        description: "Shown while there is no tag.",
      },
      {
        name: "disabled",
        type: "boolean",
        description: "Not editable.",
      },
      {
        name: "id / aria-describedby / aria-invalid",
        type: "string / string / boolean",
        description: "From `Field`'s function form: the label, hint and error stay tied.",
      },
      {
        name: "className",
        type: "string",
        description: "Extra classes.",
      },
    ],
  },
  {
    slug: "accordion",
    name: "Accordion",
    summary:
      "Collapsibles stacked: one open at a time, or several. Up and Down move between headers. Composed from parts, with a props shorthand.",
    imports: ["Accordion", "AccordionItem", "AccordionTrigger", "AccordionContent"],
    props: [
      {
        name: "Accordion parts (no items)",
        type: 'type: "single" | "multiple", collapsible, value / defaultValue, onValueChange',
        description:
          "Without items, shadcn's composed accordion on Base UI: AccordionItem, AccordionTrigger, AccordionContent (D-156).",
      },
      {
        name: "items",
        type: "AccordionItem[]",
        description: "{ value, title, hint?, content, disabled? }.",
      },
      {
        name: "value / defaultValue",
        type: "string[]",
        description: "Controlled or not. The values of the open sections.",
      },
      {
        name: "onChange",
        type: "(value: string[]) => void",
        description: "On every change.",
      },
      {
        name: "multiple",
        type: "boolean",
        default: "false",
        description: "Several open at once.",
      },
      {
        name: "headingLevel",
        type: "1–6",
        default: "3",
        description: "The level of the headings.",
      },
      {
        name: "disabled",
        type: "boolean",
        description: "Not editable.",
      },
      {
        name: "className",
        type: "string",
        description: "Extra classes.",
      },
    ],
  },
  {
    slug: "collapsible",
    name: "Collapsible",
    summary:
      "One section that folds. Short stepped motion, none under reduced motion. Composed from parts, with a props shorthand.",
    imports: ["Collapsible", "CollapsibleTrigger", "CollapsibleContent"],
    props: [
      {
        name: "Collapsible parts (no title)",
        type: "open / defaultOpen / onOpenChange; CollapsibleTrigger asChild",
        description: "Without title, shadcn's composed collapsible (D-156).",
      },
      {
        name: "title",
        type: "ReactNode",
        description: "The button that folds and unfolds.",
      },
      {
        name: "hint",
        type: "ReactNode",
        description: "Mono text at the end of the header.",
      },
      {
        name: "open / defaultOpen / onOpenChange",
        type: "boolean / boolean / (open) => void",
        description: "Controlled or not.",
      },
      {
        name: "keepMounted",
        type: "boolean",
        description: "Keeps the content in the page while folded.",
      },
      {
        name: "variant",
        type: '"framed" | "plain"',
        default: '"framed"',
        description: "A frame, or a line only.",
      },
      {
        name: "disabled",
        type: "boolean",
        description: "Not editable.",
      },
      {
        name: "className",
        type: "string",
        description: "Extra classes.",
      },
    ],
  },
  {
    slug: "otp-input",
    name: "OTP input",
    summary:
      "A one-time code in cells: typing moves on, a paste fills them all, Backspace goes back. Composed from parts, with a props shorthand.",
    imports: ["InputOTP", "InputOTPGroup", "InputOTPSlot", "InputOTPSeparator", "OtpInput"],
    props: [
      {
        name: "label",
        type: "string",
        description:
          "Names the group; each cell reads “character 3 of 6” for assistive technology.",
      },
      {
        name: "length",
        type: "number",
        default: "6",
        description: "How many characters.",
      },
      {
        name: "value / defaultValue",
        type: "string",
        description: "Controlled or not.",
      },
      {
        name: "onChange",
        type: "(value: string) => void",
        description: "On every change.",
      },
      {
        name: "onComplete",
        type: "(value: string) => void",
        description: "Once, when the last cell is filled.",
      },
      {
        name: "type",
        type: '"numeric" | "alphanumeric"',
        default: '"numeric"',
        description: "Digits only, or letters too.",
      },
      {
        name: "mask",
        type: "boolean",
        description: "Dots instead of characters.",
      },
      {
        name: "group",
        type: "number",
        description: "A gap every n cells.",
      },
      {
        name: "autoFocus",
        type: "boolean",
        description: "Focus on the first cell.",
      },
      {
        name: "disabled",
        type: "boolean",
        description: "Not editable.",
      },
      {
        name: "className",
        type: "string",
        description: "Extra classes.",
      },
    ],
  },
  {
    slug: "command-line",
    name: "CommandLine",
    summary: "A command to type, $ npx forgeron init, framed or inline.",
    imports: ["CommandLine", "CommandLinePrompt", "CommandLineText", "CommandLineCopy"],
    props: [
      {
        name: "CommandLine parts",
        type: "CommandLine (children are parts), CommandLinePrompt, CommandLineText, CommandLineCopy value",
        description: "Without parts, CommandLine draws the prompt and its text itself.",
      },
      {
        name: "prompt",
        type: "string",
        default: '"$"',
        description: "Shown before, in ink.",
      },
      {
        name: "framed",
        type: "boolean",
        default: "true",
        description: "false: inline in running text.",
      },
      {
        name: "className",
        type: "string",
        description: "Added to the element.",
      },
    ],
  },
  {
    slug: "tree",
    name: "Tree",
    summary:
      "A tree for any node (pages, folders, teams): arrows, selection, lazy children, drag to reorder, Alt + arrows, F2 rename. Composed from Tree, TreeItem and TreeGroup, with an `items` props shorthand.",
    imports: [
      "Tree",
      "TreeItem",
      "TreeItemContent",
      "TreeItemIndicator",
      "TreeGroup",
      "structureMove",
      "structureShift",
    ],
    props: [
      {
        name: "Tree (root)",
        type: "ul",
        description:
          "Without `items`, `Tree` is the root of the parts below. With `items`, it is the props shorthand (`items` and the rows after the parts). `render={<div />}` draws another element.",
      },
      {
        name: "TreeItem",
        type: "{ id, textValue?, disabled?, hasChildren?, level?, setSize?, position?, pickOnClick?, render? }",
        description:
          "One node; `id` names it for the tree (not the DOM id). `textValue` is what typeahead matches. `hasChildren` says it for children that load on opening; `level`, `setSize` and `position` for a flat list. Takes any li prop: drag handlers, data attributes.",
      },
      {
        name: "TreeItemContent",
        type: "{ indicator?, asChild? } & div props",
        description:
          "The row: indented by level, the chevron before your content, a click that focuses and selects. `preventDefault()` in `onClick` skips the pick. Takes any div prop.",
      },
      {
        name: "TreeItemIndicator",
        type: "span",
        description: "The chevron, drawn by TreeItemContent; give children for your own mark.",
      },
      {
        name: "TreeGroup",
        type: "ul",
        description: "The children of an item: drawn while the item is open.",
      },
      {
        name: "useTree / useTreeItem",
        type: "() => { expanded, selected, toggle, select, focus… }",
        description: "The state and actions, for a part of your own inside the tree.",
      },
      {
        name: "items",
        type: "TreeNode<D>[]",
        description:
          "{ id, label, icon?, count?, badge?, children?, hasChildren?, disabled?, readOnly?, data? }. hasChildren without children: loaded on first opening.",
      },
      {
        name: "expanded / defaultExpanded / onExpandedChange",
        type: "string[]",
        description: "The open nodes.",
      },
      {
        name: "selected / defaultSelected / onSelectedChange",
        type: "string[]",
        description: "The selection. ⌘ click toggles, ⇧ click and ⇧ arrows extend, Space toggles.",
      },
      {
        name: "selectionMode",
        type: '"single" | "multiple" | "none"',
        default: '"single"',
        description: "none: focus only.",
      },
      {
        name: "onActivate",
        type: "(id) => void",
        description: "Enter or a double click.",
      },
      {
        name: "onLoadChildren",
        type: "(id) => void | Promise",
        description:
          "First opening of a node with hasChildren and no children; a promise shows the wait.",
      },
      {
        name: "renderItem",
        type: "(node, state) => ReactNode",
        description:
          "What a row shows in place of its label: state is { level, expanded, selected, focused, query }. The icon, count and rename stay.",
      },
      {
        name: "onMove",
        type: "(move) => void",
        description:
          "{ ids, parentId, index, items }: a drag or Alt + arrows moved nodes. It turns both on; keep items from the move. The drop line shows before, inside (dashed) or after; a closed node opens after 700 ms under the pointer.",
      },
      {
        name: "canDrop",
        type: "(ids, targetId, zone) => boolean",
        description: "Refuses a drop. A node is never dropped into itself.",
      },
      {
        name: "onRename / renaming / onRenamingChange",
        type: "(id, label) => void; string | null",
        description:
          "F2 edits the label in place: Enter commits, Escape cancels. Set renaming from a menu action.",
      },
      {
        name: "menu / onAction",
        type: "(ids) => ActionMenuEntry[]; (actionId, ids) => void",
        description: "The actions of the selection behind a right click. Give useActions(…).menu.",
      },
      {
        name: "filter",
        type: "string",
        description:
          "Keeps the nodes whose label holds the text, marks it and opens the way to them.",
      },
      {
        name: "empty",
        type: "ReactNode",
        description: "Shown when nothing is left.",
      },
      {
        name: "label",
        type: "string",
        default: '"Tree"',
        description: "Names the tree.",
      },
      {
        name: "className",
        type: "string",
        description: "Extra classes.",
      },
    ],
  },
  {
    slug: "drop-zone",
    name: "Drop zone",
    summary:
      "Where files land: a framed area with its button, or an overlay over a whole view. Composed from parts, with a props shorthand.",
    imports: [
      "DropZone",
      "DropZoneIcon",
      "DropZoneTitle",
      "DropZoneDescription",
      "DropZoneTrigger",
      "DropZoneOverlay",
      "acceptsFile",
    ],
    props: [
      {
        name: "onFiles",
        type: "(files: File[]) => void",
        description: "The files that match.",
      },
      {
        name: "onReject",
        type: "(files: File[]) => void",
        description: "The ones left out.",
      },
      {
        name: "accept",
        type: "string",
        description: "As on an input: .pdf,image/*.",
      },
      {
        name: "multiple",
        type: "boolean",
        default: "true",
        description: "Several files.",
      },
      {
        name: "title / description / buttonLabel",
        type: "ReactNode; ReactNode; string",
        default: '"Drop files here"; —; "Choose files"',
        description: "The words of the framed zone.",
      },
      {
        name: "children / overlayLabel",
        type: "ReactNode",
        description:
          "A view to cover: invisible until files are dragged over, then the hatched overlay.",
      },
      {
        name: "disabled",
        type: "boolean",
        description: "No drop, no chooser.",
      },
      {
        name: "DropZone parts",
        type: "DropZone (no onFiles: onDropFiles, variant), DropZoneIcon, DropZoneTitle, DropZoneDescription, DropZoneTrigger, DropZoneOverlay",
        description:
          "DropZone with onFiles is built from them; useDropZone() gives { active, disabled, open } (D-157).",
      },
      {
        name: "className",
        type: "string",
        description: "Extra classes.",
      },
    ],
  },
  {
    slug: "file-input",
    name: "File input",
    summary:
      "A button and a drop target, the list of chosen files with a remove button each, and the limits. Composed from parts, with a props shorthand.",
    imports: [
      "FileInput",
      "FileInputDrop",
      "FileInputTrigger",
      "FileInputList",
      "FileInputHint",
      "FileInputLimits",
      "formatFileSize",
    ],
    props: [
      {
        name: "label",
        type: "string",
        description: "Names the field for assistive technology.",
      },
      {
        name: "value / defaultValue",
        type: "File[]",
        description: "Controlled or not.",
      },
      {
        name: "onChange",
        type: "(files: File[]) => void",
        description: "On every change.",
      },
      {
        name: "accept",
        type: "string",
        description: "`image/*,.pdf`. Checked on a drop too.",
      },
      {
        name: "multiple",
        type: "boolean",
        default: "false",
        description: "Several files; else a new one replaces the old.",
      },
      {
        name: "maxSize / maxFiles",
        type: "number",
        description: "Bytes, and a count.",
      },
      {
        name: "onReject",
        type: "(rejections) => void",
        description: '{ file, reason: "type" | "size" | "count" }[]: tell the person.',
      },
      {
        name: "hint",
        type: "string",
        description: "The line in the drop target.",
      },
      {
        name: "disabled",
        type: "boolean",
        description: "Not editable.",
      },
      {
        name: "className",
        type: "string",
        description: "Extra classes.",
      },
    ],
  },
  {
    slug: "toolbar",
    name: "Toolbar",
    summary:
      "A row of tools that is one tab stop: arrows move between them, Home and End go to the ends.",
    imports: ["Toolbar", "ToolbarButton", "ToolbarGroup", "ToolbarSeparator", "ToolbarLink"],
    props: [
      {
        name: "Toolbar label",
        type: "string",
        description: "Names the toolbar.",
      },
      {
        name: "Toolbar orientation / loop",
        type: '"horizontal" | "vertical" / boolean',
        default: '"horizontal" / true',
        description: "Direction of the arrows; wrap around.",
      },
      {
        name: "ToolbarButton label",
        type: "string",
        description: "Its name; the text when there is no icon.",
      },
      {
        name: "ToolbarButton icon / kbd",
        type: "IconDefinition / string",
        description: "A pixel icon; a shortcut after the label.",
      },
      {
        name: "ToolbarButton pressed / onClick",
        type: "boolean / () => void",
        description: "pressed makes it a toggle (aria-pressed).",
      },
      {
        name: "ToolbarGroup label",
        type: "string",
        description: "Names tools that belong together.",
      },
      {
        name: "className",
        type: "string",
        description: "Extra classes.",
      },
    ],
  },
  {
    slug: "hover-card",
    name: "Hover card",
    summary: "A card that opens when the pointer rests on a link or the link takes focus.",
    imports: ["HoverCard", "HoverCardTrigger", "HoverCardContent"],
    props: [
      {
        name: "HoverCard open / defaultOpen / onOpenChange",
        type: "boolean / boolean / (open) => void",
        description: "Controlled or not.",
      },
      {
        name: "HoverCard openDelay / closeDelay",
        type: "number",
        default: "700 / 300",
        description: "Milliseconds before it opens and before it closes.",
      },
      {
        name: "HoverCardTrigger asChild",
        type: "boolean",
        description: "Draws your own link.",
      },
      {
        name: "HoverCardContent side / align / sideOffset",
        type: '"top" | "bottom" | "left" | "right" / "start" | "center" | "end" / number',
        default: '"bottom" / "center" / 4',
        description: "Where the card opens.",
      },
      {
        name: "className",
        type: "string",
        description: "On every part.",
      },
    ],
  },
  {
    slug: "eyebrow",
    name: "Eyebrow",
    summary: "The pixel capitals above a section or a block.",
    imports: ["Eyebrow"],
    props: [
      {
        name: "className",
        type: "string",
        description: "Added to the element.",
      },
    ],
  },
  {
    slug: "label",
    name: "Label",
    summary: "The label of a control, as shadcn writes it: a <label> in the field-label look.",
    imports: ["Label"],
    props: [
      {
        name: "htmlFor",
        type: "string",
        description: "The id of the control it names.",
      },
      {
        name: "className",
        type: "string",
        description: "Added to the element.",
      },
    ],
  },
  {
    slug: "stepper",
    name: "Stepper",
    summary:
      "A whole number between a minus and a plus button. Composed from StepperDecrement, StepperField and StepperIncrement, with a props shorthand.",
    imports: ["Stepper", "StepperDecrement", "StepperField", "StepperIncrement"],
    props: [
      {
        name: "label",
        type: "string",
        description: "Names the field; the buttons read Fewer / More.",
      },
      {
        name: "value",
        type: "number",
        description: "The starting value, 0 to 9999.",
      },
      {
        name: "...rest",
        type: "HTMLAttributes<HTMLSpanElement>",
        description: "On the root, e.g. data-*.",
      },
      {
        name: "className",
        type: "string",
        description: "Extra classes.",
      },
    ],
  },
  {
    slug: "table",
    name: "Table",
    summary:
      "Typed columns, 36px rows; a clickable row opens on Enter. Composed from parts, with a props shorthand.",
    imports: [
      "Table",
      "TableHeader",
      "TableBody",
      "TableFooter",
      "TableRow",
      "TableHead",
      "TableCell",
      "TableCaption",
    ],
    props: [
      {
        name: "Table parts (no columns)",
        type: "TableHeader, TableBody, TableFooter, TableRow, TableHead, TableCell, TableCaption",
        description:
          "Without columns, Table is shadcn's root and takes its parts; className on each (D-156).",
      },
      {
        name: "columns",
        type: "{ key, header, align?, mono?, render? }[]",
        description: "row[key] by default; render for anything else.",
      },
      {
        name: "rows",
        type: "Row[]",
        description: "The data.",
      },
      {
        name: "rowKey",
        type: "(row) => Key",
        description: "Identifies a row.",
      },
      {
        name: "onRowClick",
        type: "(row) => void",
        description: "Makes each row a focusable button: click, Enter or Space.",
      },
      {
        name: "empty",
        type: "ReactNode",
        default: '"Nothing to show"',
        description: "Shown when there is no row.",
      },
      {
        name: "label",
        type: "string",
        description: "Names the table when no heading does.",
      },
      {
        name: "className",
        type: "string",
        description: "Extra classes.",
      },
    ],
  },
  {
    slug: "command-palette",
    name: "Command palette",
    summary:
      "⌘K: search pages, records and actions, arrows and Enter to run. Composed from parts, with a props shorthand.",
    imports: [
      "CommandPalette",
      "CommandEmpty",
      "CommandGroup",
      "CommandInput",
      "CommandItem",
      "CommandList",
      "CommandSeparator",
      "CommandShortcut",
      "filterCommands",
    ],
    props: [
      {
        name: "Command parts",
        type: "CommandDialog, Command, CommandInput (end), CommandList, CommandGroup, CommandItem…",
        description:
          "CommandPalette is built from them: compose your own as shadcn's docs do (D-157).",
      },
      {
        name: "no groups",
        type: "CommandDialogProps",
        description:
          "Without groups, CommandPalette is the root of the Command parts, in a dialog (D-157).",
      },
      {
        name: "open / onOpenChange",
        type: "boolean / (open) => void",
        description: "Controlled.",
      },
      {
        name: "groups",
        type: "{ label, items: { id, label, icon?, glyph?, hint?, kbd?, keywords? }[] }[]",
        description: "The results, by group; filtered on label, hint and keywords.",
      },
      {
        name: "onSelect",
        type: "(id: string) => void",
        description: "The row run; then closes.",
      },
      {
        name: "placeholder",
        type: "string",
        default: '"Search or run a command…"',
        description: "In the field.",
      },
      {
        name: "shortcut",
        type: "string | string[]",
        default: '["⌘", "K"]',
        description: "The key that opens it, at the end of the field.",
      },
      {
        name: "emptyText",
        type: "(query) => ReactNode",
        description: "When nothing matches; No results for “…” by default.",
      },
    ],
  },
  {
    slug: "command",
    name: "Command",
    summary: "A search field over a list of rows: type to filter, arrows and Enter to run.",
    imports: [
      "Command",
      "CommandDialog",
      "CommandInput",
      "CommandList",
      "CommandEmpty",
      "CommandGroup",
      "CommandItem",
      "CommandSeparator",
      "CommandShortcut",
      "CommandPalette",
      "filterCommands",
    ],
    props: [
      {
        name: "shouldFilter (Command)",
        type: "boolean",
        default: "true",
        description: "false shows every row, whatever the query.",
      },
      {
        name: "heading (CommandGroup)",
        type: "ReactNode",
        description: "The mono heading above its rows; the group hides when none matches.",
      },
      {
        name: "value, onSelect, disabled, keywords (CommandItem)",
        type: "string, (value) => void, boolean, string[]",
        description: "value is the text of the row by default; keywords find it too.",
      },
      {
        name: "open, onOpenChange, title, description (CommandDialog)",
        type: "boolean, (open) => void, string, string",
        description: "The command in a dialog; title and description are read, not drawn.",
      },
    ],
  },
  {
    slug: "dialog",
    name: "Dialog",
    summary:
      "A modal window over the page, composed as in shadcn. Focus stays inside; Escape closes.",
    imports: [
      "Dialog",
      "DialogTrigger",
      "DialogContent",
      "DialogHeader",
      "DialogFooter",
      "DialogTitle",
      "DialogDescription",
      "DialogClose",
      "DialogPopup",
      "DialogViewport",
      "Modal",
      "ModalContent",
      "ModalHeader",
      "ModalContext",
      "ModalTitle",
      "ModalClose",
      "AlertDialog",
      "AlertDialogTrigger",
      "AlertDialogContent",
      "AlertDialogHeader",
      "AlertDialogFooter",
      "AlertDialogTitle",
      "AlertDialogDescription",
      "AlertDialogAction",
      "AlertDialogCancel",
    ],
    props: [
      {
        name: "Dialog",
        type: "open / defaultOpen / onOpenChange / modal",
        description:
          "The root. With title and onClose instead, the props-driven dialog (render it while open).",
      },
      {
        name: "DialogTrigger / DialogClose",
        type: "asChild?: boolean",
        description: "Open or close it; asChild draws your own element (a Button).",
      },
      {
        name: "DialogContent",
        type: "showCloseButton?: boolean",
        default: "true",
        description: "The box and its scrim, in a portal, with the close button in the corner.",
      },
      {
        name: "DialogHeader / DialogFooter",
        type: "HTMLAttributes<div>",
        description:
          "Title and description at the top; the buttons at the bottom right, main one last.",
      },
      {
        name: "className",
        type: "string",
        description: "Extra classes.",
      },
    ],
  },
  {
    slug: "alert-dialog",
    name: "Alert dialog",
    summary: "A modal that asks to confirm a destructive or irreversible action.",
    imports: [
      "AlertDialog",
      "AlertDialogTrigger",
      "AlertDialogContent",
      "AlertDialogHeader",
      "AlertDialogFooter",
      "AlertDialogTitle",
      "AlertDialogDescription",
      "AlertDialogAction",
      "AlertDialogCancel",
    ],
    props: [
      {
        name: "open / defaultOpen / onOpenChange (AlertDialog)",
        type: "boolean / boolean / (open) => void",
        description: "Controlled or not. A click outside does not close it; Escape cancels.",
      },
      {
        name: "AlertDialogAction",
        type: "button props, asChild",
        description: "The confirming button, in the primary look; closes the dialog.",
      },
      {
        name: "AlertDialogCancel",
        type: "button props, asChild",
        description: "The cancelling button, outlined; closes the dialog.",
      },
    ],
  },
  {
    slug: "sheet",
    name: "Sheet",
    summary:
      "A panel that slides in from an edge of the screen, over a scrim, as shadcn composes it.",
    imports: [
      "Sheet",
      "SheetTrigger",
      "SheetContent",
      "SheetHeader",
      "SheetFooter",
      "SheetTitle",
      "SheetDescription",
      "SheetClose",
    ],
    props: [
      {
        name: "side (SheetContent)",
        type: '"top" | "right" | "bottom" | "left"',
        default: '"right"',
        description: "The edge it slides in from.",
      },
      {
        name: "showCloseButton (SheetContent)",
        type: "boolean",
        default: "true",
        description: "The close button in the corner.",
      },
      {
        name: "asChild (SheetTrigger, SheetClose)",
        type: "boolean",
        description: "Draws your own element, a Button, as the trigger.",
      },
      {
        name: "open / defaultOpen / onOpenChange (Sheet)",
        type: "boolean / boolean / (open) => void",
        description: "Controlled or not. Focus is trapped; Escape closes it.",
      },
    ],
  },
  {
    slug: "popover",
    name: "Popover",
    summary:
      "A panel that opens from a button and holds anything. Built on Base UI. Composed from parts, with a props shorthand.",
    imports: [
      "Popover",
      "PopoverTrigger",
      "PopoverContent",
      "PopoverArrow",
      "PopoverTitle",
      "PopoverDescription",
      "PopoverClose",
    ],
    props: [
      {
        name: "Popover parts",
        type: "Popover (open / defaultOpen / onOpenChange), PopoverTrigger (asChild), PopoverContent (side, align, sideOffset, anchor), PopoverArrow, PopoverTitle, PopoverDescription, PopoverClose",
        description: "shadcn's composition: Popover without trigger is the root (D-156).",
      },
      {
        name: "trigger",
        type: "ReactElement",
        description: "The control that opens it: one element that takes a ref.",
      },
      {
        name: "label",
        type: "string",
        description: "Names the panel.",
      },
      {
        name: "title / description",
        type: "ReactNode",
        description: "A heading and one line inside.",
      },
      {
        name: "children",
        type: "ReactNode",
        description: "The content.",
      },
      {
        name: "open / defaultOpen / onOpenChange",
        type: "boolean / boolean / (open) => void",
        description: "Controlled or not.",
      },
      {
        name: "side / align",
        type: "top | bottom | left | right / start | center | end",
        default: "bottom / start",
        description: "Placement.",
      },
      {
        name: "width",
        type: "number",
        description: "px; the content's own by default.",
      },
      {
        name: "showClose",
        type: "boolean",
        default: "false",
        description: "A close button in the corner.",
      },
      {
        name: "modal",
        type: 'boolean | "trap-focus"',
        default: "false",
        description: "Lock the page, or keep Tab inside.",
      },
      {
        name: "className",
        type: "string",
        description: "Extra classes.",
      },
    ],
  },
  {
    slug: "empty-state",
    name: "Empty state",
    summary:
      "What a list shows with nothing in it, and what to do about it. Composed from parts, with a props shorthand.",
    imports: [
      "EmptyState",
      "EmptyStateActions",
      "EmptyStateDescription",
      "EmptyStateIcon",
      "EmptyStateTitle",
    ],
    props: [
      {
        name: "title",
        type: "ReactNode",
        description: "One line.",
      },
      {
        name: "description",
        type: "ReactNode",
        description: "The way out, links allowed.",
      },
      {
        name: "icon",
        type: "IconDefinition",
        description: "Above the title.",
      },
      {
        name: "variant",
        type: '"plain" | "hatch"',
        default: '"plain"',
        description: "A dashed frame, or the hatched field.",
      },
      {
        name: "action",
        type: "ReactNode",
        description: "The one thing to do.",
      },
      {
        name: "className",
        type: "string",
        description: "Extra classes.",
      },
    ],
  },
  {
    slug: "workspace",
    name: "Workspace shell",
    summary:
      "The frame an app of an organization fills the window with: the switcher lists the person's apps and leads back to the hub, the rail holds the app's places and the person's menu, the page sits in the raised panel.",
    imports: [
      "AccountMenu",
      "AppMark",
      "AppSwitcher",
      "NotificationBell",
      "NotificationList",
      "WorkspaceFoot",
      "WorkspacePanel",
      "WorkspaceShell",
      "WorkspaceTopBar",
    ],
    props: [
      { name: "switcher", type: "ReactNode", description: "The AppSwitcher on top of the rail." },
      { name: "nav", type: "WorkspaceNavSection[]", description: "The app's places, by section." },
      {
        name: "account",
        type: "ReactNode",
        description: "The WorkspaceFoot at the bottom: the AccountMenu (wide), then the bell.",
      },
      {
        name: "AppSwitcher place",
        type: "{ name, icon }",
        description: "A place that is not one of the apps: the person's account.",
      },
      {
        name: "WorkspaceApp waiting",
        type: "number",
        description: "What waits for the person in the app, on its mark.",
      },
      {
        name: "NotificationBell",
        type: "notifications, unread, up",
        description:
          "What happened, six at most, and the number of unread ones. `up` at the foot of a menu.",
      },
      {
        name: "AccountMenu theme, onThemeChange",
        type: '"light" | "dark"',
        description: "The choice of theme; none without onThemeChange.",
      },
      { name: "title, actions", type: "ReactNode", description: "The title bar of the panel." },
      {
        name: "link",
        type: "WorkspaceLink",
        description: "Draws the places' links (a router's link).",
      },
      { name: ".fg-ws-framed", type: "class", description: "A framed window instead of the page." },
    ],
  },
  {
    slug: "app-tiles",
    name: "App tiles",
    summary:
      "The person's apps on the hub's home: the mark of each on its grain, its name, the number of what waits. Up to six on a row, then rows of four, five or six; three on a phone.",
    imports: ["AppTiles", "Grain"],
    props: [
      { name: "apps", type: "AppTilesApp[]", description: "Eleven at most are drawn." },
      {
        name: "tone",
        type: '"grey" | "orange" | "green" | "blue" | "pink"',
        description: "The colour of an app's grain.",
      },
      { name: "allHref", type: "string", description: "The page of every app: the last tile." },
      { name: "loading", type: "boolean", description: "Grey tiles while the apps come." },
    ],
  },
  {
    slug: "app-view",
    name: "Page of an app",
    summary:
      "A list with its filters, its board and its side panel. One line at most on the screen, between the list and the panel; rows, groups and bars are told apart by space.",
    imports: [
      "Board",
      "DisplayButton",
      "EmptyView",
      "FilterButton",
      "FilterLine",
      "ListGroup",
      "ListRow",
      "NoteRow",
      "RowPick",
      "SidePanel",
    ],
    props: [
      {
        name: "ListRow",
        type: "title, start, children, onOpen",
        description: "Pickers before the title go in a RowPick; marks after it as children.",
      },
      {
        name: "ListRow current, open, selected",
        type: "boolean",
        description: "Under the cursor, in the side panel, ticked.",
      },
      {
        name: "FilterButton, FilterLine",
        type: "fields, value, onChange",
        description: "The menu in the bar, and the filters in use on their own line.",
      },
      {
        name: "DisplayButton",
        type: "value, groups, orders, marks, board",
        description: "Layout, group, order and the marks of a row.",
      },
      {
        name: "SidePanel",
        type: "bar, foot, onClose",
        description: "460px beside the list (in .fg-ap-main); the whole page on a phone.",
      },
      {
        name: "Board",
        type: "columns, card, onOpen, onMove",
        description: "Cards dragged with the mouse; columns that slide on a phone.",
      },
      {
        name: ".fg-ap-read, .fg-ap-page, .fg-ap-col",
        type: "class",
        description: "List and reader, text and properties, a page in one column.",
      },
    ],
  },
  {
    slug: "app-shell",
    name: "Application shell",
    summary:
      "Trame's shell: a navigation rail on the page ground, the content in a raised panel, a list grouped by status and the action bar of a selection. Tick rows or filter the view.",
    imports: [
      "Avatar",
      "AvatarGroup",
      "Badge",
      "Button",
      "Checkbox",
      "Count",
      "IconButton",
      "Pills",
      "PixelBar",
      "PriorityGlyph",
      "ProgressRing",
      "StatusGlyph",
    ],
    props: [
      {
        name: ".fg-app",
        type: "class",
        description: "The frame: the rail and the main panel side by side.",
      },
      {
        name: ".fg-side, .fg-ws",
        type: "class",
        description: "The navigation rail and its workspace line.",
      },
      {
        name: ".fg-nav-i, .fg-nav-l, .fg-nav-sub",
        type: "class",
        description:
          "A navigation item (fg-on or aria-current for the current one), a section label, a nested group.",
      },
      {
        name: ".fg-main, .fg-tb, .fg-tb-sub",
        type: "class",
        description: "The raised panel, its title bar and its view bar.",
      },
      {
        name: ".fg-list, .fg-grp-h, .fg-irow",
        type: "class",
        description:
          "The list, a sticky group header and an issue row (fg-sel when ticked); fg-irow-id, fg-irow-t and fg-irow-meta inside.",
      },
      {
        name: ".fg-selbar",
        type: "class",
        description: "The floating action bar of a selection; fg-off hides it.",
      },
      {
        name: ".fg-trial",
        type: "class",
        description: "The card at the foot of the rail, with a PixelBar.",
      },
    ],
  },
  {
    slug: "data-table",
    name: "Data table",
    summary:
      "Trame's data table: a saved view, sorting and filters as sentences, columns typed by an icon, a footer with totals. Click a header to sort, tick rows to see the sum follow the selection.",
    imports: [
      "Avatar",
      "Badge",
      "Button",
      "Checkbox",
      "Led",
      "Table",
      "TableBody",
      "TableCell",
      "TableFooter",
      "TableHead",
      "TableHeader",
      "TableRow",
    ],
    props: [
      {
        name: ".fg-frame",
        type: "class",
        description: "The raised panel that holds the bars and the table.",
      },
      { name: ".fg-tb, .fg-tb-sub", type: "class", description: "The title bar and the view bar." },
      {
        name: ".fg-fchip",
        type: "class",
        description:
          "A sort or a filter as a sentence, one segment per part (fg-op for the operator).",
      },
      {
        name: ".fg-th, .fg-cell",
        type: "class",
        description:
          "A header with its type icon, a cell with several pieces; th[data-sortable] and aria-sort show the sort.",
      },
      {
        name: "tr.fg-sel, .fg-num",
        type: "class",
        description: "A ticked row, a figure aligned right.",
      },
    ],
  },
  {
    slug: "kanban",
    name: "Kanban board",
    summary:
      "Trame's board: columns by status, compact cards. Drag a card from one column to another: the dotted slot follows the pointer and the counters update.",
    imports: [
      "Avatar",
      "Badge",
      "Button",
      "IconButton",
      "Pills",
      "PriorityGlyph",
      "Segmented",
      "StatusGlyph",
    ],
    props: [
      {
        name: ".fg-kb",
        type: "class",
        description: "The board: four columns and the hidden ones.",
      },
      {
        name: ".fg-kb-col, .fg-kb-h",
        type: "class",
        description: "A column (data-over while a card hovers it) and its header.",
      },
      {
        name: ".fg-kb-card",
        type: "class",
        description:
          "A card: fg-kb-card-top, fg-kb-card-t and fg-kb-card-meta inside; data-settle plays the landing.",
      },
      {
        name: ".fg-kb-ghost, .fg-kb-drop",
        type: "class",
        description:
          "The card in the hand and the pressed, dotted slot it will land in (--dh its height).",
      },
      {
        name: ".fg-kb-hidden",
        type: "class",
        description: "The hidden columns, as slabs with their count.",
      },
      { name: ".fg-badge-glyph", type: "class", description: "A badge that only holds a glyph." },
    ],
  },
  {
    slug: "ticket",
    name: "Ticket record",
    summary:
      "Trame's ticket page: editable title and description, sub-issues, an activity feed with the detail of changes, a comment box, a properties panel on the right. Click a sub-issue to move its status on, or post a comment.",
    imports: [
      "Avatar",
      "Badge",
      "Breadcrumb",
      "Button",
      "Chip",
      "IconButton",
      "PriorityGlyph",
      "Progress",
      "ProgressRing",
      "StatusGlyph",
    ],
    props: [
      {
        name: ".fg-tk, .fg-tk-body, .fg-tk-side",
        type: "class",
        description: "The two columns: the record and its properties.",
      },
      {
        name: ".fg-sub",
        type: "class",
        description: "A sub-issue row (a button; data-done greys its title).",
      },
      {
        name: ".fg-props, .fg-pbtn",
        type: "class",
        description: "The property list and a value that takes a fill under the pointer.",
      },
      {
        name: ".fg-tl, .fg-tl-i, .fg-tl-ic, .fg-diff",
        type: "class",
        description: "The activity thread, an event, its key and the detail of a change.",
      },
      {
        name: ".fg-composer",
        type: "class",
        description: "The comment box: a raised field and its bar.",
      },
      {
        name: ".fg-react",
        type: "class",
        description: "A reaction, down once pressed (aria-pressed).",
      },
    ],
  },
  {
    slug: "settings",
    name: "Settings",
    summary:
      "Trame's settings page: sections on the left, a centred reading column. Each line pairs a label, a help sentence and one control; the danger zone closes the page.",
    imports: ["Avatar", "Button", "Input", "InputGroup", "Select", "Switch"],
    props: [
      {
        name: ".fg-set, .fg-set-body, .fg-set-in",
        type: "class",
        description:
          "The frame, the raised panel and the reading column; the rail is .fg-side with .fg-nav-i.",
      },
      {
        name: ".fg-sect, .fg-rows, .fg-frow",
        type: "class",
        description: "A section, its slab of settings and a line (label, help, one control).",
      },
      {
        name: ".fg-frow-control, .fg-frow-control-wide",
        type: "class",
        description: "The width of a control in a line: 220 or 260 px.",
      },
    ],
  },
  {
    slug: "members",
    name: "Members and invitations",
    summary:
      "Trame's members page: search, tabs by kind of account, a role changed in the line. A pending invitation carries its own menu. The search and the tabs filter the list.",
    imports: [
      "Avatar",
      "Badge",
      "Button",
      "Count",
      "DropdownMenu",
      "IconButton",
      "Led",
      "SearchBox",
      "Table",
      "Tabs",
    ],
    props: [
      {
        name: ".fg-members, .fg-members-in",
        type: "class",
        description: "The frame and its centred column.",
      },
      {
        name: ".fg-members-who",
        type: "class",
        description: "A person: their name above, their address below.",
      },
      {
        name: ".fg-table-plain, .fg-table-bare",
        type: "class",
        description: "A table without column rules, laid straight on the block.",
      },
    ],
  },
  {
    slug: "plans",
    name: "Plans and usage",
    summary:
      "Trame's billing page: usage first, then the choice of plan. The current plan is framed in ink, without ribbon or colour; the period selector updates the price.",
    imports: ["Badge", "Button", "Progress", "Segmented"],
    props: [
      {
        name: ".fg-billing, .fg-billing-top",
        type: "class",
        description: "The page and its usage row.",
      },
      {
        name: ".fg-plans, .fg-plan",
        type: "class",
        description: "The three plans; fg-on frames the current one in ink.",
      },
      {
        name: ".fg-price, .fg-feat",
        type: "class",
        description: "The price and the list of features.",
      },
    ],
  },
  {
    slug: "generation",
    name: "Generation studio",
    summary:
      "Trame's studio: writing area on the left, settings on the right, a player at the bottom. Generated takes stack under the text with their waveform, dithered until played; the play keys move the wave on.",
    imports: [
      "Badge",
      "Breadcrumb",
      "Button",
      "Chip",
      "IconButton",
      "ProgressRing",
      "Slider",
      "Switch",
      "Tabs",
      "Waveform",
    ],
    props: [
      {
        name: ".fg-gen, .fg-gen-main, .fg-gen-text, .fg-gen-side",
        type: "class",
        description: "The two columns: the text with its voice tags (mark), the settings.",
      },
      {
        name: ".fg-take, .fg-play, .fg-player",
        type: "class",
        description: "A take, the ink play key, the player bar.",
      },
      { name: ".fg-model", type: "class", description: "A slab whose rim carries a slow glint." },
      {
        name: ".fg-orb",
        type: "class",
        description: "A voice: a dither pattern in its colour (with fg-c-*).",
      },
    ],
  },
  {
    slug: "inbox",
    name: "Inbox and empty state",
    summary:
      "Trame's inbox: two-line notifications, an ink dot for unread. The empty panel says what to do, it does not decorate. Open a notification to mark it read.",
    imports: ["Avatar", "Blueprint", "Button", "Count", "IconButton", "Kbd"],
    props: [
      {
        name: ".fg-inbox, .fg-inbox-l, .fg-inbox-list",
        type: "class",
        description: "The two panes and the list.",
      },
      {
        name: ".fg-ntf",
        type: "class",
        description:
          "A notification (a button): fg-on when open, data-read once read; fg-ntf-t, fg-ntf-s, fg-ntf-dot inside.",
      },
      {
        name: ".fg-bempty",
        type: "class",
        description: "The empty panel: a Blueprint, one sentence, one way out.",
      },
    ],
  },
  {
    slug: "sign-in",
    name: "Sign in and first launch",
    summary:
      "Trame's first screens: one decision per screen. Sign in offers SSO then the email link; the theme choice shows both renderings before confirming.",
    imports: ["Button", "Checkbox", "Field", "Input"],
    props: [
      {
        name: ".fg-duo, .fg-auth",
        type: "class",
        description: "Two screens side by side, a card per screen.",
      },
      { name: ".fg-or", type: "class", description: "The dotted 'or' between two ways in." },
      {
        name: ".fg-choice, .fg-mini",
        type: "class",
        description: "A choice between renderings, framed in ink when picked.",
      },
      { name: ".fg-auth-steps", type: "class", description: "The steps of the first launch." },
    ],
  },
  {
    slug: "dashboard",
    name: "Dashboard",
    summary:
      "Trame's dashboard: three figures, then the chart that explains them. The secondary series is dithered rather than coloured, readable in print and for colour blindness. Change the range: the bars slide to their new values.",
    imports: ["Badge", "Button", "Progress", "Segmented"],
    props: [
      {
        name: ".fg-dash, .fg-kpis, .fg-kpi",
        type: "class",
        description: "The page, the row of figures and a figure (fg-kpi-v its value).",
      },
      {
        name: ".fg-chart, .fg-chart-y, .fg-chart-p, .fg-chart-x",
        type: "class",
        description:
          "The chart: its scale, its bars (i, fg-b for the dithered series) and its periods.",
      },
      { name: ".fg-legend", type: "class", description: "The legend of the two series." },
    ],
  },
  {
    slug: "automation",
    name: "Automation",
    summary:
      "Trame's automation: a flow reads from top to bottom on a squared work plane. The links travelled turn green, the right panel sums up the runs. Run a trial to see the flow walked.",
    imports: ["Badge", "Button", "IconButton", "PriorityGlyph", "Switch"],
    props: [
      {
        name: ".fg-flow, .fg-flow-c, .fg-flow-s",
        type: "class",
        description: "The work plane and the runs panel.",
      },
      {
        name: ".fg-node, .fg-wire",
        type: "class",
        description: "A step (fg-on when current) and the link between two (fg-ok once travelled).",
      },
      {
        name: ".fg-stat4, .fg-run",
        type: "class",
        description: "The four figures and a run of the history.",
      },
    ],
  },
  {
    slug: "popovers-block",
    name: "Sharing, filters and rules",
    summary:
      "Three common floating panels from Trame, shown in place: invite and set access, add a filter, compose a when-then rule.",
    imports: [
      "Avatar",
      "Badge",
      "Button",
      "IconButton",
      "Input",
      "Kbd",
      "PriorityGlyph",
      "StatusGlyph",
      "Tabs",
    ],
    props: [
      {
        name: ".fg-float",
        type: "class",
        description: "A floating panel drawn in place, with the float relief.",
      },
      {
        name: ".fg-share, .fg-person",
        type: "class",
        description: "The share panel and a person with their access.",
      },
      {
        name: ".fg-fmenu, .fg-fmenu-i",
        type: "class",
        description: "The filter menu, its search line and its items.",
      },
      { name: ".fg-rule", type: "class", description: "A when-then rule." },
    ],
  },
  {
    slug: "document",
    name: "Document page",
    summary:
      "A narrow reading column, the properties under the title, plain content blocks and the insert menu that a slash opens.",
    imports: [
      "Alert",
      "Avatar",
      "Badge",
      "Breadcrumb",
      "Button",
      "Checkbox",
      "Chip",
      "Icon",
      "IconButton",
      "Kbd",
    ],
    props: [
      { name: "fg-doc", type: "class", description: "The reading column, 660px wide, centred." },
      { name: "fg-doc-ico", type: "class", description: "The page icon: a dithered ink key." },
      { name: "fg-doc-title", type: "class", description: "The page title, 28px bold." },
      { name: "fg-doc-h", type: "class", description: "A section heading in the page." },
      {
        name: "fg-doc-slash",
        type: "class",
        description:
          "The line where a slash opens the insert menu, with its blinking caret (fg-caret).",
      },
      {
        name: "fg-fmenu-r",
        type: "class",
        description: "The hint or shortcut at the end of a menu row.",
      },
    ],
  },
  {
    slug: "company-record",
    name: "Company record",
    summary:
      "An identity header, tabs that change the content, highlights in cards and a details panel.",
    imports: [
      "Avatar",
      "Badge",
      "Breadcrumb",
      "Button",
      "Chip",
      "Count",
      "Icon",
      "IconButton",
      "Led",
      "Table",
      "Tabs",
    ],
    props: [
      {
        name: "fg-rec-g",
        type: "class",
        description: "The grid: the record, then the 264px details panel (fg-tk-side).",
      },
      {
        name: "fg-rec-main",
        type: "class",
        description: "The record column: identity, tabs, panel.",
      },
      {
        name: "fg-rec-id",
        type: "class",
        description: "The identity row: square avatar, name, badges at the end.",
      },
      {
        name: "fg-hl",
        type: "class",
        description:
          "Four highlight cards (fg-slab), a muted label (fg-hl-l) over a bold value (fg-hl-v).",
      },
      {
        name: "fg-panel",
        type: "class",
        description: "The content of a tab; it rises in when the tab changes.",
      },
      { name: "fg-note", type: "class", description: "A note card in the Notes tab." },
    ],
  },
  {
    slug: "roadmap",
    name: "Roadmap",
    summary:
      "One row per project; the bar shows its span and its dithered part what is left to do. The selector changes the time scale.",
    imports: ["Avatar", "Badge", "Button", "Icon", "Segmented"],
    props: [
      {
        name: "fg-road",
        type: "class",
        description: "The frame; --fg-z zooms the scale (1 a half year, 2 a quarter).",
      },
      {
        name: "fg-road-r",
        type: "class",
        description: "A row: the 240px label, then the timeline (fg-road-t).",
      },
      { name: "fg-road-m", type: "class", description: "The month header of the timeline." },
      {
        name: "fg-road-bar",
        type: "class",
        description:
          "A project bar; --s and --e its start and end in percent, --p the part done. fg-ghost for a planned one.",
      },
      {
        name: "fg-road-now",
        type: "class",
        description: "The dotted line of today, with its pixel label.",
      },
    ],
  },
  {
    slug: "assistant",
    name: "Assistant",
    summary:
      "A conversation, a structured answer with actions, suggestions in one click; the wait reads in a shimmering text.",
    imports: ["Avatar", "Badge", "Button", "Icon", "IconButton", "PixelLoader", "PriorityGlyph"],
    props: [
      { name: "fg-chat", type: "class", description: "The frame of the conversation, 540px high." },
      {
        name: "fg-chat-l",
        type: "class",
        description: "The list of messages; it scrolls and is announced politely.",
      },
      {
        name: "fg-msg",
        type: "class",
        description:
          "A message: the assistant's key (fg-bot) and its answer; fg-me for the person's, a raised bubble on the right.",
      },
      {
        name: "fg-think",
        type: "class",
        description: "The wait: a pixel loader and a shimmering text (fg-shim).",
      },
      {
        name: "fg-chat-s",
        type: "class",
        description: "The suggestions, outline badges that send in one click.",
      },
    ],
  },
  {
    slug: "onboarding",
    name: "Onboarding",
    summary:
      "Four screens, one decision per screen, going back always possible. The buttons move the flow forward.",
    imports: [
      "Blueprint",
      "Button",
      "Checkbox",
      "Field",
      "Icon",
      "Input",
      "InputGroup",
      "Kbd",
      "StepsBar",
      "Textarea",
    ],
    props: [
      {
        name: "fg-wiz",
        type: "class",
        description: "The card of the flow, 540px wide, the steps bar on top.",
      },
      {
        name: "fg-wiz-b",
        type: "class",
        description: "The body: one screen (fg-wiz-p) at a time; it rises in.",
      },
      {
        name: "fg-opts",
        type: "class",
        description:
          "Options as raised cards: a pixel icon, a name, a line of help; the checked one framed in ink.",
      },
      { name: "fg-foot", type: "class", description: "The footer: back, where you are, continue." },
    ],
  },
  {
    slug: "csv-import",
    name: "CSV import",
    summary:
      "Each column of the file shows a sample and the proposed property. Untick a row to leave it out: the count follows.",
    imports: [
      "Button",
      "Checkbox",
      "Chip",
      "Icon",
      "PixelBar",
      "PixelLoader",
      "Select",
      "Table",
      "Toaster",
    ],
    props: [
      { name: "fg-import", type: "class", description: "The frame of the import." },
      {
        name: "fg-off",
        type: "class",
        description: "A row left out: faint, its sample struck through, its select disabled.",
      },
      { name: "fg-foot", type: "class", description: "The footer: the count, back, import." },
    ],
  },
  {
    slug: "voice-library",
    name: "Voice library",
    summary:
      "Filters as pills, listening in the row, adding without leaving the list. Filters, playback and adding all respond.",
    imports: ["Badge", "Blueprint", "Button", "Icon", "Pills", "SearchBox", "Waveform"],
    props: [
      { name: "fg-vlist", type: "class", description: "The list of voices." },
      {
        name: "fg-vrow",
        type: "class",
        description:
          "A voice: play key (fg-play), orb (fg-orb with a hue, one dither each), name and line, waveform, tags, add.",
      },
      {
        name: "fg-bempty",
        type: "class",
        description: "What the list shows when no voice matches.",
      },
    ],
  },
  {
    slug: "integrations",
    name: "Integrations",
    summary:
      "One card per service: what it brings, its state, one action. Connecting waits before it confirms.",
    imports: ["Button", "Icon", "PixelLoader", "Toaster"],
    props: [
      { name: "fg-integ", type: "class", description: "The grid of cards, three per row." },
      { name: "fg-tile-i", type: "class", description: "The raised tile of a service's icon." },
      {
        name: "fg-ledtext",
        type: "class",
        description:
          "The state in pixel capitals after a square in its colour (fg-c-green when connected).",
      },
    ],
  },
  {
    slug: "notification-preferences",
    name: "Notification preferences",
    summary:
      "A grid of events by channels. The header box ticks its whole column and turns partial when the column is mixed.",
    imports: ["Button", "Checkbox", "Switch", "Table"],
    props: [
      {
        name: "fg-matrix",
        type: "class",
        description: "The table of events by channels, channels 116px wide.",
      },
      {
        name: "fg-foot",
        type: "class",
        description: "The footer: the digest switch, reset, save.",
      },
    ],
  },
  {
    slug: "page-states",
    name: "Page states",
    summary:
      "Not found, no result, all done: a blueprint scene, one sentence that says what is going on and one action to get out of it.",
    imports: ["Blueprint", "Button"],
    props: [
      { name: "fg-states", type: "class", description: "The three states side by side." },
      {
        name: "fg-bempty",
        type: "class",
        description: "A state: a blueprint scene, a bold line, a sentence, an action.",
      },
    ],
  },
  {
    slug: "dialogs-block",
    name: "Dialogs",
    summary:
      "Quick creation: a title, a description, properties as chips. Destructive confirmation: the consequence is written, the button stays off until the name is typed.",
    imports: [
      "Avatar",
      "Button",
      "Checkbox",
      "Chip",
      "Field",
      "Icon",
      "IconButton",
      "Input",
      "Led",
      "PriorityGlyph",
      "StatusGlyph",
      "Switch",
      "Toaster",
    ],
    props: [
      {
        name: "fg-backdrop",
        type: "class",
        description:
          "A page behind (fg-faux lines) under a dithered scrim (fg-scrim), the dialog on top.",
      },
      {
        name: "fg-modal",
        type: "class",
        description:
          "The quick creation: header (fg-modal-h), title and description fields (fg-modal-title, fg-modal-desc), properties, footer (fg-foot).",
      },
      {
        name: "fg-confirm",
        type: "class",
        description: "The destructive confirmation, 360px wide.",
      },
    ],
  },
  {
    slug: "timeline",
    name: "Timeline",
    summary:
      "The steps of a process down the page: a square node per step, a solid rule where the run went, a dotted one where it has yet to go. Steps that run at once sit side by side.",
    imports: ["Timeline", "TimelineItem", "TimelineLanes", "TimelineLane", "TimelinePips"],
    props: [
      {
        name: "state",
        type: '"done" | "current" | "todo" | "declined" | "skipped"',
        description:
          "Where the step stands (TimelineItem, TimelineLane): done in ink, current with the stud, declined in red, skipped dithered.",
      },
      { name: "title", type: "ReactNode", description: "The name of the step." },
      {
        name: "meta",
        type: "ReactNode",
        description: "Small things on the title line: a rule, a due date (TimelineItem).",
      },
      { name: "compact", type: "boolean", description: "Tighter steps (Timeline)." },
      {
        name: "states",
        type: "TimelineState[]",
        description: "TimelinePips: the whole run in a row of a list, one short bar per step.",
      },
    ],
  },
  {
    slug: "log-view",
    name: "Log view",
    summary:
      "The output of a run: numbered lines in mono, the time beside each, warnings and errors washed, the words searched marked.",
    imports: ["LogView"],
    props: [
      {
        name: "lines",
        type: "LogLine[]",
        description: 'Each line: text, and an optional time and level ("info", "warn", "error").',
      },
      {
        name: "start",
        type: "number",
        default: "1",
        description: "The number of the first line, so that a part of a log keeps its numbers.",
      },
      { name: "query", type: "string", description: "Words to mark in each line, case ignored." },
      { name: "empty", type: "ReactNode", description: "Said when there is no line." },
    ],
  },
  {
    slug: "outline-rail",
    name: "Outline rail",
    summary:
      "The contents of a long page kept in its margin: a dash per heading, the one being read in ink. Pointed at, it opens into the list.",
    imports: ["OutlineRail", "useReadingHeading"],
    props: [
      {
        name: "headings",
        type: "OutlineHeading[]",
        description: "id, label and level (1 or 2) of each heading.",
      },
      {
        name: "active",
        type: "string",
        description:
          "The id of the heading being read. useReadingHeading(ids, scrollRoot) follows the scroll for it.",
      },
      {
        name: "onSelect",
        type: "(id: string) => void",
        description: "Called with the heading chosen; without it the heading scrolls into view.",
      },
    ],
  },
  {
    slug: "approval",
    name: "Approval",
    summary:
      "A request, its facts and the circuit of its approvals. The decision bar stays at the bottom; declining or sending back asks for a reason in the bar itself.",
    imports: ["Avatar", "Badge", "Button", "DropdownMenu", "Textarea", "Timeline", "Toaster"],
    props: [
      { name: "fg-approval", type: "class", description: "The request: header, facts, circuit." },
      {
        name: "fg-approval-facts",
        type: "class",
        description: "The facts, a label column and a value column.",
      },
      {
        name: "fg-decide",
        type: "class",
        description:
          "The decision bar, a floating slab held at the bottom (fg-decide-ask while a reason is typed, fg-decide-done once decided).",
      },
    ],
  },
  {
    slug: "log-explorer",
    name: "Log explorer",
    summary:
      "Fields with the count of each value, filters as chips in the query, a histogram stacked by level where a click zooms into a slice, lines that open into their fields.",
    imports: ["Checkbox", "Icon", "IconButton"],
    props: [
      {
        name: "fg-logs",
        type: "class",
        description: "The explorer: fields on the left, the rest on the right.",
      },
      {
        name: "fg-logs-q",
        type: "class",
        description: "The query bar, its filters as chips (fg-logs-chip).",
      },
      {
        name: "fg-logs-bars",
        type: "class",
        description: "The histogram: one button per slice, its levels stacked (data-level).",
      },
      {
        name: "fg-logs-row",
        type: "class",
        description: "A line; open, its fields (fg-logs-kv) each with a filter button.",
      },
    ],
  },
  {
    slug: "build-run",
    name: "Build run",
    summary:
      "The phases of a run with their durations. The running phase holds a pixel loader, a failed one opens on the line that broke.",
    imports: ["Badge", "Button", "LogView", "PixelLoader", "Segmented", "TimelinePips"],
    props: [
      { name: "fg-build", type: "class", description: "The run: header, phases, footer." },
      {
        name: "fg-build-phase",
        type: "class",
        description: "A phase (data-state as in Timeline), open onto its LogView.",
      },
    ],
  },
  {
    slug: "support-conversation",
    name: "Support conversation",
    summary:
      "The queue grouped by urgency with the time left to answer, the thread where the customer, our replies, notes and events read apart, a composer that turns amber for a note.",
    imports: ["Avatar", "Badge", "Button", "Icon", "Segmented", "Textarea"],
    props: [
      {
        name: "fg-support",
        type: "class",
        description: "The queue on the left, the thread on the right.",
      },
      {
        name: "fg-due",
        type: "class",
        description: 'The time left to answer; data-state "soon" in amber, "late" in red.',
      },
      {
        name: "fg-support-msg",
        type: "class",
        description: 'A message; data-kind "in", "out" or "note". fg-support-event for an event.',
      },
      {
        name: "fg-support-compose",
        type: "class",
        description: 'The composer; data-mode="note" for an internal note.',
      },
    ],
  },
  {
    slug: "team-availability",
    name: "Team availability",
    summary:
      "A line per person, a column per day. Weekends and holidays dithered, today in an ink key, days of the same kind joined into one bar. A colleague only reads Away.",
    imports: ["Avatar", "Segmented"],
    props: [
      { name: "fg-avail", type: "class", description: "The calendar of a team." },
      {
        name: "data-kind",
        type: '"leave" | "rtt" | "sick" | "remote" | "away" | "holiday"',
        description: "The kind of a day's bar; data-from and data-to round the ends of a run.",
      },
    ],
  },
  {
    slug: "permission-consent",
    name: "Permission consent",
    summary:
      "Before installing an app: who made it and whether that was checked, then each permission with its level. For an unverified app, sensitive ones are ticked by hand and system ones are never given.",
    imports: ["Badge", "Button", "Checkbox", "Segmented", "Toaster"],
    props: [
      { name: "fg-consent", type: "class", description: "The sheet, over a page (fg-backdrop)." },
      {
        name: "fg-consent-trust",
        type: "class",
        description: 'Who made it; data-trust="unverified" in amber.',
      },
      {
        name: "fg-consent-perms",
        type: "class",
        description: "The permissions; data-refused on one that is never given.",
      },
    ],
  },
  {
    slug: "stats",
    name: "Stats",
    summary:
      "Figures that sum up a period. Metric tabs switch the chart under them; tiles carry a sparkline of pixel columns; usage reads against what the plan includes. Hover a day: the figures show it in place of the total, and come back when the pointer leaves.",
    imports: ["Badge", "Progress", "ProgressRing", "PixelBar", "Segmented", "Tooltip"],
    props: [
      {
        name: ".fg-stats, .fg-stat-v, .fg-stat-when",
        type: "class",
        description:
          "The block, a figure, and the period it covers in pixel capitals (data-live while it names a hovered day).",
      },
      {
        name: ".fg-mtabs, .fg-mtab",
        type: "class",
        description:
          "Figures as the tabs of a chart (role tablist): the picked one is raised with an ink rule at its foot.",
      },
      {
        name: ".fg-tiles, .fg-tile-s, .fg-spark",
        type: "class",
        description:
          "Tiles and their sparkline: one column per day, data-on on the hovered one, fg-spark-sm for a line of a table.",
      },
      {
        name: ".fg-usage-h, .fg-usage, .fg-usage-total",
        type: "class",
        description: "Usage: what the plan includes, a table of resources, the totals.",
      },
    ],
  },
  {
    slug: "charts",
    name: "Charts",
    summary:
      "An area over time with the previous period dotted, stacked columns whose legend hides a series, a ranked list of bars, a year of activity in pixel squares. Series differ by ink, dither, hatching and outline rather than colour. Points are squares, the crosshair is dotted, and a chart that waits shows a pixel loader.",
    imports: ["Button", "Pills", "PixelLoader", "Segmented", "Switch"],
    props: [
      {
        name: ".fg-plot, .fg-plot-y, .fg-plot-area, .fg-plot-x",
        type: "class",
        description:
          "A plot drawn as an SVG at its real size (a dither cell is two real pixels): scale, area, periods.",
      },
      {
        name: ".fg-plot-line, .fg-plot-line-b, .fg-plot-pt, .fg-plot-cross, .fg-plot-wait",
        type: "class",
        description:
          "The main and the dotted line, a square point, the crosshair, and the wash over a plot that waits.",
      },
      {
        name: ".fg-tip, .fg-tip-h, .fg-tip-r",
        type: "class",
        description:
          "The tooltip: a floating card, its heading in pixel capitals, one row per series.",
      },
      {
        name: ".fg-key, .fg-key-b, .fg-key-c, .fg-key-d",
        type: "class",
        description:
          "The key of a series: ink, dithered, hatched, outlined (fg-key-line and fg-key-dash for lines).",
      },
      {
        name: ".fg-cols, .fg-seg-a … .fg-seg-d, .fg-legend-key",
        type: "class",
        description:
          "Stacked columns, their four fills, and a legend key that toggles its series (aria-pressed).",
      },
      {
        name: ".fg-barlist, .fg-bar, .fg-pct",
        type: "class",
        description: "A ranked list: a bar behind each label, the share shown on hover.",
      },
      {
        name: ".fg-heat, .fg-heat-grid",
        type: "class",
        description:
          "A year of activity: one square per day, data-l from 0 (empty socket) to 4 (ink).",
      },
    ],
  },
  {
    slug: "files",
    name: "Files",
    summary:
      "A file browser whose picked row opens a details panel, an upload queue that walks each file to done, storage by kind of file, and attachments under a record. A file is a raised tile with its kind in pixel capitals.",
    imports: [
      "Avatar",
      "Button",
      "Checkbox",
      "FileInput",
      "IconButton",
      "Menu",
      "PixelBar",
      "PixelLoader",
      "SearchBox",
      "Segmented",
      "Toaster",
    ],
    props: [
      {
        name: ".fg-ftype",
        type: "class",
        description:
          "The tile of a file: a raised square, its kind in pixel capitals (fg-ftype-lg in a preview).",
      },
      {
        name: ".fg-files, .fg-ftable, .fg-fpanel",
        type: "class",
        description:
          "The browser: the list (or fg-fgrid for cards) and the details panel on the right.",
      },
      {
        name: ".fg-upl, .fg-upl-row",
        type: "class",
        description: "The upload queue: one row per file, its progress, its state, its action.",
      },
      {
        name: ".fg-store, .fg-store-bar",
        type: "class",
        description:
          "Storage by kind: one bar split in fills, a legend that lights its part on hover.",
      },
      {
        name: ".fg-att, .fg-att-card",
        type: "class",
        description: "Attachments: cards whose actions rise on hover or focus.",
      },
    ],
  },
];

// The two groups of the gallery, in the order of the Trame gallery (catalog.ts).

const inOrder = (specs: ReadonlyArray<Spec>): Atom[] =>
  specs.flatMap((s) => s.entries).flatMap((slug) => entries.filter((e) => e.slug === slug));

/** The primitives: the basic parts, standalone. */
export const atoms: ReadonlyArray<Atom> = inOrder(primitiveSpecs);
/** The blocks: assemblies of the primitives. */
export const blocks: ReadonlyArray<Atom> = inOrder(blockSpecs);
