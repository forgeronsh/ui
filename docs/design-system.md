# Forgeron — design system

Forgeron is the platform where companies forge, version and host their internal tools. A tool is written once with the SDK (actions, permissions, data) and exposed through four interfaces: MCP for Claude, API, Web and CLI (every action becomes a command, e.g. `forgeron odoo tickets list`). The interface speaks **Trame**: black and white with no accent colour, ink for every emphasis, small radii, keys you can press.

## Principles

The design language is Trame (`packages/trame`, version 7), the reference since December 2026. It replaced the "lab" language of the old landing (near-black, ember accent, square corners).

1. **Black and white, no accent.** `ink` marks every emphasis: the primary button, the selected item, the focus ring, a checked box. The `accent` token is kept for existing code and equals `ink`.
2. **Colour is information.** `success`, `warning`, `danger` and `info` appear only for a state and always with a word; `violet` is a hue for labels, never a state.
3. **Relief, not blur.** What you press is a *key* (1px edge below, 1px light above, `shadow-key`) and goes down 1px when pressed; cards and panels are *slabs* (`shadow-slab`, 2px edge); what you fill is a *well* (`shadow-sink`, 1px shade inside the top); only what floats adds a soft drop (`shadow-pop`).
4. **Small radii, no circles.** `radius-1` (3px) for small marks, `radius-2` (5px) for keys and fields, `radius-3` (8px) for slabs and floats. Radios, avatars and LEDs are squares with a small radius.
5. **Pixels are whole.** Forge Sans steps by 10px (one pixel is 0.1em), pixel icons by 12px, ticks and loaders are drawn in pixels, canvases with `image-rendering: pixelated`.
6. **Made for developers.** Code, identifiers and versions are first-class citizens, in Geist Mono.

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

- `pixel` (Forge Sans, the bitmap face shipped with the tokens; its family name is written once, `type.faces.pixel`, and read through `--font-pixel-face`): display titles in capitals at 100, 60 and 30px (`Title`), and short labels at 10px (`eyebrow`: eyebrows, section labels, figure numbers, the label of a stat, avatar initials).
- `sans` (Geist): the interface and running text, in sentence case: buttons, badges, tabs, table headers, menus. `title-1` to `title-3`, `lead`, `body`, `small`, `caption`. The app sets 13px.
- `mono` (Geist Mono): `code`, `code-inline`, keyboard keys, data. Everything that gets copy-pasted is in mono.
- `bit` is now Forge Sans at 10px (Silkscreen is gone).
- Geist and Geist Mono come from Google Fonts. The console's CSP allows no third-party style, so it falls back to the system stacks until the faces are self-hosted.

## Spacing, radii, borders, motion

- 4px grid: `space-1` (4) to `space-24` (96). Card padding `space-6`, gap between fields `space-4`, between sections `space-8`.
- The site sits in a rail: `rail` (1280px) framed by two `line` borders, `gutter` (24px, 32px on the home page) inside.
- Radii: `radius-1` 3px, `radius-2` 5px, `radius-3` 8px; `radius-none` only for the inner corners of joined pieces (button and input groups). `border-width` 1px for every rule; the focus ring is `focus-width` (2px) at `focus-offset` (2px).
- Density: buttons 24, 28 (default) and 34px, fields 30px, menu rows 28px, table rows 36px, 13px text.
- Motion: one easing, `motion-ease`, three durations: `motion-fast` (120ms) for colour, border and the 1px press; `motion-base` (180ms) for switches, ticks and menus opening; `motion-slow` (280ms) for content that moves (a tab underline, a toast). Under `prefers-reduced-motion`, loops stop and canvases draw a single frame.

## States and interaction

- Hover: a key takes `fill-1`, a row or a menu item `fill-1`, a ghost button `fill-2`; a text link darkens its underline.
- Press: a key goes down 1px and loses its edge.
- Keyboard focus: a solid 2px `ink` ring, offset by 2px; a field inks its outline and adds the `ring` halo.
- Disabled: the control at 45% opacity, no pointer.

## Components

The atoms live in `@forgeron/ui` (React, rendered to static markup: they work in an Astro page without JavaScript and in the console). A page loads `@forgeron/ui/tokens.css` and `@forgeron/ui/atoms.css` (and Geist from Google Fonts); the console loads `@forgeron/ui/styles.css`, which adds the composite components (shell, tables, dialogs, menus). Sections, navigation, hero and footer are page composition, in the app that owns them.

| Atom                                                                            | Variants and props                                                                                                                                           | Use                                                                                               |
| ------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------- |
| `Button`                                                                        | `primary` (ink key, one per view), `secondary` (surface key), `ink` (same as primary), `ghost`, `danger`; `sm` 24, `md` 28, `lg` 34; `marker`, `kbd`, `href` | Actions, in sentence case. A link when given `href`.                                              |
| `Link`                                                                          | `href`                                                                                                                                                       | A standalone text link, underlined in `line-strong`, darker on hover.                             |
| `Tag`                                                                           | `strong`, children                                                                                                                                           | A small filled label: section names, file metadata, versions.                                     |
| `Eyebrow`                                                                       | children                                                                                                                                                     | Eyebrow above a block: Forge Sans capitals at 10px, `ink-muted`.                                  |
| `Chip`                                                                          | `active`                                                                                                                                                     | One of a set of options (MCP, API, Web, CLI), as a key; the active one is ringed in ink.          |
| `Badge`                                                                         | tone `neutral`, `strong`, `success`, `warning`, `danger`; `dot` (a LED); `mono` keeps the face of an identifier                                              | Short status or role, as a small key.                                                             |
| `EnvTag`                                                                        | `production` (ink key), `channel` (ink outline), `preview` (dashed)                                                                                          | The channel of a version, told by shape.                                                          |
| `Led`                                                                           | tone `neutral`, `success`, `warning`, `danger`, `accent` (ink), `current`; `label` when alone                                                                | A 6px square next to its word.                                                                    |
| `CommandLine`                                                                   | `prompt` (`$`), `framed`                                                                                                                                     | A command to type, in a well; the prompt is dim and hidden from assistive technology.             |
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
