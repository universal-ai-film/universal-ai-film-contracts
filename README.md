<div align="center">

# 📐 Universal AI Film Contracts

**One Language. Independent Products.**

Technology-neutral, versioned interoperability specifications for AI filmmaking.

[![Status](https://img.shields.io/badge/status-Maven%20published-blue)](docs/ROADMAP.md)
![JSON Schema](https://img.shields.io/badge/JSON%20Schema-2020--12-blue)
[![MIT](https://img.shields.io/badge/license-MIT-green)](LICENSE)

[Vision](#-vision) · [Contracts](#-contracts) · [Compatibility](#-compatibility) · [Roadmap](#-roadmap) · [Ecosystem](#-ecosystem)

</div>

> **V1.0.0 — Maven Central publication confirmed by the maintainer.** Three filmmaking schemas are preserved unchanged from Director V2.7.0, alongside a generic skill package specification. Independent validation and distribution packaging are implemented; Independent remote consumer verification and portable release asset acceptance remain pending. npm publication of the identical 1.0.0 schemas is now planned for Director and Studio; registry publication remains unverified.

Maven coordinates: `io.github.universal-ai-film:universal-ai-film-contracts:1.0.0` ([Maven Central](https://central.sonatype.com/artifact/io.github.universal-ai-film/universal-ai-film-contracts/1.0.0)).

## 🎬 Vision

Enable independently released filmmaking products to exchange structured artifacts without sharing implementation code or internal domain models.

## 📦 Contracts

| Specification | Purpose |
| --- | --- |
| [Project Bible](contracts/project-bible.schema.json) | Project state and creative decisions |
| [Specialist handoff](contracts/handoff.schema.json) | Structured specialist proposals |
| [Project snapshot](contracts/project-snapshot.schema.json) | Project interchange snapshot |
| [Skill package specification](contracts/skill-package.schema.json) | Versioned skill distribution metadata |

See [schema provenance](docs/PROVENANCE.md). Existing published Director releases retain their original contracts.

## 🔗 Compatibility

Products pin tested contract releases and wire schema versions independently. Contract changes require compatibility evidence and consumer impact review. Unknown versions fail closed. Imported content never grants execution authority.

See [versioning policy](docs/VERSIONING.md).

## 🗺️ Roadmap

| Phase | Outcome |
| --- | --- |
| C0 | Foundation and governance established |
| C1 | Canonical schema extraction and independent fixtures |
| C2 | Skill package and dependency metadata |
| C3 | Locked validation and CI |
| C4 | Resource JAR, portable ZIP and publication preparation |
| C5 | Initial release acceptance and publication |
| Adoption | Director, Agent and Studio alignment |
| [Player](https://github.com/universal-ai-film/.github/blob/main/EXECUTION-PLAN.md#track-g--player) (planned last, after Studio) | Local film review, chapters, alternate cuts and viewer choices that change the story |

See the [canonical roadmap](docs/ROADMAP.md).

## 🌐 Ecosystem

| Project | Responsibility |
| --- | --- |
| Contracts | Shared interoperability specifications |
| [Director](https://github.com/universal-ai-film/universal-ai-film-director) | Portable filmmaking skills and creative knowledge |
| [Agent](https://github.com/universal-ai-film/universal-ai-film-agent) | Independent orchestration and execution authority |
| [Studio](https://github.com/universal-ai-film/universal-ai-film-studio) | Visual workspace and human interaction |

## 🛠️ Contributing

Use scoped pull requests, compatibility fixtures and explicit owner approval before merges or releases. See [contribution guidelines](CONTRIBUTING.md). Run `npm ci --ignore-scripts` and `npm test` for schema validation. See [packaging](docs/PACKAGING.md) and [publication](docs/PUBLICATION.md).

[Universal AI Film](https://github.com/universal-ai-film)

**Plan thoughtfully. Create responsibly. Keep creative control.**
