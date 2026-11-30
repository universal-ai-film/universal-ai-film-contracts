# Distribution architecture

## Decision

Keep one canonical contracts/ directory. Node.js and Ajv validate schemas and fixtures with locked development dependencies. Maven packages the same files as a resource-only JAR; no Java source, Spring Boot, generated DTOs or runtime dependencies. A portable ZIP supports generic consumers. Director retains pinned standalone schema copies and verifies parity against the canonical release in CI. The prepared npm package `@universal-ai-film/contracts` is reserved for future Studio adoption; no npm publication is required now.

## Artifact contract

Selected Maven coordinates: io.github.universal-ai-film:universal-ai-film-contracts:1.0.0. Package schemas at contracts/<filename> in the JAR, preserving relative references. Include license and version/provenance metadata. The ZIP uses the same schema paths. Keep wire schema versions distinct from artifact release versions.

Use pinned build tooling, deterministic archive settings and independent validation and packaging steps. CI must gate packaging on validation, compare extracted schema bytes against canonical sources, reject unexpected payloads and verify reproducibility. Publish checksums externally; do not embed a self-referential archive digest. Pin consumer dependencies and verify trusted release provenance.

## Consumption and publication

Agent resolves the resource JAR at build time and validates locally using its own Java adapter. Director and Studio pin the npm package at 1.0.0 after publication and verification. Director bundles verified standalone schema copies during packaging; no Maven or Java build requirement for Director. Director distributes portable skills through GitHub and Skills CLI; Agent plans generic local filesystem loading. No Skills Maven JAR. Existing manifest format remains unchanged; adoption is deferred until consumer requirements justify it. Contracts does not own skill content. No runtime network resolution or shared internal domain models.

Maven Central is the selected Java registry; the owner confirmed namespace verification. GitHub Releases is the selected ZIP channel; npmjs.com is the selected JavaScript registry. The owner confirmed creation of the npm organization. Maven publication is maintainer-confirmed; independent remote resolution remains pending. npm publication of 1.0.0 is planned now for Director and Studio, subject to schema byte parity with Maven and registry authorization; publication is not yet verified. No credentials in source or logs; publication requires explicit owner approval. No paid services without separate approval.

## Acceptance

Locked npm install and schema tests pass; Maven packaging and ZIP creation pass; all canonical schema bytes match in Maven, ZIP and npm archives; repeated builds produce identical hashes under documented conditions; clean consumer resolution is demonstrated before adoption. Unknown versions remain rejected. Existing releases remain immutable.
