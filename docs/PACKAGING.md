# Local distribution build

Use Node 22, JDK 25 and Python 3.12. The Maven Wrapper pins Maven 3.10.2 with distribution SHA-256 verification. On Windows use mvnw.cmd instead of sh mvnw. Python is a build-only standard-library ZIP verifier, not a consumer dependency.

Run npm ci --ignore-scripts and npm test before packaging.

```sh
sh mvnw -B package
python3 scripts/package-contracts.py target/universal-ai-film-contracts-1.0.0.jar target/contracts.zip
```

Both archives contain the canonical schema bytes, license and provenance. Maven metadata supplies artifact identity; ZIP version.properties copies Maven coordinates. CI compares two clean builds on the same runner. Cross-platform reproducibility is not established by this check.

The stable-version candidate is not a published release. Maven Central is selected; remote consumer resolution remains a separate acceptance task.

The Maven package phase also attaches a sources JAR containing the canonical JSON schema sources and license, and a javadoc-classified JAR containing the actual Markdown project documentation and license. There is no Java API to document. CI verifies the companion payload bytes, inventory and repeat-build reproducibility. Signing and publishing remain separate.
