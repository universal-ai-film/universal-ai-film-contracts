# Versioning and compatibility

Contracts releases use SemVer independently of product releases. Existing schema identifiers (including 2.0) are preserved during extraction; repository release versions are not wire schema versions.

Each distribution declares its exact Contracts release and digest, package format version, source revision and skill inventory. Each skill declares the identifiers and wire versions it consumes and produces. Initially all skills use one pinned Contracts release. Consumers explicitly allow tested combinations; unknown combinations fail closed. Never resolve latest at runtime. Pin content for the lifetime of a run.

A patch preserves accepted data and semantics. A minor extension requires demonstrated backward compatibility in the declared direction. Breaking wire or semantic changes require a major release. Optional fields can break closed schemas. Test both producer/consumer directions and document unsupported combinations. Never reinterpret existing published bytes.

Contract PRs identify affected consumers and include positive and negative fixtures and compatibility evidence. Publish only after owner approval. Consumers upgrade through separate PRs; synchronized releases are not required. Older supported versions remain usable. Record exact source revisions and digests; a digest inside an untrusted archive is not a trust anchor.

Imported schemas and skill content never confer execution authority. Resolve schema references locally from pinned resources; no automatic remote resolution. Each product owns its domain models and translates at its boundary.
