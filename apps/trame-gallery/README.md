# @forgeron/trame-gallery

The gallery of the Trame kit ([`@forgeron/trame`](../../packages/trame/README.md)), version 7: foundations, primitives and blocks, each rendered in a light pane and a dark pane. Not deployed.

```sh
bun run --cwd apps/trame-gallery dev     # http://localhost:5181
bun run --cwd apps/trame-gallery build   # dist/, a static site
```

`index.html` holds the specimens and `kit.js` the gallery's behaviour (index rail, light and dark panes, interactions, blueprint scenes). The kit's own files come from `packages/trame/src`: `scripts/trame/site.ts` lays this folder over them, for `dev` as for `build`.
