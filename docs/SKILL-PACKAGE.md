# Generic skill package format 1.0.0

The root skill-package.json describes a skill package. No product names, skill counts, directory layouts or specific wire versions are prescribed. Stable SemVer triples identify package and Contracts releases; wire identifiers are dotted numeric versions. source_revision identifies a Git SHA-1 commit.

skills is a map keyed by skill identifier. Each entry declares its entrypoint and exact consumed and produced wire contracts; empty maps are permitted. Producers own inventory and dependency accuracy; consumers own supported package and contract policies. Adding skills or dependencies on existing contracts does not require a format change. Fixtures are synthetic.

contracts.sha256 identifies the published Contracts ZIP bytes. files maps every regular payload file, including any license, to its raw-byte SHA-256; the manifest itself is excluded. Consumers must reject a manifest listed as payload, missing entrypoints, duplicate entrypoint paths and unlisted or missing files. Structural validation does not check these relationships.

Consumers pin an externally trusted archive digest and Contracts release/digest, validate metadata, and explicitly allow tested package/release/wire combinations. Reject duplicate JSON keys, duplicate archive entries, case collisions, traversal, absolute paths, platform-reserved names, symlinks, nonregular entries, unexpected files, hash mismatches and unresolved or remote references. Enforce bounded archive size, expanded size, entry count and per-file size before loading. Operational limits belong to consumer policy. Never automatically execute bundled scripts. Pin accepted package identity for the run.

This format grants no execution authority. Archive inspection, digest verification, dependency completeness, supported-version resolution and product-specific inventory checks require producer/consumer tests, not just JSON Schema validation.
