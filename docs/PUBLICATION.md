# Maven Central publication

Only the explicit `central-release` Maven profile enables signing and Central staging. Normal CI must not activate this profile or receive publication credentials. Central automatic publication is disabled.

Before staging, approve a non-SNAPSHOT release candidate on main, validate all artifacts and verify the exact release tag. Never activate the profile for a snapshot or unreviewed ref. The release workflow will enforce these checks before accessing credentials.

Configure a dedicated GPG signing key, distribute its public key as required by Central, and generate a Central Portal user token. Keep private keys, passphrases and token credentials out of source, logs and chat. The intended GitHub environment secrets are CENTRAL_USERNAME, CENTRAL_PASSWORD, GPG_PRIVATE_KEY and GPG_PASSPHRASE. Do not configure secrets for ordinary PR jobs. The release workflow and secret handling are a separate increment.

The profile uses the Central server ID `central` and GPG best-practices mode. The future manually dispatched release workflow must configure the Maven settings server, import the signing key securely, and invoke the wrapper with the explicit profile. No deployment command is part of ordinary CI.

After staging, inspect the deployment in Central Portal, verify validation and approve publication manually. A validated deployment is not a published release. After publication, verify the artifact through an independent unauthenticated Maven consumer and compare the published JAR with the accepted candidate. Publish the matching portable ZIP and SHA-256 checksums through GitHub Releases only with owner approval.

References: https://central.sonatype.org/publish/requirements/ and https://central.sonatype.org/publish/publish-portal-maven/.

Status: configuration proposed; signed build and remote staging not yet verified.

## Manual staging workflow

After explicit release approval, dispatch Stage Maven Central release on the matching stable vX.Y.Z tag. The workflow checks ancestry on main and POM version, runs reusable credential-free validation, then accesses the maven-central environment. Restrict that environment to approved release tags and configure required reviewers where available. Review the exact tagged workflow before dispatch. The workflow stages only; approve publication separately in Central Portal. Download the workflow artifact for the portable ZIP and checksums. Never rerun an uncertain deployment before checking Central Portal for an existing deployment.

Signed execution and remote staging remain unverified until an approved release run.
