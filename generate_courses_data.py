from __future__ import annotations

import json
import os
from datetime import date
from pathlib import Path

ROOT = Path(__file__).resolve().parent
SITE_ROOT = ROOT

SECTIONS = [
    {
        "id": "html-en",
        "label": "English (HTML)",
        "description": "HTML files ready to open in a browser.",
        "base": "Data course HTML",
        "pattern": "*.html",
        "kind": "html",
    },
    {
        "id": "ipynb-en",
        "label": "English Version",
        "description": "Original notebooks in English.",
        "base": "Data course",
        "pattern": "*.ipynb",
        "kind": "ipynb",
    },
    {
        "id": "ipynb-fr",
        "label": "French Version",
        "description": "Notebooks en francais.",
        "base": "Data course Fr",
        "pattern": "*.ipynb",
        "kind": "ipynb",
    },
]


def build_data() -> dict:
    sections = []
    for section in SECTIONS:
        base = ROOT / section["base"]
        items = []
        for path in sorted(base.rglob(section["pattern"])):
            if ".ipynb_checkpoints" in path.parts:
                continue
            rel_path = path.relative_to(ROOT).as_posix()
            site_rel = os.path.relpath(path, SITE_ROOT).replace(os.sep, "/")
            group = path.parent.relative_to(base).as_posix()
            if group == ".":
                group = "General"
            title = path.stem.replace("_", " ")
            item = {
                "title": title,
                "path": site_rel,
                "group": group,
                "kind": section["kind"],
            }
            if section["kind"] == "ipynb":
                item["jupyterPath"] = rel_path
            items.append(item)

        section_copy = dict(section)
        section_copy.pop("pattern", None)
        section_copy["items"] = items
        sections.append(section_copy)

    return {
        "generatedAt": date.today().isoformat(),
        "sections": sections,
    }


def main() -> None:
    payload = build_data()
    out_path = SITE_ROOT / "courses-data.js"
    out_path.write_text(
        "window.COURSE_DATA = "
        + json.dumps(payload, ensure_ascii=True, indent=2)
        + ";\n",
        encoding="utf-8",
    )


if __name__ == "__main__":
    main()
