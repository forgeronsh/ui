# @forgeron/trame-tickets

A clickable prototype of a ticket tracker built with the Trame kit ([`@forgeron/trame`](../../packages/trame/README.md)): tickets grouped by status, a board with drag and drop, a ticket page with editable properties, an inbox, projects, cycles, a command palette and ticket creation, in light and dark. The demo data is fictional and lives in memory: a reload resets it. Not deployed.

```sh
bun run --cwd apps/trame-tickets dev     # http://localhost:5182
bun run --cwd apps/trame-tickets build   # dist/, a static site
```

`index.html` is the shell, `proto.css` and `proto.js` the prototype. The kit's own files come from `packages/trame/src`: `scripts/trame/site.ts` lays this folder over them, for `dev` as for `build`.
