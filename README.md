<p align="center">
  <img src="assets/banner.svg" alt="ui" width="100%" />
</p>

<p align="center">
  <strong>The interface components, icons, fonts and shaders of Forgeron products</strong><br />
  <sub>A second, smaller sentence: for whom, and what makes it different.</sub>
</p>

<p align="center">
  <a href="https://github.com/forgeronsh/ui/actions/workflows/ci.yml"><img src="https://github.com/forgeronsh/ui/actions/workflows/ci.yml/badge.svg" alt="CI" /></a>
  <a href="https://github.com/forgeronsh/ui/releases"><img src="https://img.shields.io/github/v/release/forgeronsh/ui?style=flat-square&labelColor=0a0a0a&color=2e2e2e&label=version" alt="Version" /></a>
  <a href="LICENSE"><img src="https://img.shields.io/github/license/forgeronsh/ui?style=flat-square&labelColor=0a0a0a&color=2e2e2e" alt="License" /></a>
  <a href="https://scorecard.dev/viewer/?uri=github.com/forgeronsh/ui"><img src="https://img.shields.io/ossf-scorecard/github.com/forgeronsh/ui?style=flat-square&labelColor=0a0a0a&color=2e2e2e&label=openssf+scorecard" alt="OpenSSF Scorecard" /></a>
</p>

<p align="center">
  <a href="CONTRIBUTING.md">Contributing</a> ·
  <a href="SECURITY.md">Security</a>
</p>

## About

ui is the interface kit of every Forgeron product: React components built on accessible primitives, pixel icons, fonts, shaders, and a gallery that serves them as a registry. It is for the teams that build Forgeron apps and the agents that work with them. It holds no product screen and no canvas engine: those stay in the products that use the kit.

Status: design. The product, the architecture and the plan are kept outside this repository: it holds only code.

## Getting started

```bash
./scripts/setup   # the tools of .prototools (proto), the packages (bun install) and the git hooks (pre-commit)
./scripts/check   # what the CI checks
```

Prerequisites, conventions and the full check are in [CONTRIBUTING.md](CONTRIBUTING.md).

## Installing

Each release attaches the packed package to its [GitHub release](https://github.com/forgeronsh/ui/releases), the same tarball npm receives. Until the packages are on npm, install them from there, and point the kit's own dependencies of `@forgeron/ui` at their tarballs too:

```json
{
  "dependencies": {
    "@forgeron/ui": "https://github.com/forgeronsh/ui/releases/download/ui-v0.2.2/forgeron-ui-0.2.2.tgz"
  },
  "overrides": {
    "@forgeron/font": "https://github.com/forgeronsh/ui/releases/download/font-v0.1.1/forgeron-font-0.1.1.tgz",
    "@forgeron/icons": "https://github.com/forgeronsh/ui/releases/download/icons-v0.1.0/forgeron-icons-0.1.0.tgz",
    "@forgeron/shaders": "https://github.com/forgeronsh/ui/releases/download/shaders-v0.1.0/forgeron-shaders-0.1.0.tgz"
  }
}
```

### As a registry (shadcn)

The kit is also a [shadcn registry](https://ui.shadcn.com/docs/registry) at `https://ui.forgeron.sh/r/`: the source of a component is copied into your project, so that you and your agents read and edit it. Declare `"registries": { "@forgeron": "https://ui.forgeron.sh/r/{name}.json" }` in `components.json`, then `bunx shadcn@latest add @forgeron/forgeron-styles @forgeron/button`. Files land in `components/forgeron/`; import `components/forgeron/styles.css` once. `bun scripts/registry.ts` builds it (the gallery does it on build).

## Contributing

Contributions go through pull requests to `main`. Read the [contributing guide](CONTRIBUTING.md) and the [code of conduct](CODE_OF_CONDUCT.md) first.

## Security

Found a vulnerability? Do not open a public issue: report it privately as the [security policy](SECURITY.md) explains.

## License

Apache-2.0. See [LICENSE](LICENSE).
