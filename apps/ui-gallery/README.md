# @forgeron/ui-gallery

The gallery of [`@forgeron/ui`](../../packages/ui/README.md), on `ui.forgeron.sh`.

```sh
bun run --cwd apps/ui-gallery dev   # http://localhost:5181
```

- `/`: the landing page (hero, how a part reaches your code, the source of a part, a wall of live parts).
- `/components/<part>`: the part's preview, install command, examples, props and source (from the registry item). `/foundations`: colour, type, grid, shape, logo, read from `assets/design-system/tokens.json`. `/registry`: every item with its install command.
- The old `/docs/*` and `/identity/*` addresses redirect.
- The theme switch of the top bar (System, Light, Dark) sets the whole page; System follows the device.

## Add an atom or an example

1. The component lives in `packages/ui` (its CSS in `atoms.css`, a test next to it).
2. Its entry in `src/registry.ts` (slug, name, one line, imports, props), and its slug in a spec of `src/catalog.ts`.
3. Its examples in `src/examples/<slug>/<nn>-<name>.tsx`, a default export each. The number orders them, the name is the title, the file is the code shown. The first one is the demo of the index: keep it short.

## Design

One container (`--site-w`, 1280 px; 1760 px on the Components page) drawn with 1 px lines and cut into twelve columns (`src/styles/site.css`). Header and footer are the kit's `SiteHeader` and `SiteFooter`: the big footer on the landing page only, the one-line footer with the theme switch elsewhere. Code is highlighted at build time with Shiki in Trame's colours.
