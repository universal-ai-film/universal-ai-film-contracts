# Roadmap

- C0: ownership, governance and versioning policy.
- C1: inventory Director canonical schemas, references, fixtures and consumers; extract without changing wire semantics; record provenance and byte equivalence.
- C2: define minimal versioned skill package and per-skill dependency metadata; specify trusted digest pinning and safe local loading.
- C3: lock validation dependencies, execute independent schema and compatibility tests in CI.
- C4: build and verify resource-only Maven JAR and portable ZIP from the same canonical files; select an accessible publishing channel and test clean consumer resolution. See [distribution architecture](DISTRIBUTION.md).
- C5: owner-approved initial release (target 1.0.0 subject to acceptance); verify published artifacts and checksums. npm publishing deferred until Studio requires it.
- D1: Director adopts pinned Contracts with generated standalone copies, updates seven skills as needed, preserves installation and existing behavior.
- A1: Agent aligns architecture and roadmap; resume V0.3 only after upstream contract baseline is accepted.
- S1: Studio aligns applicable interchange boundaries without implementing speculative integrations.
- E1: organization documentation reflects four independent products.

C0–C4 implementation is in place. C5 remains pending signed staging, owner publication approval, remote consumer verification and GitHub release.

No release or migration is implied by this roadmap. Keep historical releases immutable. No paid infrastructure required.
