# Contracts roadmap

Read the [organization execution plan](https://github.com/universal-ai-film/.github/blob/main/EXECUTION-PLAN.md) for cross-product dependencies and progress. This roadmap owns Contracts implementation tasks. [Architecture](ARCHITECTURE.md), [versioning](VERSIONING.md) and [distribution](DISTRIBUTION.md) own policy and procedure. On acceptance, report PR, exact SHA, evidence and next step to the organization ledger.

## Baseline and historical milestones

| Milestone | Implementation and acceptance | Publication |
| --- | --- | --- |
| C0 / C1 | Canonical ownership, extracted schema inventory and provenance are in place. Preserve logical IDs and released semantics. | v1.0.0 baseline |
| C2 / C3 | Skill package wire format, pinned validation dependencies and local positive/negative fixtures exist. Cross-language qualification remains open. | v1.0.0 baseline |
| C4 / C5 | Maven/ZIP/npm packaging exists. Owner reported Maven publication and Director resolved npm 1.0.0 with copied-schema parity. Independent published Maven/ZIP and full-channel parity remain open. | [v1.0.0](https://github.com/universal-ai-film/universal-ai-film-contracts/releases/tag/v1.0.0) |
| D1 / A1 | Director adopted pinned standalone copies; Agent pins the resource artifact. The original upstream acceptance sequencing is historical. | Independent product releases |
| S1 / E1 | Historical Studio architecture and organization alignment markers. Organization ownership documented; Studio has no implemented consumer. These markers retain their historical scope. | No Studio release |

## Execution cards

Cards below are future independently reviewable PRs unless stated. Their implementation, acceptance and publication are distinct. Current published wire formats and distributions are preserved.

### CA-01 — Architecture alignment · EP-08 · P1 documentation

**Status and dependencies.** In review with C-DOC; acceptance pending, no publication. Hard prerequisite is merged organization architecture. Prefer this first.
**Scope and steps.** One PR for docs/ARCHITECTURE.md, docs/ROADMAP.md, docs/VERSIONING.md and docs/DISTRIBUTION.md. Establish ownership, pinned dependencies, compatibility and verified release status.
**Tests and done.** Automate link/file inventory, git diff --check and locked npm tests. Manually compare wire IDs and registry assertions with main and history. Done after owner review. No wire, credential or distribution impact. Revert the four docs as one change.

### CA-02a — Published artifact verification · EP-08 · P1 parity gate

**Status and dependencies.** Existing package scripts; independent three-channel verification incomplete. Hard prerequisites are approved tag/allowlist and authenticated digest evidence. Prefer after CA-01; read-only evidence can overlap CA-03a.
**Scope and steps.** One verifier/evidence PR touching scripts/package-contracts.py, scripts/verify-npm-parity.py or a tightly scoped verifier and docs/DISTRIBUTION.md. Resolve Maven/npm/ZIP independently, verify tagged source and archive provenance, reject duplicate/unsafe entries and compare exact schema-set bytes.
**Tests and done.** Automate valid, extra/missing, duplicate and modified artifact cases. Manually confirm registry identities and trusted evidence receipts. Done when all three verified outcomes or precise blockers are recorded. No republish, compatible paths retained. Avoid extraction before checks. Revert verifier/evidence independently.

### CA-02b — Release workflow hardening · EP-08 · P1 release safety

**Status and dependencies.** Workflows exist; proposed changes unaccepted/unpublished. Hard prerequisite is reviewed action source and release owner scope. Prefer verifier coverage first.
**Scope and steps.** Separate PR for .github/workflows/{validate,stage-release,publish-npm}.yml. Pin reviewed immutable SHAs, constrain permissions and qualify staging without publication.
**Tests and done.** Automate workflow validation and credential-free staging/validation cases as applicable. Manually check environments, trusted publishing, approval and permission scope. Done with pin provenance and staging evidence. No schema migration; minimize credential reach. Revert workflow changes using reviewed prior configuration.

### CA-03a — Shared compatibility corpus · EP-08 · P1 interchange gate

**Status and dependencies.** Existing Ajv tests; expanded common corpus planned/unaccepted/unpublished. Hard prerequisite is pinned canonical schema set and documented parser/format rules. Prefer CA-02a before using external artifacts.
**Scope and steps.** One Contracts PR for fixtures/compatibility/ and tests/validate.cjs. Cover each schema, valid/invalid raw inputs, unknown versions, format assertions, local references and both old/new producer/reader directions where supported.
**Tests and done.** Automate fixture consistency and locked Ajv outcomes with nominated stable error categories. Manually review cases with actual consumers. Done when the pinned corpus distinguishes parser limits, wire shape/format and non-schema invariants. No schema changes; local references only, no secrets. Revert corpus/runner independently.

### CA-03b — NetworkNT consumer qualification · EP-08 · P1 cross-language claim

**Status and dependencies.** Agent resource validation present; shared corpus parity planned/unaccepted/unpublished. Requires immutable CA-03a fixture artifact and exact NetworkNT/JVM pins. Prefer after a qualified Agent build is available.
**Scope and steps.** Separate Agent PR at the CanonicalContractValidator test boundary. Run identical fixture bytes, normalize nominated categories and report parser differences distinctly from wire acceptance and creative domain rules.
**Tests and done.** Automate parity, unsupported versions and local-only resolution. Manually compare representative rejects and compatibility windows. Done when declared behavior aligns or gaps are documented and adjudicated. No new runtime coupling or policy authority. Revert consumer test integration only.

### CA-04a — Production-profile RFC · EP-08 · P2 future profile gate

**Status and dependencies.** Proposed/unaccepted/unpublished. Requires real producer and consumer evidence. Prefer CA-03a/b and EP-06 findings.
**Scope and steps.** Separate proposal PR in docs/adr/ and fixture examples to evaluate AI-generated, live-action and hybrid workflows. Separate production method from asset origin and preserve unknown provenance and supported inputs.
**Tests and done.** Run existing validation against legacy examples; manually review three representative producer/consumer scenarios and rights boundaries. Done with approved minimal requirements and compatibility decision. No schema or authority change. Withdraw or revise proposal without affecting consumers.

### CA-04b — Qualified schema evolution · EP-09 · P2 consumer-dependent

**Status and dependencies.** Proposed/unaccepted/unpublished. Requires approved CA-04a, compatible producer/reader design and CA-03 qualification.
**Scope and steps.** Separate schema PR in contracts/, fixtures/compatibility/ and docs/VERSIONING.md. Implement minimum approved fields, choose explicit wire/version policy and supply safe migration examples if necessary.
**Tests and done.** Automate legacy and new reader/producer cases, migration and three-channel checks. Manually review asset origin, rights and output preservation. Done with accepted exact fixtures and separate release approval. Keep old readers and artifacts; roll back producer enablement before withdrawing reader support. No inferred grants.

### CA-05 — Portable metadata evolution · EP-12 · P2 use-case gated

**Status and dependencies.** Proposed/unaccepted/unpublished. Requires specific producer/consumer need for provenance, rights or handoff. Use CA-04b only when dependent on profiles.
**Scope and steps.** One incremental PR per concrete capability covering docs/VERSIONING.md and fixtures/compatibility/, with contracts/ updates only if validated as necessary. Keep Agent operational state, credentials and execution grants outside wire scope.
**Tests and done.** Automate both directions and negative rights/provenance fixtures; manually review interpretation and portable export. Done with an approved support window and separately verified publication prerequisites. Prefer reader-first rollout; revert new emission while retaining supported readers.

The [historical roadmap](https://github.com/universal-ai-film/universal-ai-film-contracts/blob/229deb0b329ad6dc81c9ce34b839949e80fa1040/docs/ROADMAP.md) preserves the prior extraction, publication and research context. Candidate formats such as Fountain/FDX, OpenTimelineIO, C2PA and OpenUSD require concrete consumer evidence. No new version, release or implementation beyond documentation is authorized by C-DOC.

## Player handoff — deferred

[Player](https://github.com/universal-ai-film/.github/blob/main/EXECUTION-PLAN.md#track-g--player) is the final product to implement, after Studio and acceptance of the preceding product milestones. This planning entry adds no dependency to current releases.

Define a versioned interchange format only when Studio has concrete exports. Test a linear film, a branching film with two endings and a broken destination. Preserve compatibility for existing projects without interactive metadata.

### Player research after P3

Start from two concrete Studio exports. Test stable identifiers for decisions, cuts and story revisions, then test how a sequel can declare which earlier outcomes it understands. A reader must distinguish optional history from required story data. Demonstrate that an older linear film still plays and an incompatible sequel offers a safe starting point. Publish shared schemas only after producer and consumer examples agree.


## Creative intelligence ecosystem coordination (2027-01-01)

Review existing Contracts 1.0 compatibility for creative intent, approved decisions, shot plans and revisions with DIR-10/AGT-67. Add only demonstrated missing fields through backward-compatible evolution; no speculative schema changes.

See [AGT-65](https://universal-ai-film.atlassian.net/browse/AGT-65) and [ecosystem roadmap amendment](https://universal-ai-film.atlassian.net/wiki/spaces/UAF/pages/524289). Preserve existing epics and release gates.
