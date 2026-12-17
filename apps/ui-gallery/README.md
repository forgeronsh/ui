# @forgeron/ui-gallery

The gallery of [`@forgeron/ui`](../../packages/ui/README.md), on `ui.forgeron.sh`.

```sh
bun run --cwd apps/ui-gallery dev   # http://localhost:5181
```

- `/`: the identity, then every primitive and block with a live demo, in the order of the Trame gallery (`src/catalog.ts`).
- `/identity/<page>`: logo, colours, typography and tokens, read from `assets/design-system/tokens.json` (the source of `tokens.css`). `public/brand` is a copy of the SVGs of `assets/logos`.
- `/docs/<entry>`: the entry's examples (preview or code, copy), its import line and its props. `/docs/installation`: add the package and its styles.
- The theme switch of the top bar (System, Light, Dark) sets the whole page; System follows the device.

## Add an atom or an example

1. The component lives in `packages/ui` (its CSS in `atoms.css`, a test next to it).
2. Its entry in `src/registry.ts` (slug, name, one line, imports, props), and its slug in a spec of `src/catalog.ts`.
3. Its examples in `src/examples/<slug>/<nn>-<name>.tsx`, a default export each. The number orders them, the name is the title, the file is the code shown. The first one is the demo of the index: keep it short.

## Design

The gallery keeps its own structure (the wordmark, the split hero with its dither field, the dotted section bands, the sidebar, the footer) drawn in the Trame style: rounded slabs, keys, Trame's tokens in light and dark (`src/styles/lab.css`, `gallery.css`). The components bring their own styles from `@forgeron/ui/styles.css`. Code is highlighted at build time with Shiki in Trame's colours, read from the theme.
