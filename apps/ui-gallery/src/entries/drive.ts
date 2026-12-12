/* Blocks of the "drive" group: folders, files, uploads, sharing, after the Drive prototype. */
import type { Atom, PropRow } from "../types";

const className: PropRow = { name: "className", type: "string", description: "Extra classes." };
const kind: PropRow = {
  name: "kind",
  type: "FileKind",
  default: "fileKindOf(name)",
  description: "folder, pdf, image, sheet, doc, text, slides, video, audio, archive, code, other.",
};

/** Gallery pages of the "drive" blocks, in order. */
export const entries: ReadonlyArray<Atom> = [
  {
    slug: "file-browser",
    name: "File browser",
    summary:
      "A folder's files as rows or cards: click, ⇧ and ⌘ ranges, lasso, keys, right click, drag onto folders.",
    imports: [
      "FileBrowser",
      "useActions",
      "FileBrowserHeader",
      "FileBrowserRow",
      "FileBrowserTiles",
      "FileBrowserCards",
      "FileBrowserEmpty",
      "FileBrowserLasso",
    ],
    props: [
      {
        name: "Parts",
        type: "FileBrowser > FileBrowserHeader, FileBrowserRow, FileBrowserTiles > FileBrowserTile, FileBrowserCards > FileBrowserCard, FileBrowserEmpty, FileBrowserLasso",
        description:
          "Without children the root draws the layout from `items`. With children they are the parts above; each takes `className`, `...rest` and carries a `data-slot`. `useFileBrowser()` gives a part of your own the items and helpers.",
      },
      {
        name: "items",
        type: "{ id, name, kind?, size?, modified?, owner?, starred?, shared?, locked?, thumbnail?, icon? }[]",
        description:
          "kind: folder for a folder, else found from the name. modified: YYYY-MM-DD HH:mm. locked: no drag, no drop, no rename.",
      },
      {
        name: "layout",
        type: `"list" | "grid"`,
        default: `"list"`,
        description: "Dense rows with columns, or folder tiles and file cards with a thumbnail.",
      },
      {
        name: "selected / defaultSelected / onSelectedChange",
        type: "string[]",
        description:
          "The selection. Click, ⇧ click, ⌘ click, a lasso from the empty space, ⇧ arrows, ⌘A, Escape.",
      },
      { name: "onOpen", type: "(id) => void", description: "A double click or Enter." },
      {
        name: "menu / onAction",
        type: "(ids) => ActionMenuEntry[]; (actionId, ids) => void",
        description:
          "The actions of the selection, behind a right click, the ⋯ of a row and Shift+F10. Give useActions(…).menu.",
      },
      {
        name: "onMove / canDrop",
        type: "(ids, folderId) => void; (folderId, ids) => boolean",
        description: "Items dragged onto a folder. Without onMove, nothing drags.",
      },
      {
        name: "onDropFiles",
        type: "(files, folderId | null) => void",
        description: "Files from the computer, on a folder or on the list (null).",
      },
      {
        name: "onRename / renaming / onRenamingChange",
        type: "(id, name) => void; string | null",
        description: "A name edited in place: F2, or renaming set from a Rename action.",
      },
      { name: "onDelete", type: "(ids) => void", description: "Delete or Backspace." },
      {
        name: "sort / defaultSort / onSortChange",
        type: `{ key: "name" | "owner" | "modified" | "size", direction }`,
        default: "name, ascending",
        description: "Folders always come first. sortable={false} keeps the given order.",
      },
      {
        name: "columns / columnLabels",
        type: `("owner" | "modified" | "size")[]; Partial<Record<key, string>>`,
        default: "all three",
        description: 'The columns after the name, and other headers: { owner: "Shared by" }.',
      },
      {
        name: "today / formatDate",
        type: "string; (value) => string",
        description: "Today shows the time; this year leaves out the year.",
      },
      { name: "lasso", type: "boolean", default: "true", description: "The rectangle selection." },
      { name: "empty", type: "ReactNode", description: "Shown when there is no item." },
      className,
    ],
  },
  {
    slug: "selection-bar",
    name: "Selection bar",
    summary:
      "“3 selected”, the × that clears, the actions as buttons and the rest behind ⋯. Composed from parts, with an `actions` props shorthand.",
    imports: [
      "SelectionBarRoot",
      "SelectionBarClear",
      "SelectionBarCount",
      "SelectionBarSeparator",
      "SelectionBarActions",
      "SelectionBar",
      "useActions",
    ],
    props: [
      {
        name: "SelectionBarRoot",
        type: "{ count, onClear, render? } & div props",
        description:
          "A toolbar named “Selection”, drawn while `count` is 1 or more. `SelectionBar` is the props shorthand of this root, built from `actions`. Escape inside it calls `onClear`.",
      },
      {
        name: "SelectionBarClear",
        type: "{ label?, asChild? } & button props",
        description:
          "The × that calls `onClear`. `asChild` gives the click to your own button; `preventDefault()` in `onClick` skips the clear.",
      },
      {
        name: "SelectionBarCount",
        type: "{ render? } & b props",
        description:
          "“3 selected”, announced politely as it changes. Give children to write something else (“3 files”).",
      },
      {
        name: "SelectionBarSeparator",
        type: "span",
        description: "The thin rule between the count and the actions.",
      },
      {
        name: "SelectionBarActions",
        type: "{ actions, onAction?, inline?, iconOnly? }",
        description:
          "The screen's actions (`useActions`): the first `inline` (4) as buttons, the rest behind ⋯, the destructive ones in the danger colour; an action with `actions` opens a menu. `iconOnly` lists ids drawn as an icon.",
      },
      { name: "count", type: "number", description: "How many are selected; nothing at 0." },
      { name: "onClear", type: "() => void", description: "The × and Escape." },
      {
        name: "actions",
        type: "Action[]",
        description: "The same list as useActions: run, icon, danger, disabled, sub-actions.",
      },
      {
        name: "inline",
        type: "number",
        default: "4",
        description: "How many actions show as buttons before the ⋯.",
      },
      {
        name: "iconOnly",
        type: "string[]",
        description: "Ids of the actions drawn as an icon alone, the label as a tooltip.",
      },
      { name: "onAction", type: "(id) => void", description: "After the action's own run." },
      className,
    ],
  },
  {
    slug: "upload-queue",
    name: "Upload queue",
    summary: "Each file uploading: progress in blocks, cancel, retry, minimise; the total sent.",
    imports: [
      "UploadQueue",
      "uploadSummary",
      "UploadQueueHeader",
      "UploadQueueList",
      "UploadQueueRow",
      "UploadQueueFooter",
    ],
    props: [
      {
        name: "Parts",
        type: "UploadQueue > UploadQueueHeader, UploadQueueList > UploadQueueRow, UploadQueueFooter",
        description:
          "Without children the header, the rows and the foot are drawn; `UploadQueueRow` takes the `item`.",
      },
      {
        name: "items",
        type: `{ id, name, size?, progress, status, error? }[]`,
        description: `progress from 0 to 1; status queued, uploading, done, failed or cancelled.`,
      },
      {
        name: "onCancel / onRetry / onCancelAll / onClear",
        type: "(id) => void; () => void",
        description: "Each button shows only when it is given and applies.",
      },
      { name: "onOpen", type: "(id) => void", description: "A done file's name is a button." },
      {
        name: "minimized / defaultMinimized / onMinimizedChange",
        type: "boolean",
        description: "Folded to its header.",
      },
      { name: "footer", type: "ReactNode", description: "Where the files go." },
      {
        name: "placement",
        type: `"inline" | "corner"`,
        default: `"inline"`,
        description: "In the flow, or fixed at the bottom right of the window.",
      },
      className,
    ],
  },
  {
    slug: "file-type-mark",
    name: "File type mark",
    summary: "The square pixel mark of a file's kind, found from its name, and sizes for people.",
    imports: ["FileTypeMark", "fileKindOf", "formatBytes", "FILE_KINDS"],
    props: [
      kind,
      { name: "icon", type: "IconDefinition", description: "Another icon: a team drive, an app." },
      { name: "tone", type: "string", description: "Another colour, a token." },
      {
        name: "size",
        type: `"sm" | "lg" | "xl"`,
        default: `"sm"`,
        description: "22px in a row, 40px in a header, 64px unframed on a preview.",
      },
      { name: "label", type: "string", description: "Names it; decorative otherwise." },
      className,
    ],
  },
];
