# Roadmap

- C0: ownership, governance and versioning policy.
- C1: inventory Director canonical schemas, references, fixtures and consumers; extract without changing wire semantics; record provenance and byte equivalence.
- C2: define minimal versioned skill package and per-skill dependency metadata; specify trusted digest pinning and safe local loading.
- C3: lock validation dependencies, execute independent schema and compatibility tests in CI.
- C4: build and verify resource-only Maven JAR and portable ZIP from the same canonical files; select an accessible publishing channel and test clean consumer resolution. See [distribution architecture](DISTRIBUTION.md).
- C5: owner-approved initial release (target 1.0.0 subject to acceptance); verify published artifacts and checksums. Publish the existing scoped npm package at 1.0.0 for Director and Studio after exact schema parity and owner-controlled registry authorization.
- D1: Director adopts pinned Contracts with generated standalone copies, updates seven skills as needed, preserves installation and existing behavior.
- A1: Agent aligns architecture and roadmap; resume V0.3 only after upstream contract baseline is accepted.
- S1: Studio aligns applicable interchange boundaries without implementing speculative integrations.
- E1: organization documentation reflects four independent products.

C0–C4 Maven/ZIP implementation is in place; npm packaging and publication extend C4/C5 without moving the existing tag. The maintainer confirms Maven Central publication of 1.0.0; independent remote consumer verification and portable release asset acceptance remain pending.

No release or migration is implied by this roadmap. Keep historical releases immutable. No paid infrastructure required.
