# Distribution architecture

The [canonical inventory](ARCHITECTURE.md#canonical-inventory) consists of handoff.schema.json, project-bible.schema.json, project-snapshot.schema.json and skill-package.schema.json under contracts/. Package those exact bytes and preserve relative references. [Local build commands](PACKAGING.md) and [publication procedures](PUBLICATION.md) provide operator detail. Treat 1.0.0 references to initial publication in those procedures as historical bootstrap guidance; never republish an existing version.

| Channel | v1.0.0 coordinate or source | Canonical paths and evidence |
| --- | --- | --- |
| Maven Central | io.github.universal-ai-film:universal-ai-film-contracts:1.0.0 | Resource JAR at `contracts/<filename>`, with Maven identity, license and provenance. Companion source/doc artifacts are separate. Agent pins and validates resources locally. Owner confirmed Maven publication; independent published-byte parity remains open. |
| npm | @universal-ai-film/contracts@1.0.0 | Tarball at `package/contracts/<filename>`; installed package exposes `contracts/<filename>`. Director's pinned resolution and parity of its three standalone schema copies were observed. This does not establish parity of every channel or every file. Studio is a planned consumer. |
| GitHub portable ZIP | Release v1.0.0 is the baseline; portable archive verification is separate | Packaging emits `contracts/<filename>` with license, provenance and version metadata. Verify the approved GitHub release asset and its bytes independently; the existence of the release tag alone does not establish the asset inventory. |

Director ships standalone checked copies using its Node tooling. Consumers pin exact compatible releases and report the channel, digest and supported wire window. Resource packaging has no Java domain model or runtime service.

## Staging and independent verification

1. Approve an exact release tag/source commit and derive the canonical schema inventory with per-file SHA-256. Build and validate from the same commit using pinned tooling. Record source and candidate archive digests in external release evidence, never within the archive whose digest it declares.
2. Stage through existing credential-scoped workflows. Inspect package inventories, expected license/provenance and dependency evidence, artifact identity and reproducibility on the supported build setup. Record exceptions and test clean consumer resolution. Approve publication separately.
3. Independently retrieve the approved artifact from each registry or release endpoint with an exact version/asset identity. Verify archive digest against approved, authenticated release evidence and channel provenance, never a self-asserted manifest alone. Before extraction reject duplicate or unsafe entries and unexpected canonical paths. Compare the exact schema set and each file's original bytes against the tag without newline normalization.
4. Record per-channel result, tag/commit, archive and schema hashes, verification date, commands and scope. Report partial evidence explicitly. If a candidate or published artifact differs, stop adoption, preserve evidence and resolve via a separately approved release. Do not change published v1.0.0.

Normal PR jobs use locked validation dependencies and no release credentials. Release readiness includes dependency/license review, minimal workflow permissions, approved immutable action references when qualified, evidence for the actual staged artifacts and separate owner GO. CA-02a and CA-02b track remaining verification and workflow hardening. No workflow behavior changes in this documentation revision.
