# ui: instructions for agents

The interface components, icons, fonts and shaders of Forgeron products

Run `./scripts/check` before every commit: the CI runs the same script, and the git hooks
(`pre-commit install`) run it before a push.

- Everything is in English: code, comments, documentation.
- Commit messages and pull request titles are Conventional Commits: they tell what a release holds and which number it takes.
- Never commit a secret. Pin exact versions and commit the lockfile.
- No GPL, AGPL or LGPL dependency: the dependency review of a pull request refuses them.
- `CLAUDE.md` is one line, `@AGENTS.md`: edit this file, not that one.

## Where things are

- `docs/`, once there is something to put in it: user documentation only, what ships with the product, so that the README stays short. Every record of the work (research, decisions, plans, product, architecture, missions) lives outside this repository, in the project's shared folder: never a file here.
- `.prototools` the pinned versions of the tools (proto); `scripts/setup` installs them and the git hooks.
- `scripts/lint`, `scripts/test`, `scripts/build` the steps of the CI; `scripts/check` runs them all (the heavy tier). The CI runs a light tier on a pull request into a delivery branch (`delivery/*`) or a draft: `CHECK_TIER=light CHECK_BASE=<base branch> ./scripts/lint` and `./scripts/test` check the same locally; `scripts/banner.py` redraws `assets/banner.svg` and `assets/banner.png`.
- `.copier-answers.yml` the answers this repository was made from (`forgeronsh/template`, Copier). `copier update` brings the template's later versions; never edit the file by hand (skill `template`).

## Presence and lines

Read "Levels of presence" and "One line, one height, one gap" in `docs/design-system.md` before drawing a block or a screen. In short:

- Content first: pick the quietest level that does the job (`ghost` and `size="sm"` in a bar, `Badge variant="plain"` in a row, icons only for list or board). One primary button per screen.
- One line, one height: 32px in a form or a page, 28px in a bar (`fg-bar`), 20px for every mark (`fg-mline`), 6px between them. Never two badges of different sizes side by side, never a height set by hand.
- Relief only on what you press; one blue action per screen.
- No box in a box, no shadow outside the `--elev-*` scale.

## Fonts

- Forgeron products use only the faces of `@forgeron/font`: Forgeron Text (reading), Forgeron Pixel (big titles, figures, short labels) and Forgeron Pixel Mono (code). Tokens are `--font-text`, `--font-pixel`, `--font-code` (`--font-sans`, `--font-mono`, `--font-bit`, `--ui`, `--mono`, `--px` are aliases); `scripts/fonts.test.ts` fails on any other family (Geist, Inter, ...) in a stylesheet or page of `packages/` and `apps/`.

## Registry

- `bun scripts/registry.ts` builds the shadcn registry (`apps/ui-gallery/public/r/`, served on `ui.forgeron.sh/r/<item>.json`): one item per source file of `packages/ui/src`, found by its imports, the CSS and the fonts in `forgeron-styles`. A new component needs nothing more than its file; `scripts/registry.test.ts` checks the items. Keep a component's local imports relative and its npm imports declared in `packages/ui/package.json`.
- A product screen starts from the registry: `bunx shadcn@latest add @forgeron/<item>`, then read the installed file before drawing (see the product's AGENTS.md).

## TypeScript

- Bun is the package manager and runs the scripts; moon runs the tasks of each project (`moon.yml`). Versions are pinned in `.prototools` and the root `package.json`, exactly, with no `^` or `~`.
- `packages/*` are libraries, never compiled: `exports` points at `src/*.ts`.
- A new package: a `package.json` (`"private": true`, `workspace:*` for the packages it imports), a `moon.yml`, a `tsconfig.json` that extends `@ui/tsconfig/base.json`.
- A package imports only what its `package.json` declares (Bun's isolated install enforces it). Import rules are in `.dependency-cruiser.cjs`.
- Tests sit next to the code: `src/**/*.test.ts`, run by vitest.
- After a change: `bun run format` (oxfmt). `bun run check` is the whole check: types, lint, format, tests, knip, import rules.
