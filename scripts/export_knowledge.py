"""Export standalone, deterministic CppRecall Markdown knowledge archives."""
import argparse
import hashlib
import json
import re
from pathlib import Path
from zipfile import ZIP_DEFLATED, ZipFile, ZipInfo

ROOT = Path(__file__).resolve().parents[1]
PACK_ID = "cpprecall-core-zh-cn"


def export(version: str, destination: Path) -> int:
    if not re.fullmatch(r"[0-9]+\.[0-9]+\.[0-9]+", version):
        raise ValueError("Knowledge version must be MAJOR.MINOR.PATCH")
    records = []
    payloads = {}
    ids = set()
    related = []
    for path in sorted((ROOT / "knowledge").rglob("*.md")):
        # Normalize newlines so the archive is reproducible across checkouts.
        source = path.read_text(encoding="utf-8-sig")
        match = re.match(r"^---\n(.*?)\n---\n", source, re.S)
        if not match:
            raise ValueError(f"Missing front matter: {path}")
        meta = dict(line.split(":", 1) for line in match[1].splitlines())
        entry_id = meta["id"].strip()
        if not re.fullmatch(r"[a-z0-9][a-z0-9-]*", entry_id) or entry_id in ids:
            raise ValueError(f"Invalid/duplicate entry ID: {entry_id}")
        ids.add(entry_id)
        related.extend((entry_id, v.strip()) for v in meta.get("related", "").split(",") if v.strip())
        name = f"entries/{entry_id}.md"
        payload = source.encode("utf-8")
        payloads[name] = payload
        records.append({"id": entry_id, "path": name, "sha256": hashlib.sha256(payload).hexdigest()})
    if not records:
        raise ValueError("Cannot export an empty knowledge pack")
    for entry_id, target in related:
        if target not in ids or target == entry_id:
            raise ValueError(f"Invalid reference {entry_id} -> {target}")
    manifest = {
        "format": "cpprecall-knowledge-pack",
        "schema_version": 1,
        "pack_id": PACK_ID,
        "version": version,
        "locale": "zh-CN",
        "entry_count": len(records),
        "entries": sorted(records, key=lambda r: r["id"]),
    }
    payloads["manifest.json"] = (json.dumps(manifest, ensure_ascii=False, indent=2) + "\n").encode("utf-8")
    destination.parent.mkdir(parents=True, exist_ok=True)
    with ZipFile(destination, "w") as archive:
        for name, payload in sorted(payloads.items()):
            info = ZipInfo(name, date_time=(1980, 1, 1, 0, 0, 0))
            info.compress_type = ZIP_DEFLATED
            archive.writestr(info, payload)
    # Confirm every archived byte matches its manifest digest.
    with ZipFile(destination) as archive:
        if archive.testzip() is not None:
            raise ValueError("Archive integrity check failed")
        for record in records:
            if hashlib.sha256(archive.read(record["path"])).hexdigest() != record["sha256"]:
                raise ValueError(f"Digest mismatch: {record['id']}")
    return len(records)


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--version", default="0.1.0", help="Content version, independent of the app version")
    args = parser.parse_args()
    if not re.fullmatch(r"[0-9]+\.[0-9]+\.[0-9]+", args.version):
        parser.error("--version must be MAJOR.MINOR.PATCH")
    output = ROOT / "artifacts" / f"{PACK_ID}-{args.version}.zip"
    count = export(args.version, output)
    print(f"Exported {count} entries to {output} ({output.stat().st_size:,} bytes)")
