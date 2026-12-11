# Contracts architecture

Contracts owns canonical, versioned wire specifications for portable filmmaking data and skill packages. It is an independent, data-only product in the [ecosystem architecture](https://github.com/universal-ai-film/.github/blob/main/ARCHITECTURE.md). [Versioning](VERSIONING.md) owns compatibility and migration rules, [distribution](DISTRIBUTION.md) owns artifact verification and release responsibilities, and the [roadmap](ROADMAP.md) owns implementation work.

## Boundaries and consumers

```mermaid
flowchart TD
    C["Canonical Contracts artifacts"]
    D["Director build"] -->|"Pinned npm and bundled copies"| C
    A["Agent validator"] -->|"Pinned Maven resources"| C
    S["Studio import"] -.->|"Target: pinned artifact"| C
```

Arrows point from consumer to dependency. Director and Agent currently pin v1.0.0 artifacts. Studio consumption is a target with its own acceptance gate. Contracts builds independently of all three. No runtime service, shared database, framework-specific domain model or mandatory cloud dependency belongs here.

| Owner | Boundary |
| --- | --- |
| Contracts | Wire shape, version dispatch conventions, canonical bytes, shared fixtures and distribution evidence |
| Director | Creative invariants, revision and lock behavior, wire translation and behavior examples |
| Agent | Internal runs, permissions, credentials, spend, external effects and provider decisions |
| Studio | User-controlled file import/export, presentation, project projections and local persistence |

A schema-valid record can carry creative approval evidence. Its validity does not authenticate that evidence or authorize an execution, upload, spend or publication.

## Canonical inventory

The [contracts directory](../contracts) is the source. All four use JSON Schema Draft 2020-12. Preserve the existing logical filename, version selector and local reference behavior. The current schemas have no explicit absolute JSON Schema ID. Validators register them under equivalent local filename keys. Project Bible resolves the relative handoff.schema.json reference locally; fragment references stay within the owning file. Disable remote resolution.

| Schema | Existing wire selector |
| --- | --- |
| [Project Bible](../contracts/project-bible.schema.json) | schema_version 2.0 |
| [Specialist handoff](../contracts/handoff.schema.json) | contract_version 2.0 |
| [Project snapshot](../contracts/project-snapshot.schema.json) | contract_version 1.0 with source_schema_version 2.0 |
| [Skill package manifest](../contracts/skill-package.schema.json) | package_format_version 1.0.0; package_version identifies the particular skill release |

The entry point determines document kind, extracts its explicit wire version and selects a supported local validator from the pinned catalog. Reject unknown combinations explicitly. Producers validate emitted wires. Consumers bound bytes and parsing, validate the wire and then apply their own domain rules. Lock compatibility, revision policy, verified provenance and actual execution authority remain product checks. Artifact SemVer, wire version and skill package format are distinct.

## Distribution and verification

```mermaid
flowchart TD
    T["Approved source tag"] --> C["Canonical schema bytes"]
    C --> J["Maven resource JAR"]
    C --> N["npm tarball"]
    C --> Z["Portable ZIP"]
    J --> V["Independent inventory and digest verification"]
    N --> V
    Z --> V
```

The three channels use common schema paths relative to their package roots. Release verification compares the approved tagged bytes and authenticated provenance through each independent channel. Consumers pin exact releases and test their supported wire windows before accepting upgrades. See [distribution](DISTRIBUTION.md) for staging and publication gates.

## Fitness functions

| Check | Evidence |
| --- | --- |
| Canonical ownership | Inventory and digest exact schema bytes; detect copy drift at consumers |
| Independent packaging | Build with declared tools only; inspect expected package payloads |
| Versioning | Run positive, negative, unsupported-version and both producer/reader direction cases |
| Language parity | Qualify a shared corpus for Ajv here and NetworkNT in Agent using exact pins and local refs. Target behavior requires matching acceptance for declared inputs and comparable error categories. |
| Authority boundary | Reject schema drift or metadata that grants execution permissions or exposes credentials |

Ajv tests and repository fixtures already exist. Shared corpus qualification and full published artifact parity remain roadmap work. Parser cases such as duplicate keys or limits are distinguished from schema format/shape and product-specific invariants. No Java library implementation moves into Contracts.

## Evolution and acceptance

Use concrete producer and consumer examples before adding fields. For AI-generated, live-action and hybrid planning, model intended production method independently from actual asset origin. Preserve unknown provenance and existing supported inputs. Rights and lineage metadata should represent declared facts or evidence references supported by a use case, without inferring approval. No speculative field or migration is introduced here.

Review both compatibility directions, protect immutable released artifacts and migrate via explicit validated copies. Deprecation names affected consumers, support window, successor and tests; remove only after reviewed migration and compatibility gates. A release requires passing scope-specific tests, verified digests, dependency/license evidence, published compatibility guidance and separate owner approval.
