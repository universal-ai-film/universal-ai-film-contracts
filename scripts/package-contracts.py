"""Build and verify portable contract artifacts without third-party Python packages."""
from pathlib import Path
import hashlib
import sys
import zipfile

root = Path(__file__).resolve().parents[1]
payload = {p.relative_to(root).as_posix(): p.read_bytes()
           for p in sorted((root / "contracts").glob("*.schema.json"))}
assert payload, "No schemas found"
for name in ("LICENSE", "docs/PROVENANCE.md"):
    payload[name] = (root / name).read_bytes()

jar, portable = map(Path, sys.argv[1:])
with zipfile.ZipFile(jar) as archive:
    names = archive.namelist()
    assert len(names) == len(set(names)), "Duplicate JAR entries"
    for name, data in payload.items():
        assert archive.read(name) == data, name
    metadata = {"META-INF/MANIFEST.MF",
                "META-INF/maven/io.github.universal-ai-film/universal-ai-film-contracts/pom.xml",
                "META-INF/maven/io.github.universal-ai-film/universal-ai-film-contracts/pom.properties"}
    assert set(n for n in names if not n.endswith("/")) == set(payload) | metadata
    version = archive.read("META-INF/maven/io.github.universal-ai-film/universal-ai-film-contracts/pom.properties")
payload["version.properties"] = version
portable.parent.mkdir(parents=True, exist_ok=True)
with zipfile.ZipFile(portable, "w", compression=zipfile.ZIP_STORED) as archive:
    for name, data in sorted(payload.items()):
        info = zipfile.ZipInfo(name, (2026, 11, 29, 0, 0, 0))
        info.create_system = 3
        info.external_attr = 0o100644 << 16
        archive.writestr(info, data)
with zipfile.ZipFile(portable) as archive:
    assert sorted(archive.namelist()) == sorted(payload)
    for name, data in payload.items():
        assert archive.read(name) == data, name
for artifact in (jar, portable):
    print(hashlib.sha256(artifact.read_bytes()).hexdigest(), artifact.name)

# Companion archives contain real schema sources and Markdown documentation.
for classifier, expected in (
    ("sources", {k: v for k, v in payload.items()
                 if k.startswith("contracts/") or k == "LICENSE"}),
    ("javadoc", {p.relative_to(root).as_posix(): p.read_bytes()
                 for p in [root / "README.md", root / "LICENSE",
                           *sorted((root / "docs").glob("*.md"))]}),
):
    companion = jar.with_name(jar.stem + "-" + classifier + ".jar")
    with zipfile.ZipFile(companion) as archive:
        names = archive.namelist()
        assert len(names) == len(set(names)), classifier
        assert set(n for n in names if not n.endswith("/")) == set(expected) | metadata, classifier
        for name, data in expected.items():
            assert archive.read(name) == data, name
    print(hashlib.sha256(companion.read_bytes()).hexdigest(), companion.name)
