# Distribution architecture

## Decision

Keep one canonical contracts/ directory. Node.js and Ajv validate schemas and fixtures with locked development dependencies. Maven packages the same files as a resource-only JAR; no Java source, Spring Boot, generated DTOs or runtime dependencies. A portable ZIP supports Director. npm publication is deferred until Studio needs it.

## Artifact contract

Proposed Maven coordinates: com.universalaifilm:universal-ai-film-contracts:1.0.0. Package schemas at contracts/<filename> in the JAR, preserving relative references. Include license and version/provenance metadata. The ZIP uses the same schema paths. Keep wire schema versions distinct from artifact release versions.

Use pinned build tooling, deterministic archive settings and independent validation and packaging steps. CI must gate packaging on validation, compare extracted schema bytes against canonical sources, reject unexpected payloads and verify reproducibility. Publish checksums externally; do not embed a self-referential archive digest. Pin consumer dependencies and verify trusted release provenance.

## Consumption and publication

Agent resolves the resource JAR at build time and validates locally using its own Java adapter. Director bundles verified standalone copies during packaging. Studio will use an appropriate pinned distribution when implemented. No runtime network resolution or shared internal domain models.

Evaluate Maven Central and GitHub Packages for free publishing, authentication, namespace ownership and clean consumer CI access before choosing a registry. Do not assume publication or registry access exists. GitHub Releases is the proposed ZIP channel. No credentials in source or logs; publication requires explicit owner approval. No paid services without separate approval.

## Acceptance

Locked npm install and schema tests pass; Maven packaging and ZIP creation pass; all canonical schema bytes match in both archives; repeated builds produce identical hashes under documented conditions; clean consumer resolution is demonstrated before adoption. Unknown versions remain rejected. Existing releases remain immutable.
