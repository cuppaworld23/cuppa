"""Build the Cuppa site from the content edited in Decap CMS."""
from pathlib import Path
from string import Template
from html import escape
import json
import re
import shutil

ROOT = Path(__file__).resolve().parent
OUT = ROOT / "public"

def safe(value):
    return escape(str(value), quote=True)

def colour(value):
    if not re.fullmatch(r"#[0-9a-fA-F]{6}", str(value)):
        raise ValueError("Brand colours must use six-digit hex values.")
    return value

def main():
    data = json.loads((ROOT / "content/home.json").read_text(encoding="utf-8"))
    fields = {k: safe(v) for k, v in data.items() if isinstance(v, str)}
    email = data["email"]
    if not re.fullmatch(r"[^\s@<>]+@[^\s@<>]+\.[^\s@<>]+", email):
        raise ValueError("Please enter a valid contact email.")
    fields["interest_tags"] = "".join("<span>" + safe(item["text"]) + "</span>" for item in data["interests"])
    fields["about_list"] = "\n".join("<li>" + safe(item["text"]) + "</li>" for item in data["about_points"])
    fields["brand_styles"] = ":root{" + ";".join("--" + key + ":" + colour(data[key]) for key in ("teal", "espresso", "caramel")) + "}"
    page = Template((ROOT / "templates/home.html").read_text(encoding="utf-8")).substitute(fields)
    OUT.mkdir(exist_ok=True)
    (OUT / "index.html").write_text(page, encoding="utf-8")
    for name in ("styles.css", "app.js", "companions.svg", "logo.svg"):
        shutil.copy2(ROOT / name, OUT / name)
    for name in ("admin", "uploads"):
        src = ROOT / name
        dest = OUT / name
        if dest.exists():
            shutil.rmtree(dest)
        shutil.copytree(src, dest, ignore=shutil.ignore_patterns(".gitkeep"))
    print("Cuppa website built in public/")

if __name__ == "__main__":
    main()
