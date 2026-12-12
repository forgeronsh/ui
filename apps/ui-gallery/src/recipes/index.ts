// The reference recipes (UI-37, UI-38): thin screens written on the primitives only, to copy and
// bend. A recipe is not an export of the package: it lives here, in the gallery. Each file stays
// under 150 lines and imports `@forgeron/ui` and nothing else of the repository.

export interface Recipe {
  slug: string;
  name: string;
  summary: string;
}

export const recipes: ReadonlyArray<Recipe> = [
  {
    slug: "tasks-list",
    name: "Tasks list",
    summary: "A panel of rows with a status glyph to tick, a due date and an urgent badge.",
  },
  {
    slug: "helpdesk-queue",
    name: "Helpdesk queue",
    summary: "Requests filtered by state, one picked, with who asked and how long ago.",
  },
  {
    slug: "record-screen",
    name: "Record screen",
    summary: "A record with its fields on one side and its history on the other.",
  },
  {
    slug: "approval-chain",
    name: "Approval chain",
    summary: "Who signs in which order, where it stands, approve or reject at your turn.",
  },
  {
    slug: "form",
    name: "Form",
    summary: "Labelled fields with a hint and an error, a choice, a switch, a submit.",
  },
  {
    slug: "file-browser",
    name: "File browser",
    summary: "A path, folders first, a size per file, open a folder or select a file.",
  },
  {
    slug: "calendar",
    name: "Calendar",
    summary: "Pick a day, read what is planned on it.",
  },
  {
    slug: "settings-page",
    name: "Settings page",
    summary: "Groups of rows with a label and a control, and a line that says it is saved.",
  },
  {
    slug: "inbox",
    name: "Inbox",
    summary: "A list with unread marks and the opened message beside it.",
  },
];
