# @forgeron/trame

Trame, the interface kit for Forgeron apps, as it was delivered (version 7): one stylesheet, a few plain scripts and the Forgeron Sans faces. No build step, no framework: a page links the files and uses the classes.

- [`apps/trame-gallery`](../../apps/trame-gallery/README.md) shows every foundation, primitive and block, in light and dark.
- [`apps/trame-tickets`](../../apps/trame-tickets/README.md) is a small ticket tracker built with the kit.

## The language

Black and white with no accent colour; ink marks every emphasis. Small radii (`--r1` 3px, `--r2` 5px, `--r3` 8px), square dots, no circles. Pressable pieces have a keycap relief (a 1px edge below, a 1px light above), fillable pieces are sunken. Signatures: ordered-dither fills, pixel icons, isometric blueprint scenes, shimmer sweeps.

Type: Forgeron Sans (bitmap, sizes in multiples of 10px) for display and labels, Geist for the interface, Geist Mono for data. Geist and Geist Mono come from Google Fonts; Forgeron Sans ships in `src/fonts`.

## Use it

Copy `src/` next to the page, or serve it, then:

```html
<link href="https://fonts.googleapis.com/css2?family=Geist:wght@400..700&family=Geist+Mono:wght@400..600&display=swap" rel="stylesheet">
<link rel="stylesheet" href="kit.css">
<!-- only the scripts the page needs, in this order -->
<script src="icons.js"></script>
<script src="bp.js"></script>
<script src="shimmer.js"></script>
<script src="fx.js"></script>
```

`kit.css` loads the faces from `fonts/` relative to itself. From a bundler, the files are exported as `@forgeron/trame/kit.css`, `@forgeron/trame/fx.js` and so on.

## What is in `src/`

- `kit.css`: The tokens and every component class (`.btn`, `.input`, `.badge`, `.chip`, `.menu`, `.cmdk`, `.kb-*`, `.list`, ...). Later layers (v2, then v3: depth system, pixel glyphs) sit at the end of the file.
- `icons.js`: `window.FORGE_ICONS`: the pixel icons of `@forgeron/icons`, on a 12-pixel grid, keyed by the Lucide name they replace (`#` primary pixel, `o` secondary).
- `bp.js`: `window.BP`: blueprint scenes rendered with `@forgeron/blueprint` (forgeronsh/stackforge), as run-length encoded rasters: `tray`, `search`, `lost`, `drop`, `done`, `parts`, `hero`. A page paints them with the tokens of its theme.
- `shimmer.js`: The dither shimmer of skeletons: every `.sk` element gets a stepped, Bayer-dithered sweep as its mask.
- `fx.js`: `window.Trame`: pixel loaders (an empty `.pxl` with `data-fx` and `data-n`), `Trame.status(svg, from, to)` which walks a status glyph through the states between, and `Trame.dither(el)` which reveals an element through a dither mask.
- `fonts/`: Forgeron Sans Regular, Medium and Bold (OpenType), the same files as `packages/ui/tokens/fonts`.

## Tokens and themes

Every colour is a custom property: surfaces `--bg`, `--surface`, `--fill-1`, `--fill-2`; rules `--line`, `--line-2`; text `--ink`, `--ink-2`, `--ink-3`, `--inv`; relief `--edge`, `--hi`, `--raise`, `--sink`; states `--ok`, `--warn`, `--bad`, `--info`, `--vio` and their `-wash`; overlays `--pop`, `--scrim`, `--ring`. Faces: `--ui`, `--mono`, `--px`. Motion: `--ease`, `--t1`, `--t2`, `--t3`.

The theme follows `prefers-color-scheme`; `data-theme="light"` or `data-theme="dark"` on `<html>` forces one, and a `.t-light` or `.t-dark` element scopes one to its subtree (the gallery shows each specimen in both).

Motion stops under `prefers-reduced-motion`.

## Notes

- The files are kept as delivered, so that the next version of the kit replaces them whole: they are left out of the formatter, the linter and the spell check (the interface text is in French). The one change: an unclosed `<span class="cap">` in the Avatars specimen of the gallery, closed so the page parses.
- Trame is the reference language of `@forgeron/ui`: its tokens (`assets/design-system/tokens.json`, described in `docs/design-system.md`) take Trame's values, and its components follow Trame's shapes and relief.
