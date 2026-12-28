#!/usr/bin/env python3
"""Extract embedded raster data URIs into deterministic, content-addressed assets."""
from pathlib import Path
import base64
import hashlib
import re

ROOT = Path(__file__).resolve().parents[1]
JS = ROOT / "js" / "legacy.js"
ASSETS = ROOT / "assets"
ASSETS.mkdir(exist_ok=True)

pattern = re.compile(r"data:(image/(?:png|jpeg|webp|gif));base64,([A-Za-z0-9+/=\\r\\n]+)", re.I)
mime_ext = {"image/png": "png", "image/jpeg": "jpg", "image/webp": "webp", "image/gif": "gif"}
source = JS.read_text(encoding="utf-8")
created = {}

def replace(match):
    mime = match.group(1).lower()
    raw = base64.b64decode(re.sub(r"\\s+", "", match.group(2)), validate=True)
    digest = hashlib.sha256(raw).hexdigest()[:20]
    name = f"embedded-{digest}.{mime_ext[mime]}"
    target = ASSETS / name
    if target.exists() and target.read_bytes() != raw:
        raise SystemExit(f"Asset hash collision: {name}")
    if not target.exists():
        target.write_bytes(raw)
    created[name] = len(raw)
    return "assets/" + name

updated, count = pattern.subn(replace, source)
JS.write_text(updated, encoding="utf-8")
print(f"Extracted {count} embedded images ({len(created)} unique files, {sum(created.values())} bytes).")
