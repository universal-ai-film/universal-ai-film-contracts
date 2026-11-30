"""Verify exact canonical schema bytes across npm and Maven distributions."""
import json
import pathlib
import sys
import tarfile
import zipfile

expected = {
    "contracts/project-bible.schema.json",
    "contracts/handoff.schema.json",
    "contracts/project-snapshot.schema.json",
    "contracts/skill-package.schema.json",
}
with tarfile.open(sys.argv[1], "r:gz") as npm, zipfile.ZipFile(sys.argv[2]) as jar:
    members = npm.getmembers()
    names = [m.name for m in members]
    assert len(names) == len(set(names)), "Duplicate npm archive entries"
    allowed = {"package/" + p for p in expected | {
        "package.json", "README.md", "LICENSE", "docs/PROVENANCE.md"
    }}
    assert set(names) <= allowed and all(m.isfile() for m in members), "Unexpected npm payload"
    assert {"package/" + p for p in expected} <= set(names)
    assert {p for p in jar.namelist() if p.startswith("contracts/") and p.endswith(".json")} == expected
    metadata = json.load(npm.extractfile("package/package.json"))
    assert metadata["name"] == "@universal-ai-film/contracts"
    assert metadata["version"] == "1.0.0"
    assert not metadata.get("dependencies") and not metadata.get("private")
    for path in sorted(expected):
        data = npm.extractfile("package/" + path).read()
        assert data == jar.read(path), f"Schema mismatch: {path}"
        if len(sys.argv) > 3:
            assert data == (pathlib.Path(sys.argv[3]) / path).read_bytes(), path
        else:
            assert data == pathlib.Path(path).read_bytes(), path
        print(f"Verified {path}")
