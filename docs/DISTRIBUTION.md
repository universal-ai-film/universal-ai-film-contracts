# Distribution architecture

## Decision

Keep one canonical contracts/ directory. Node.js and Ajv validate schemas and fixtures with locked development dependencies. Maven packages the same files as a resource-only JAR; no Java source, Spring Boot, generated DTOs or runtime dependencies. A portable ZIP supports generic consumers. Director and Studio use the public npm package `@universal-ai-film/contracts`; Director bundles standalone copies at build time.

## Artifact contract

Selected Maven coordinates: io.github.universal-ai-film:universal-ai-film-contracts:1.0.0. Package schemas at contracts/<filename> in the JAR, preserving relative references. Include license and version/provenance metadata. The ZIP uses the same schema paths. Keep wire schema versions distinct from artifact release versions.

Use pinned build tooling, deterministic archive settings and independent validation and packaging steps. CI must gate packaging on validation, compare extracted schema bytes against canonical sources, reject unexpected payloads and verify reproducibility. Publish checksums externally; do not embed a self-referential archive digest. Pin consumer dependencies and verify trusted release provenance.

## Consumption and publication

Agent resolves the resource JAR at build time and validates locally using its own Java adapter. Director bundles verified standalone copies during packaging. Studio will pin the same npm package when implemented. No runtime network resolution or shared internal domain models.

Maven Central is the selected Java registry; the owner confirmed namespace verification. GitHub Releases is the selected ZIP channel; npmjs.com is the selected JavaScript registry. The owner confirmed creation of the npm organization. Publication configuration and remote consumer resolution remain pending. No credentials in source or logs; publication requires explicit owner approval. No paid services without separate approval.

## Acceptance

Locked npm install and schema tests pass; Maven packaging and ZIP creation pass; all canonical schema bytes match in Maven, ZIP and npm archives; repeated builds produce identical hashes under documented conditions; clean consumer resolution is demonstrated before adoption. Unknown versions remain rejected. Existing releases remain immutable.
