# Local distribution build

Use Node 22, Maven 3.10.2, JDK 25 and Python 3.12. Python is a build-only standard-library ZIP verifier, not a consumer dependency.

Run npm ci --ignore-scripts and npm test before packaging.

```sh
mvn -B package
python3 scripts/package-contracts.py target/universal-ai-film-contracts-1.0.0-SNAPSHOT.jar target/contracts.zip
```

Both archives contain the canonical schema bytes, license and provenance. Maven metadata supplies artifact identity; ZIP version.properties copies Maven coordinates. CI compares two clean builds on the same runner. Cross-platform reproducibility is not established by this check.

The snapshot is not a published release. Maven Central is selected; remote consumer resolution remains a separate acceptance task.
