#!/usr/bin/env python3
"""Assemble a separate-origin, public-files-only, non-indexable review copy."""
from pathlib import Path
import shutil
import sys

dest=Path(sys.argv[1]).resolve()
if dest.exists():
    raise SystemExit("Preview destination already exists")
dest.mkdir(parents=True)
for name in ("index.html","privacy.html","manifest.json","sw.js","icon.svg"):
    shutil.copy2(name,dest/name)
for name in ("assets","css","js","guides"):
    shutil.copytree(name,dest/name)
(dest/"robots.txt").write_text("User-agent: *\nDisallow: /\n",encoding="utf-8")
banner='<div role="note" style="background:#49316b;color:white;text-align:center;font:600 14px system-ui;padding:8px">SOS review preview — NOT the live site. Please use fictional information only.</div>'
for p in dest.rglob("*.html"):
    html=p.read_text(encoding="utf-8")
    html=html.replace("</head>", '<meta name="robots" content="noindex,nofollow">\n</head>',1)
    end=html.index(">",html.index("<body"))+1
    html=html[:end]+banner+html[end:]
    p.write_text(html,encoding="utf-8")
for forbidden in ("docs","tools","app","store",".github","_config.yml"):
    assert not (dest/forbidden).exists()
print(f"Review preview assembled: {sum(1 for _ in dest.rglob('*.html'))} non-indexable pages")
