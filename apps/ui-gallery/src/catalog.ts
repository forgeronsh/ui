// The table of contents of the gallery: the specs of the Trame gallery (apps/trame-gallery), in its
// order, with its words in English. Each spec shows the examples of the entries it lists
// (`src/examples/<slug>/`); a spec with no entry yet is left out of the page until its part is ported.

export interface Spec {
  /** The anchor, Trame's (`p-boutons` becomes `p-buttons`). */
  id: string;
  title: string;
  summary: string;
  /** Where the design comes from. */
  reference?: string;
  /** The gallery entries shown in the spec, in order: their examples, and a link to their page. */
  entries: ReadonlyArray<string>;
}

export const primitives: ReadonlyArray<Spec> = [
  {
    id: "p-buttons",
    title: "Buttons",
    summary:
      "Blue carries the action that validates, one per screen; red deletes. A button has a thin outline and a darker line inside its bottom edge, which turns over when pressed.",
    reference: "Ref. ElevenLabs, Linear",
    entries: ["button", "icon-button"],
  },
  {
    id: "p-fields",
    title: "Text fields",
    summary: "A firm outline, a focus ring in washed ink. The error message says what to fix.",
    reference: "Ref. Attio, Linear",
    entries: ["input", "field", "input-group", "search-box"],
  },
  {
    id: "p-select",
    title: "Select and dropdown list",
    summary:
      "The trigger looks like a field. The list filters from the first keystroke and ticks the current value.",
    reference: "Ref. Linear, Notion",
    entries: ["select", "combobox", "native-select"],
  },
  {
    id: "p-choices",
    title: "Checkboxes, radios, switches",
    summary:
      "A four-pixel tick in a filled box, a square radio socket with its stud. A square switch whose off track is dithered.",
    entries: ["checkbox", "radio", "switch"],
  },
  {
    id: "p-tabs",
    title: "Tabs and segmented control",
    summary:
      "Tabs to change content, pills to filter a view, segments for an exclusive choice. What is chosen sits on a grey ground.",
    reference: "Ref. Attio, Linear, ElevenLabs",
    entries: ["tabs", "pills", "segmented", "toggle-group", "toggle"],
  },
  {
    id: "p-slider",
    title: "Slider",
    summary:
      "The travelled part is solid, the rest is dithered. Both ends are named, not numbered.",
    reference: "Ref. ElevenLabs",
    entries: ["slider"],
  },
  {
    id: "p-labels",
    title: "Labels and counters",
    summary:
      "A tinted label to sort, a bordered pill for ticket labels, a counter for volumes. All of them are flat: a wash of their own tint, nothing to press.",
    reference: "Ref. Notion, Attio, Linear",
    entries: ["badge", "tag", "chip", "count"],
  },
  {
    id: "p-status",
    title: "Status",
    summary:
      "Six states readable without colour: the fill of the glyph follows the progress. All of them come from the pixel icon set.",
    reference: "Ref. Linear",
    entries: ["status", "status-picker"],
  },
  {
    id: "p-priority",
    title: "Priority",
    summary:
      "Signal bars for the scale, a filled square for urgent. The picker takes the number keys.",
    reference: "Ref. Linear",
    entries: ["priority-picker"],
  },
  {
    id: "p-estimate",
    title: "Estimate and quarter",
    summary:
      "Linear's estimate triangle in pixels, filled from its base as the size grows; a quarter as one cell of four. Each select has its own primitive.",
    reference: "Ref. Linear",
    entries: ["estimate-picker", "quarter-picker"],
  },
  {
    id: "p-records",
    title: "Cycles, projects and records",
    summary:
      "The other properties of a record in Linear and Attio, one primitive each: a cycle with its ring, a project with its box, a milestone with its diamond, a rating in stars, a link to another record, an amount in a currency.",
    reference: "Ref. Linear · Attio",
    entries: [
      "cycle-picker",
      "project-picker",
      "milestone-picker",
      "rating-picker",
      "record-picker",
      "money-input",
    ],
  },
  {
    id: "p-avatars",
    title: "Avatars",
    summary:
      "An avatar is a badge: the same height, the same type, flat. The colour goes into the initials. Solid ink marks the workspace or the person signed in.",
    reference: "Ref. ElevenLabs, Attio",
    entries: ["avatar", "avatar-group"],
  },
  {
    id: "p-shortcuts",
    title: "Shortcuts and tooltips",
    summary:
      "Every frequent action shows its key. The tooltip names the action, then the shortcut.",
    reference: "Ref. Linear",
    entries: ["kbd", "tooltip"],
  },
  {
    id: "p-progress",
    title: "Progress",
    summary:
      "A continuous gauge for a quota, a pixel bar for counted steps, a ring to fit in a line.",
    reference: "Ref. Attio, Linear, ElevenLabs",
    entries: ["progress", "steps-bar", "progress-ring"],
  },
  {
    id: "p-loading",
    title: "Loading",
    summary:
      "The skeleton takes the shape of the content to come. A dithered glint crosses it slowly, from the top left corner to the bottom right: the pixels do not move, their density ripples.",
    entries: ["skeleton", "shimmer"],
  },
  {
    id: "p-pixel-loaders",
    title: "Pixel loaders",
    summary:
      "A small grid whose cells light up in steps, without fading. Ten patterns, each a moving front: none blinks at random. 3 by 3 by default, 4 by 4 with a little more room, 5 by 5 for a waiting screen.",
    entries: ["pixel-loader"],
  },
  {
    id: "p-motion",
    title: "Motion",
    summary:
      "By default nothing moves: changing page, line or filter is instant. Motion answers a gesture or goes with a wait, never a plain navigation.",
    reference: "Trame",
    entries: [],
  },
  {
    id: "p-notifications",
    title: "Notifications and alerts",
    summary:
      "The toast confirms with the word of the action and offers to undo. The banner stays as long as the situation lasts. All of them are flat: only the floating toast has a soft drop.",
    reference: "Ref. Linear, Attio, ElevenLabs",
    entries: ["toast", "banner", "alert", "empty-state"],
  },
  {
    id: "p-navigation",
    title: "Breadcrumb and pagination",
    summary:
      "The breadcrumb places the page in the workspace. Pagination is only for long tables, lists scroll.",
    entries: ["breadcrumb", "pagination"],
  },
  {
    id: "p-indicators",
    title: "State indicators",
    summary:
      "A square dot and a word. The dot alone is never enough: the colour doubles the information, it does not carry it.",
    reference: "Ref. Attio, Linear",
    entries: ["led"],
  },
  {
    id: "p-chips",
    title: "Property and filter chips",
    summary:
      "The chip names a relation: a person, a company, a project. The filter chip reads as a sentence, each segment changes on its own.",
    reference: "Ref. Attio, Linear",
    entries: ["label-picker", "person-picker"],
  },
  {
    id: "p-menu",
    title: "Context menu",
    summary: "Separated groups, shortcuts aligned right, the destructive action last and in red.",
    reference: "Ref. Linear, Notion, ElevenLabs",
    entries: ["dropdown-menu", "menu", "action-menu"],
  },
  {
    id: "p-date",
    title: "Date picker",
    summary:
      "The calendar confirms the date, the shortcuts cover the usual due dates. Change the month or click a day.",
    reference: "Ref. Linear, Notion",
    entries: ["date-picker", "calendar", "due-date"],
  },
  {
    id: "p-multiselect",
    title: "Multi-select",
    summary: "The chosen values become labels in the field. The list stays open while you tick.",
    reference: "Ref. Linear, Attio",
    entries: ["tag-input"],
  },
  {
    id: "p-accordion",
    title: "Accordion",
    summary:
      "One section at a time, the height opens without a jolt. The chevron turns, the whole width of the title stays clickable.",
    reference: "Ref. Notion, Attio",
    entries: ["accordion", "collapsible"],
  },
  {
    id: "p-inputs",
    title: "Special inputs",
    summary:
      "A bounded counter, a verification code whose boxes move on by themselves, a title edited in place.",
    reference: "Ref. Linear, ElevenLabs",
    entries: ["otp-input"],
  },
  {
    id: "p-code",
    title: "Code and command line",
    summary:
      "Everything that gets copied is in mono, in a sunken block. The button confirms the copy with its own label.",
    reference: "Ref. forgeronsh/ui, Linear",
    entries: ["command-line"],
  },
  {
    id: "p-tree",
    title: "Tree",
    summary:
      "Nested pages and folders, dotted guides. The chevron folds a branch without changing the selection.",
    reference: "Ref. Notion",
    entries: ["tree"],
  },
  {
    id: "p-drop",
    title: "Drop zone and upload",
    summary:
      "A dotted outline at rest, solid when a file hovers. The file line shows the progress, then the result.",
    reference: "Ref. Attio, Notion",
    entries: ["drop-zone", "file-input"],
  },
  {
    id: "p-toolbar",
    title: "Toolbar",
    summary:
      "A compact group of toggles for formatting. Each button gives its name and its shortcut on hover.",
    reference: "Ref. Notion, Linear",
    entries: ["toolbar"],
  },
  {
    id: "p-hover",
    title: "Hover card",
    summary:
      "Hovering a person opens their summary: role, team, time zone, one action. It shows in 150 ms and does not steal the focus.",
    reference: "Ref. Linear, Attio",
    entries: ["hover-card"],
  },
  {
    id: "p-marks",
    title: "Environments, brackets and lights",
    summary:
      "The environment reads by its shape, not its tint: solid, outline, dotted. Brackets frame a piece of metadata, the light always goes with a word.",
    reference: "Ref. forgeronsh/ui",
    entries: ["eyebrow", "label"],
  },
  {
    id: "p-steps",
    title: "Steps",
    summary:
      "A numbered sequence because the order matters. A done step carries a tick, the current one is solid, the next ones stay outlined.",
    reference: "Ref. Attio, Linear",
    entries: ["stepper"],
  },
  {
    id: "p-runs",
    title: "Timeline, log and outline",
    summary:
      "A process step by step, the output of a run, the contents of a long page in its margin. Solid where the run went, dotted where it has yet to go.",
    reference: "Ref. Forgeron prototypes: Requests, Cloud, Knowledge",
    entries: ["timeline", "log-view", "outline-rail"],
  },
];

export const blocks: ReadonlyArray<Spec> = [
  {
    id: "b-shell",
    title: "Application shell",
    summary:
      "A navigation rail on a tinted ground, the content on a sheet. Title bar, view bar, list grouped by status and the action bar of a selection.",
    reference: "Ref. Linear, Attio",
    entries: ["app-shell"],
  },
  {
    id: "b-workspace",
    title: "Workspace shell",
    summary:
      "The frame of every app of an organization: the app switcher on top of the rail, the app's places, the person at the bottom, the page on a sheet.",
    reference: "Ref. Forgeron workspace prototype, Linear",
    entries: ["workspace", "app-tiles"],
  },
  {
    id: "b-app-view",
    title: "Page of an app",
    summary:
      "The inside of every app's page: views as pills in the bar, filters, display options, a list by groups or a board, and what a row holds in a panel beside the list.",
    reference: "Ref. Forgeron Tasks prototype, Linear",
    entries: ["app-view"],
  },
  {
    id: "b-table",
    title: "Data table",
    summary:
      "A saved view, sorting and filters as sentences, columns typed by an icon, a footer with totals.",
    reference: "Ref. Attio, Notion",
    entries: ["data-table", "table"],
  },
  {
    id: "b-kanban",
    title: "Kanban board",
    summary:
      "Columns by status, compact cards. Drag a card from one column to another: the dithered drop zone follows the pointer and the counters update.",
    reference: "Ref. Linear, Attio, Notion",
    entries: ["kanban"],
  },
  {
    id: "b-ticket",
    title: "Ticket record",
    summary:
      "Editable title and description, sub-tickets, an activity feed with the detail of changes, a comment box, a properties panel on the right.",
    reference: "Ref. Linear, Attio",
    entries: ["ticket"],
  },
  {
    id: "b-palette",
    title: "Command palette",
    summary:
      "Opened by ⌘K over a dithered scrim. Suggestions first, navigation next, the shortcut of each command on the right.",
    reference: "Ref. Linear, Attio",
    entries: ["command-palette", "command"],
  },
  {
    id: "b-dialogs",
    title: "Dialogs",
    summary:
      "Quick creation: a title, a description, properties as chips. Destructive confirmation: the consequence is written, the button stays off until the name is typed.",
    reference: "Ref. Linear",
    entries: ["dialogs-block", "dialog", "alert-dialog", "sheet", "popover"],
  },
  {
    id: "b-settings",
    title: "Settings",
    summary:
      "Sections on the left, a centred reading column. Each line pairs a label, a help sentence and one control. The danger zone closes the page.",
    reference: "Ref. Linear, Attio, Notion",
    entries: ["settings"],
  },
  {
    id: "b-members",
    title: "Members and invitations",
    summary:
      "Search, tabs by kind of account, a role changed in the line. A pending invitation carries its own menu.",
    reference: "Ref. Attio, Notion",
    entries: ["members"],
  },
  {
    id: "b-plans",
    title: "Plans and usage",
    summary:
      "Usage first, then the choice of plan. The current plan is framed in ink, without ribbon or colour.",
    reference: "Ref. ElevenLabs, Attio",
    entries: ["plans"],
  },
  {
    id: "b-generation",
    title: "Generation studio",
    summary:
      "Writing area on the left, settings on the right, a player at the bottom. Generated takes stack under the text with their waveform.",
    reference: "Ref. ElevenLabs",
    entries: ["generation"],
  },
  {
    id: "b-inbox",
    title: "Inbox and empty state",
    summary:
      "Two-line notifications, an ink dot for unread. The empty panel says what to do, it does not decorate.",
    reference: "Ref. Linear",
    entries: ["inbox"],
  },
  {
    id: "b-login",
    title: "Sign in and first launch",
    summary:
      "One decision per screen. Sign in offers SSO then the email link. The theme choice shows both renderings before confirming.",
    reference: "Ref. Linear, Notion",
    entries: ["sign-in"],
  },
  {
    id: "b-dashboard",
    title: "Dashboard",
    summary:
      "Three figures, then the chart that explains them. The secondary series is dithered rather than coloured.",
    reference: "Ref. Attio, Linear",
    entries: ["dashboard"],
  },
  {
    id: "b-automation",
    title: "Automation",
    summary:
      "A flow reads from top to bottom on a squared work plane. The links travelled turn green, the right panel sums up the runs.",
    reference: "Ref. Attio",
    entries: ["automation"],
  },
  {
    id: "b-popovers",
    title: "Sharing, filters and rules",
    summary:
      "Three common floating panels: invite and set access, add a filter, compose a when-then rule.",
    reference: "Ref. Notion, Linear",
    entries: ["popovers-block"],
  },
  {
    id: "b-document",
    title: "Document page",
    summary:
      "A narrow reading column, properties under the title, simple content blocks. The insert menu opens with the slash.",
    reference: "Ref. Notion, Linear",
    entries: ["document"],
  },
  {
    id: "b-company",
    title: "Company record",
    summary:
      "An identity header, tabs that change the content, key facts as cards and a details panel.",
    reference: "Ref. Attio",
    entries: ["company-record"],
  },
  {
    id: "b-roadmap",
    title: "Roadmap",
    summary:
      "One line per project, the bar shows the duration and its dithered part what is left to do.",
    reference: "Ref. Linear",
    entries: ["roadmap"],
  },
  {
    id: "b-assistant",
    title: "Assistant",
    summary:
      "A conversation thread, a structured answer with actions, one-click suggestions. The wait reads in a glinting text.",
    reference: "Ref. Attio, ElevenLabs",
    entries: ["assistant"],
  },
  {
    id: "b-onboarding",
    title: "Onboarding",
    summary: "Four screens, one decision per screen, going back always possible.",
    reference: "Ref. Linear, Notion",
    entries: ["onboarding"],
  },
  {
    id: "b-import",
    title: "CSV import",
    summary:
      "Each column of the file shows a sample and the proposed property. Untick a line to leave it out: the count follows.",
    reference: "Ref. Attio",
    entries: ["csv-import"],
  },
  {
    id: "b-voices",
    title: "Voice library",
    summary: "Filters as chips, listening in the line, adding without leaving the list.",
    reference: "Ref. ElevenLabs",
    entries: ["voice-library"],
  },
  {
    id: "b-integrations",
    title: "Integrations",
    summary:
      "One card per service: what it brings, its state, one action. Connecting goes through a waiting state before it confirms.",
    reference: "Ref. Attio, Linear",
    entries: ["integrations"],
  },
  {
    id: "b-notification-settings",
    title: "Notification preferences",
    summary:
      "A grid of events by channels. The header box ticks its whole column and turns partial when the column is mixed.",
    reference: "Ref. Linear, Notion",
    entries: ["notification-preferences"],
  },
  {
    id: "b-states",
    title: "Page states",
    summary:
      "Not found, no result, done: a blueprint illustration, one sentence that says what is going on and one action to get out of it.",
    reference: "Ref. Linear, forgeronsh/stackforge",
    entries: ["page-states"],
  },
  {
    id: "b-approval",
    title: "Approval",
    summary:
      "A request and the circuit of its approvals. The decision stays at hand; a refusal asks for its reason.",
    reference: "Ref. Forgeron Requests, Linear",
    entries: ["approval"],
  },
  {
    id: "b-logs",
    title: "Log explorer",
    summary:
      "Count, filter, zoom: the fields say how many lines carry each value, a click on the histogram narrows the time.",
    reference: "Ref. Forgeron Cloud, Axiom",
    entries: ["log-explorer"],
  },
  {
    id: "b-build",
    title: "Build run",
    summary: "The phases of a run in order. A failure opens on the line that broke.",
    reference: "Ref. Forgeron Cloud, Vercel",
    entries: ["build-run"],
  },
  {
    id: "b-support",
    title: "Support conversation",
    summary: "The queue by urgency, the thread, a composer that says who will read what is typed.",
    reference: "Ref. Forgeron Helpdesk, Plain",
    entries: ["support-conversation"],
  },
  {
    id: "b-availability",
    title: "Team availability",
    summary: "Who is there, day by day. The reason of an absence is shown only to who may know it.",
    reference: "Ref. Forgeron People",
    entries: ["team-availability"],
  },
  {
    id: "b-consent",
    title: "Permission consent",
    summary:
      "What an app will be able to do, said before it is installed, each permission with its level.",
    reference: "Ref. Forgeron Trust",
    entries: ["permission-consent"],
  },
  {
    id: "b-stats",
    title: "Stats",
    summary:
      "Figures that sum up a period: metric tabs that switch the chart, tiles with a pixel sparkline, usage against the plan. Hover a day: every figure shows it in place of the total.",
    reference: "Ref. Vercel, Plausible, Stripe",
    entries: ["stats"],
  },
  {
    id: "b-charts",
    title: "Charts",
    summary:
      "An area over time, stacked columns, a ranked list, a year of activity. Series differ by ink, dither and outline, never by colour; points are squares and the wait is a pixel loader.",
    reference: "Ref. Vercel, Linear, Attio",
    entries: ["charts"],
  },
  {
    id: "b-files",
    title: "Files",
    summary:
      "A file browser with its details panel, an upload queue, storage by kind and attachments. Each file is a tile with its kind in pixel capitals.",
    reference: "Ref. Supabase, Dropbox, Linear",
    entries: ["files"],
  },
];
