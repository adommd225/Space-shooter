#!/usr/bin/env python3
"""Lossless extraction of the legacy inline CSS and JavaScript."""
from pathlib import Path
import re
root = Path(__file__).resolve().parents[1]
html = root / "index.html"
source = html.read_text(encoding="utf-8")
style_re = re.compile(r"<style\b[^>]*>([\s\S]*?)</style\s*>", re.I)
script_re = re.compile(r"<script\b([^>]*)>([\s\S]*?)</script\s*>", re.I)
styles = style_re.findall(source)
scripts = script_re.findall(source)
if len(styles) != 18 or len(scripts) != 3:
    raise SystemExit(f"Unexpected source structure: {len(styles)} CSS blocks, {len(scripts)} JS blocks")
if any(attrs.strip() for attrs, _ in scripts):
    raise SystemExit("Script attributes found; aborting to avoid behavior changes")
(root / "css").mkdir(exist_ok=True)
(root / "js").mkdir(exist_ok=True)
(root / "css/legacy.css").write_text("\n\n/* extracted style block */\n\n".join(styles), encoding="utf-8")
(root / "js/legacy.js").write_text("\n\n/* extracted script block */\n\n".join(body for _, body in scripts), encoding="utf-8")
source = style_re.sub("", source)
source = source.replace("</head>", '<link rel="stylesheet" href="css/legacy.css">\n</head>', 1)
source = script_re.sub("", source)
source = source.replace("</body>", '<script src="js/legacy.js"></script>\n</body>', 1)
html.write_text(source, encoding="utf-8")
print("Extracted 18 style blocks and 3 script blocks.")

# Trigger workflow after registering it on the default branch.

# Trigger corrected extraction workflow.
