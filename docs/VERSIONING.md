# Versioning and compatibility

[Architecture](ARCHITECTURE.md) defines the inventory and local schema identifiers. Contracts releases use SemVer independently of products. Wire identity uses the document kind, canonical path and explicit wire version. Existing identifiers and local references are preserved. Package release, manifest format and individual document wire versions remain distinct.

Each distribution identifies its exact Contracts release, tag/source revision and trusted artifact digest in release evidence. Skill packages declare their package format and inventory; each skill declares consumed and produced wire kinds and versions. Consumers pin approved combinations, resolve references locally and retain selected content for the lifetime of a run. Do not resolve latest at runtime.

| Direction | Qualification |
| --- | --- |
| Backward reader | New consumer accepts the prior producer's supported documents and preserves their meaning. |
| Forward reader | Prior consumer accepts new producer output within an explicitly supported window. If unsupported, retain older emission or report incompatibility. |
| Same release | Pinned producer and reader agree on wire acceptance, formats and local references. |

A patch preserves accepted data and semantics. A minor extension must demonstrate backward compatibility in the declared direction. Breaking wire or semantic changes require a major Contracts release and an explicit wire-version decision. An optional property can break a reader with additionalProperties set to false. A consumer's formatter, parser or domain check may constrain behavior further; document those layers separately.

Contract PRs list affected consumers, support windows and both tested directions, with exact artifacts and fixture evidence. Older explicitly supported versions remain readable during the declared window. Consumers upgrade independently through separate PRs and reject unknown versions. Published v1.0.0 bytes and tags are immutable. Never overwrite, silently republish or reinterpret them.

For migration, parse and validate the original with its pinned reader, preserve original bytes, create a deterministic copy with provenance, validate the target and report the change. Preserve supported IDs, revisions and approval meaning. Refuse ambiguous or lossy migration unless a separate user-directed projection explicitly declares loss. Deprecation records the supported window, replacement, consumer acceptance and removal conditions. Removal requires owner approval and evidence that supported callers retain a compatible path.

Domain invariants and approvals remain product responsibilities. Imported records and skills cannot confer execution authority. See [distribution](DISTRIBUTION.md) for digest provenance and [roadmap](ROADMAP.md) for compatibility qualification.
