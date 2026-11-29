<div align="center">

# 📐 Universal AI Film Contracts

**One Language. Independent Products.**

Technology-neutral, versioned interoperability specifications for AI filmmaking.

[![Status](https://img.shields.io/badge/status-foundation-orange)](docs/ROADMAP.md)
![JSON Schema](https://img.shields.io/badge/JSON%20Schema-2020--12-blue)
[![MIT](https://img.shields.io/badge/license-MIT-green)](LICENSE)

[Vision](#-vision) · [Contracts](#-contracts) · [Compatibility](#-compatibility) · [Roadmap](#-roadmap) · [Ecosystem](#-ecosystem)

</div>

> **Foundation in development — no contract release yet.** Three filmmaking schemas have been extracted unchanged from Director V2.7.0. Independent validation, package specifications and consumer adoption are pending.

## 🎬 Vision

Enable independently released filmmaking products to exchange structured artifacts without sharing implementation code or internal domain models.

## 📦 Contracts

| Specification | Purpose |
| --- | --- |
| [Project Bible](contracts/project-bible.schema.json) | Project state and creative decisions |
| [Specialist handoff](contracts/handoff.schema.json) | Structured specialist proposals |
| [Project snapshot](contracts/project-snapshot.schema.json) | Project interchange snapshot |
| Skill package specification | Planned versioned skill distribution metadata |

See [schema provenance](docs/PROVENANCE.md). Existing published Director releases retain their original contracts.

## 🔗 Compatibility

Products pin tested contract releases and wire schema versions independently. Contract changes require compatibility evidence and consumer impact review. Unknown versions fail closed. Imported content never grants execution authority.

See [versioning policy](docs/VERSIONING.md).

## 🗺️ Roadmap

| Phase | Outcome |
| --- | --- |
| C0 | Foundation and governance established |
| C1 | Existing schema extraction; independent fixtures pending |
| C2 | Skill package and dependency metadata |
| C3 | Validation, CI and initial release |
| Adoption | Director, Agent and Studio alignment |

See the [canonical roadmap](docs/ROADMAP.md).

## 🌐 Ecosystem

| Project | Responsibility |
| --- | --- |
| Contracts | Shared interoperability specifications |
| [Director](https://github.com/universal-ai-film/universal-ai-film-director) | Portable filmmaking skills and creative knowledge |
| [Agent](https://github.com/universal-ai-film/universal-ai-film-agent) | Independent orchestration and execution authority |
| [Studio](https://github.com/universal-ai-film/universal-ai-film-studio) | Visual workspace and human interaction |

## 🛠️ Contributing

Use scoped pull requests, compatibility fixtures and explicit owner approval before merges or releases. See [contribution guidelines](CONTRIBUTING.md). No supported validation command is published yet.

[Universal AI Film](https://github.com/universal-ai-film)

**Plan thoughtfully. Create responsibly. Keep creative control.**
