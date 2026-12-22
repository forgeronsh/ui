# Forgeron — design system

Forgeron is the platform where companies forge, version and host their internal tools. A tool is written once with the SDK (actions, permissions, data) and exposed through four interfaces: MCP for Claude, API, Web and CLI (every action becomes a command, e.g. `forgeron odoo tickets list`). The interface speaks **Trame**: black and white with no accent colour, ink for every emphasis, small radii, keys you can press.

## Principles

The design language is Trame (`packages/trame`, version 7), the reference since December 2026. It replaced the "lab" language of the old landing (near-black, ember accent, square corners). Seven rules come first; every component follows them.

1. **Slight 3D on almost everything.** Nearly every piece has a little relief: keys you press, fields you fill, slabs that hold, floats above the page. Not every element: running text, rules, labels in a row and icons stay flat. Things come **out** of the page: fields, search, steppers and segmented controls are raised, and the only hollow look is a key held down, chosen or turned on, pushed in below its neighbours (Trame's button group is the model). Relief comes from one scale (below), the same in light and dark.
2. **Nested radii are concentric.** A rounded piece inside a rounded container takes the container's radius minus the gap between their edges, never under 4px: `inner = max(4px, outer - gap)`.
3. **Very minimal.** Black and white with no accent; `ink` marks every emphasis (the primary button, the selected item, the focus ring, a checked box). Colour is information: `success`, `warning`, `danger`, `info` only for a state and always with a word; `violet` is a hue for labels, never a state.
4. **Pixel icons, whole pixels.** Icons are pixel icons (`@forgeron/icons`, 12px steps), Forgeron Pixel steps by 10px, ticks and canvases are drawn in pixels with `image-rendering: pixelated`. Small radii (4, 6, 8px), no circles: radios, avatars and LEDs are squares with a small radius.
5. **Pixel grid loaders only.** Every small animation of waiting (a loading state, a spinner, a blink) is a `PixelLoader` grid (3x3, 4x4, 5x5…). Nothing else spins or blinks, and icons do not animate.
6. **Appear in place: opacity and blur.** Whatever appears (a dialog, an alert dialog, a sheet, a popover, a menu, a toast, a chip) fades in from a light blur where it stands and fades out the same way: nothing slides in from a side. One pair of tokens in `packages/ui/src/motion.css`, `--motion-enter` and `--motion-exit`. Collapsible and accordion keep their sequenced height animation.
7. **Stepped motion on what you act on.** A control you press or flip moves in a few whole steps, clac, clac, clac, the old-school pixel way, instead of one smooth glide: the switch knob crosses its track in 4 steps, a tick or a radio pin is drawn in 4, a key goes down in 2, a fill changes in 3. Short and few, so it stays quick every day. The tokens are in `packages/ui/src/motion.css`: `--steps-press`, `--steps-travel`, `--steps-draw`, `--steps-fill`, each a duration and a `steps()` timing (`transition: transform var(--steps-travel)`); under reduced motion they are 0s. No bounce anywhere: no overshoot, spring, elastic easing or hop at the end of a movement; things stop where they land.

Code, identifiers and versions are first-class citizens, in Forgeron Pixel Mono.

### Elevation

`packages/ui/src/elevation.css` holds the scale. A piece stands on an edge, and the edge has the colour of its border: one contour, one clean corner. The height of the edge says what the piece is. What is pressed, chosen or turned on goes down by exactly that height, so its outline never moves.

| Level   | Token                                | Edge | For                                                                      |
| ------- | ------------------------------------ | ---- | ------------------------------------------------------------------------ |
| field   | `--elev-field`, `--elev-field-focus` | 1px  | fields, search, input groups, tracks, code                               |
| part    | `--elev-part`, `--elev-part-ink`     | 1px  | badges, chips, avatars, checks, keycaps, board cards, the current page   |
| key-sm  | `--elev-key-sm`, `--elev-key-ink-sm` | 1px  | the compact buttons and segments of a bar                                |
| key     | `--elev-key`, `--elev-key-ink`       | 2px  | the buttons and segments of a form, a dialog or a page                   |
| press   | `--elev-press`                       | none | a key held down, chosen or turned on, with `translateY` by its edge      |
| slab    | `--elev-slab`, `--elev-slab-ink`     | 2px  | cards, panels, tables, toolbars, accordions                              |
| float   | `--elev-float`                       | 2px  | menus, popovers, selects, hover cards, with a drop                       |
| overlay | `--elev-overlay`                     | 3px  | dialogs, sheets, the command palette, with a longer drop                 |

Two outlines go with them, in `trame-vars.css`: `--rim`, the border and the edge of a key, and `--ctl`, the outline of a field (at least 3:1 on the page). Slabs and parts use `--line-2` for both.

- **Where you are is slightly raised**: the current item of a sidebar or a view switcher stands on a 1px part. The chosen row of a list is a fill: a list is content, not a set of keys. **What you choose or turn on sinks**: the segment, the toggle, the filter. Tabs over a panel are folders: the open one joins the panel.
- **Hover is a fill, never a key.** `--elev-flat` is now `none`.
- **The edge gives the relief, the blur stays light.** The blurred shades (`--elev-cast`, `--elev-drop`, `--elev-drop-far`) only say that a piece floats. Never add a heavier shadow in a product.

Trame's names (`--key`, `--key-flat`, `--slab`, `--pop`, `--sink`, `--raise`) and the older `--shadow-*` names are aliases of these levels. A focused field keeps its edge and adds the ring (`--elev-field-focus`). Behind an overlay, `--elev-scrim` is Trame's dithered veil.

### Levels of presence

The content comes first: what the person came to read or write takes the eye, and the controls around it step back. So every component exists in several levels of presence, and a screen picks the lowest one that does the job.

| Piece         | Strong                              | Medium                        | Quiet                                                |
| ------------- | ----------------------------------- | ----------------------------- | ---------------------------------------------------- |
| `Button`      | `primary`: the action of the screen | `secondary`: another action   | `ghost`, `size="sm"`: the tools of a bar, of a row   |
| `Segmented`   | default: a choice in a form         | `size="sm"`: a view in a bar  | `size="sm"` and `iconOnly`: list or board            |
| `Badge`       | `tag`: what needs attention         | `outline`: a label            | `plain`: a dot or an icon and a word, in rows, cards |
| `Count`       | `ink`: what waits for the person    | plain figure next to a name   | nothing, when the figure changes no decision         |
| Surface       | slab: a card that stands alone      | part: a card among many       | none: a column, a group, a message                   |

- **One primary button per screen**, two at most with a dialog open.
- **How a thing is shown is a secondary choice** (list or board, density, grouping): icons only, at the end of the bar, never as large as the content's title.
- **One bar above the content, not three.** The title, the views and the tools share a line; an active filter adds a line only while it is on.
- **In a row or a card, everything is `plain`** except what needs attention: an overdue date, an SLA about to be missed.
- **A box does not go in a box.** A list inside a card, a column of cards, a conversation: the space separates them, no second frame.

### One line, one height, one gap

What sits on the same line has the same height. Two badges side by side are never of different sizes.

| Token         | Size | For                                                                  |
| ------------- | ---- | -------------------------------------------------------------------- |
| `--h-control` | 32px | buttons, fields and selectors of a form, a dialog, a page            |
| `--h-compact` | 24px | the same in a bar: `size="sm"`, or any control inside `fg-bar`       |
| `--h-mark`    | 20px | what is read, not pressed: badge, count, avatar, keycap, environment |
| `--gap-line`  | 6px  | the space between two pieces of a line                               |

- Put the pieces of a bar in `fg-bar` (and `fg-bar-end` for the ones pushed to the right), the marks of a line in `fg-mline`: `packages/ui/src/line.css` gives them their height and their gap, whatever their own size.
- Never mix 32px and 24px on a line, never set a height or an avatar size by hand to make a line fit.
- On a touch screen the target of a compact control grows around it, the drawing does not.

### Nested radii

A container that holds rounded pieces gets the class `fg-nest`, or declares `--r-in` in its own rule as below, with `--nest-r`, its own radius, and `--nest-pad`, the space from its outer edge to the pieces (its border included). It computes `--r-in`, which the pieces inherit and use as their `border-radius`:

```css
/* the container: its radius, the gap to the pieces, and the inner radius they inherit */
.fg-multiselect {
  --nest-r: var(--r2);
  --nest-pad: 4px;
  --r-in: max(var(--r-min), calc(var(--nest-r) - var(--nest-pad)));
}
.fg-multiselect .fg-chip {
  border-radius: var(--r-in);
}
```

Examples: chips inside a multi-select, rows inside a menu or popover, keys inside a segmented control or a stepper's tray, a toolbar's buttons.

## Tone and content

- The interface is in English. Plain, direct tone. Short sentences, in the second person ("you").
- Terms developers use stay as they are: commit, branch, preview, build, MCP, API, SSO, SDK. We write "tool" or "internal tool" for the object.
- Fixed vocabulary: **workspace** (the company), **tool**, **action** (what the SDK defines, e.g. `crm.contacts.update`), **interface** (MCP, API, Web, CLI), **version**, **environment** (Production, Preview), **access**, **team**.
- The forge register is used sparingly: the verb "forge" appears only in marketing headlines ("Forge your tools."), never in action labels. A button says "Deploy", not "Forge".
- Buttons: an imperative verb, no period. Error messages: what happened, then what to do ("The build failed at the test step. Open the logs.").
- No emoji in the interface or in the documentation.
- Real examples rather than lorem ipsum: a CRM, a contact record, an Odoo gateway.

## Color

Tokens in `assets/design-system/tokens.json`, generated into `packages/ui/tokens/tokens.css` (`bun run tokens` in `packages/ui`, checked by `tokens:check`). The values are Trame's (`packages/trame/src/kit.css`).

- Page background `bg`; what sits on it `surface` (cards, panels, menus, dialogs, fields, keys); `fill-1` for hover and code, `fill-2` for pressed items, wells and neutral tags; `sel` for selected rows; the flat shade behind a modal `scrim` (no blur).
- Text `ink`; secondary text `ink-muted` (at least 4.5:1); `ink-dim` for placeholders, labels and disabled text, never for running text; `inv` is the text on an `ink` fill.
- Rules `line`; outlines of keys, slabs and fields `line-strong`.
- Relief: `edge` and `edge-ink` (the edge under a key), `hi` and `hi-ink` (the light inside its top), `drop` (the drop of what floats), `ring` (the halo of a focused field), `dot` (dither and grids).
- States: `success`, `warning`, `danger`, `info` and their `-subtle` backgrounds, always with a word. `violet` and `violet-subtle` for labels.
- Kept for existing components, with Trame values: `bg-raised` (= `fill-1`), `bg-sunk` (= `surface`), `accent` (= `ink`), `accent-ink` (= `inv`), `focus` (= `ink`).
- Both themes are first-class. **Dark** is the default of `tokens.css`; `data-theme="light"` on `<html>` gives the light one.

## Typography

- `pixel` (Forgeron Pixel, the bitmap face of `@forgeron/font`; its family name is written once, `type.faces.pixel`, and read through `--font-pixel-face`): display titles in capitals at 100, 60 and 30px (`Title`), and short labels at 10px (`eyebrow`: eyebrows, section labels, figure numbers, the label of a stat, avatar initials).
- `text` (Forgeron Text; `--font-sans` is its old name): the interface and running text, in sentence case: buttons, badges, tabs, table headers, menus. `title-1` to `title-3`, `lead`, `body`, `small`, `caption`. The app sets 14px. In the app, Forgeron Pixel is for page titles and big figures only.
- `code` (Forgeron Pixel Mono; `--font-mono` is its old name): `code`, `code-inline`, keyboard keys, data. Everything that gets copy-pasted is in mono.
- `bit` is now Forgeron Pixel at 10px (Silkscreen is gone); `--font-bit`, `--ui`, `--mono` and `--px` are aliases of `--font-pixel`, `--font-text` and `--font-code`.
- The three faces come from `@forgeron/font` (tokens.css imports its stylesheet), so no third-party style is loaded. Forgeron Text is derived from Geist (SIL OFL 1.1; the licence ships with `@forgeron/font`). Only these three families may be named in a stylesheet: `scripts/fonts.test.ts` fails otherwise.

## Spacing, radii, borders, motion

- 4px grid: `space-1` (4) to `space-24` (96). Card padding `space-6`, gap between fields `space-4`, between sections `space-8`.
- The site sits in a rail: `rail` (1280px) framed by two `line` borders, `gutter` (24px, 32px on the home page) inside.
- Radii: `radius-1` 4px, `radius-2` 6px, `radius-3` 8px; `radius-none` only for the inner corners of joined pieces (button and input groups). `border-width` 1px for every rule; the focus ring is `focus-width` (2px) at `focus-offset` (2px).
- Density: buttons 24, 32 (default) and 38px, fields 32px, menu rows 32px, navigation rows 28px, table rows 40px, marks 20px, 14px text.
- Motion: one easing, `motion-ease`, three durations: `motion-fast` (120ms) for colour, border and the press; `motion-base` (180ms) for switches, ticks and menus opening; `motion-slow` (280ms) for content that moves (a tab underline, a toast). Under `prefers-reduced-motion`, loops stop and canvases draw a single frame.

## States and interaction

- Hover: a key takes `fill-1`, a row or a menu item `fill-1`, a ghost button `fill-2`; a text link darkens its underline.
- Press: a key goes down by the height of its edge (2px, 1px when compact) and loses it. A chosen segment or a toggle that is on stays down.
- Keyboard focus: a solid 2px `ink` ring, offset by 2px; a field inks its outline and adds the `ring` halo.
- Disabled: a quiet fill, `ink-dim` text and no edge, no pointer.

## Components

The atoms live in `@forgeron/ui` (React, rendered to static markup: they work in an Astro page without JavaScript and in the console). A page loads `@forgeron/ui/tokens.css` and `@forgeron/ui/atoms.css` (the faces come with the tokens); the console loads `@forgeron/ui/styles.css`, which adds the composite components (shell, tables, dialogs, menus). Sections, navigation, hero and footer are page composition, in the app that owns them.

| Atom                                                                            | Variants and props                                                                                                                                           | Use                                                                                               |
| ------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------- |
| `Button`                                                                        | `primary` (ink key, one per view), `secondary` (surface key), `ink` (same as primary), `ghost`, `danger`; `sm` 24, `md` 32, `lg` 38; `marker`, `kbd`, `href` | Actions, in sentence case. A link when given `href`.                                              |
| `Link`                                                                          | `href`                                                                                                                                                       | A standalone text link, underlined in `line-strong`, darker on hover.                             |
| `Tag`                                                                           | `strong`, children                                                                                                                                           | A small filled label: section names, file metadata, versions.                                     |
| `Eyebrow`                                                                       | children                                                                                                                                                     | Eyebrow above a block: Forgeron Pixel capitals at 10px, `ink-muted`.                              |
| `Chip`                                                                          | `active`                                                                                                                                                     | One of a set of options (MCP, API, Web, CLI), as a small part; the active one sinks.              |
| `Badge`                                                                         | tone `neutral`, `strong`, `success`, `warning`, `danger`; `variant` `tag`, `outline`, `plain`; `dot` (a LED); `mono`                                         | Short status or role, as a small key.                                                             |
| `EnvTag`                                                                        | `production` (ink key), `channel` (ink outline), `preview` (dashed)                                                                                          | The channel of a version, told by shape.                                                          |
| `Led`                                                                           | tone `neutral`, `success`, `warning`, `danger`, `accent` (ink), `current`; `label` when alone                                                                | A 6px square next to its word.                                                                    |
| `CommandLine`                                                                   | `prompt` (`$`), `framed`                                                                                                                                     | A command to type, in a field; the prompt is dim and hidden from assistive technology.            |
| `Icon`                                                                          | `icon` (from `@forgeron/icons`), `size` (multiple of 12), `variant` `duo` (secondary pixels at 45%) or `mono`, `title`                                       | Pixel icons; a stub renders nothing.                                                              |
| `Title`                                                                         | `size` `hero`, `h2`, `h3`; `as`                                                                                                                              | Display headings in the pixel font.                                                               |
| `PixelText`                                                                     | `text`, `label`, `bold`, `keepCase`                                                                                                                          | Text drawn in the pixel face as SVG: indices, figures.                                            |
| `PixelTitle`                                                                    | `text` (`\n` for a line), `size`, `as`                                                                                                                       | A heading drawn word by word in SVG, its text kept for assistive technology.                      |
| `Logo`                                                                          | `symbol`, `horizontal`; `size`                                                                                                                               | The pixel anvil and wordmark.                                                                     |
| `Avatar`, `Stat`, `Skeleton`, `Spinner`, `Input`, `Checkbox`, `Select`, `Field` | as before                                                                                                                                                    | Trame: pixel initials on a key, a stat on a slab, the dither shimmer, sunken fields, pixel ticks. |

## Environments and versions

Every push to GitHub produces a version. Environments are told apart by **shape** (`EnvTag`), never by color:

- **Production**: solid `ink` fill, filled square.
- **Preview**: dashed outline, `ink-muted` text: a branch build.

Build states (`Live`, `Building`, `Failed`) go through `Badge` with `success`, `warning`, `danger`.

## Logo

- The site and the console draw the **pixel logo** (`Logo`): the anvil sampled on a 12-pixel grid and the wordmark in the pixel face, in `currentColor`. The vector files of the **Logos** group (symbol, horizontal logo, wordmark, on-background versions) stay for avatars, favicons and app icons.
- On a dark `bg`: the light version; on a light background: the dark version. Never another color, never an outline, a gradient or a shadow.
- The logotype is written in lowercase: "forgeron". In running text, the name is written "Forgeron".
- Clear space and minimum size: to be defined.

## Iconography

- `@forgeron/icons`: pixel icons on a 12-pixel grid, monotone or duotone (secondary pixels at 45% of the text colour), at 12, 24 or 48px (drawing guide: [`icons.md`](icons.md)). Through the `Icon` atom.
- A status icon always comes with its label; no icon alone carries information.
- The anvil symbol is not an interface icon: it is used only for the brand.
