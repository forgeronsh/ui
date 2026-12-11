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

Status: design. The product, the architecture and the plan are in Linear, team `UI`: this repository holds only code.

## Getting started

```bash
./scripts/setup   # the tools of .prototools (proto), the packages (bun install) and the git hooks (pre-commit)
./scripts/check   # what the CI checks
```

Prerequisites, conventions and the full check are in [CONTRIBUTING.md](CONTRIBUTING.md).

## Contributing

Contributions go through pull requests to `main`. Read the [contributing guide](CONTRIBUTING.md) and the [code of conduct](CODE_OF_CONDUCT.md) first.

## Security

Found a vulnerability? Do not open a public issue: report it privately as the [security policy](SECURITY.md) explains.

## License

Apache-2.0. See [LICENSE](LICENSE).
