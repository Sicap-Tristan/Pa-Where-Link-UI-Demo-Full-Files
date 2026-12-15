#!/usr/bin/env python3
"""Export the legal texts used in the app to Markdown files in docs/legal/.

The app keeps the Terms of Use, Privacy Notice, both rental agreements and
the legal basis in src/js/data/legal.js. This script turns them into
documents that can be printed, reviewed by a lawyer or attached to the paper.

Usage:  python3 tools/export_legal.py
"""
import json
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
SRC = ROOT / "src" / "js" / "data" / "legal.js"
OUT = ROOT / "docs" / "legal"
FILES = {"terms": "terms-of-use.md", "privacy": "privacy-notice.md",
         "renter": "equipment-rental-agreement.md", "owner": "owner-listing-agreement.md"}


def load() -> dict:
    text = SRC.read_text(encoding="utf-8")
    start = text.index("const AG=") + len("const AG=")
    return json.loads(text[start:].strip().rstrip(";"))


def main() -> None:
    ag = load()
    OUT.mkdir(parents=True, exist_ok=True)
    note = ag["note"]
    for key, name in FILES.items():
        doc = ag[key]
        lines = [f"# {doc['title']}", "", doc["intro"], ""]
        lines += [f"{i}. **{title}.** {body}" for i, (title, body) in enumerate(doc["c"], 1)]
        lines += ["", f"_{note}_", ""]
        (OUT / name).write_text("\n".join(lines), encoding="utf-8")
    basis = ["# Legal basis", "", "The Philippine laws, regulations and local rules each clause is built on.", ""]
    for law, summary, used in ag["basis"]:
        basis += [f"## {law}", "", summary, "", f"**Used in:** {used}", ""]
    basis += [f"_{note}_", ""]
    (OUT / "legal-basis.md").write_text("\n".join(basis), encoding="utf-8")
    print(f"Wrote {len(FILES) + 1} documents to {OUT.relative_to(ROOT)}")


if __name__ == "__main__":
    main()
