#!/usr/bin/env python3
"""Build Pa-Where Link into one self-contained file.

Reads src/index.html, inlines every stylesheet and script it links to
(in the same order), and writes dist/index.html plus the manifest and icons.
The single file is what gets hosted online and shared for offline use.

Usage:  python3 tools/build.py
"""
import re
import shutil
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
SRC = ROOT / "src"
DIST = ROOT / "dist"
STATIC = ["manifest.webmanifest", "icon-180.png", "icon-192.png", "icon-512.png"]

CSS_LINK = re.compile(r'<link rel="stylesheet" href="(css/[^"]+)">')
JS_TAG = re.compile(r'<script src="(js/[^"]+)"></script>')


def body_of(path: Path) -> str:
    """File contents without its one-line header comment."""
    text = path.read_text(encoding="utf-8")
    first, _, rest = text.partition("\n")
    if first.startswith("/*") and first.endswith("*/"):
        return rest
    return text


def build() -> Path:
    html = (SRC / "index.html").read_text(encoding="utf-8")
    lines = html.split("\n")
    out, css, js = [], [], []
    for line in lines:
        m_css, m_js = CSS_LINK.fullmatch(line), JS_TAG.fullmatch(line)
        if m_css:
            css.append(body_of(SRC / m_css.group(1)))
            continue
        if m_js:
            js.append(body_of(SRC / m_js.group(1)))
            continue
        if line == "</head><body>" and css:
            out.append("<style>\n" + "".join(css) + "</style></head><body>")
            continue
        if line == "</body></html>" and js:
            out.append("<script>\n" + "".join(js) + "</script></body></html>")
            continue
        out.append(line)

    DIST.mkdir(exist_ok=True)
    target = DIST / "index.html"
    target.write_text("\n".join(out), encoding="utf-8")
    for name in STATIC:
        shutil.copy2(SRC / name, DIST / name)
    # Tells GitHub Pages to serve the files as they are (no Jekyll processing).
    (DIST / ".nojekyll").write_text("", encoding="utf-8")
    return target


if __name__ == "__main__":
    t = build()
    size = t.stat().st_size / 1024
    print(f"Built {t.relative_to(ROOT)} ({size:.0f} KB) from {len(list((SRC / 'css').glob('*.css')))} stylesheets "
          f"and {len(list((SRC / 'js').rglob('*.js')))} scripts")
    sys.exit(0)
