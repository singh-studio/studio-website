#!/usr/bin/env python3
"""Stamp the stylesheet and script references with a content hash.

GitHub Pages lets browsers cache every file for 10 minutes, so after a
deploy a returning visitor can get the new HTML with the old script or
stylesheet. Run this before every push that changes either file:

    python3 bin/bust-cache.py
"""
import hashlib
import pathlib
import re
import subprocess

ROOT = pathlib.Path(__file__).resolve().parent.parent


def loaded_js():
    """Local scripts loaded directly by the Signature and Experience pages."""
    found = []
    for page in [*ROOT.glob("signature/**/*.html"), *ROOT.glob("experience/**/*.html")]:
        tags = re.findall(r"<script[^>]*>", page.read_text(encoding="utf-8"))
        # data-src is the lazy-loaded half of a loader script.
        for src in re.findall(r'\s(?:data-)?src="(?!https?:|//)([^"?]+\.js)', " ".join(tags)):
            target = (page.parent / src).resolve()
            if target.is_relative_to(ROOT):
                found.append(target.relative_to(ROOT).as_posix())
    return sorted(set(found))


ASSETS = [rel for rel in dict.fromkeys((
    "css/style.css", "js/main.js", "js/accordion.js",
    "css/templates.css", "js/templates.js",
    "css/case.css", "js/case.js",
    "css/shop.css", "js/shop.js",
    "css/websites.css", "js/websites.js", "js/estimate.js", "js/showcase.js",
    "css/signature.css", "css/experience.css",
    "css/home.css", "js/home.js", "css/inner.css", "css/kris.css", "css/guide.css", "js/guide.js",
    *loaded_js(),
)) if (ROOT / rel).exists()]


def short_hash(rel):
    return hashlib.sha1((ROOT / rel).read_bytes()).hexdigest()[:10]


def main():
    stamps = {rel: short_hash(rel) for rel in ASSETS}
    files = subprocess.run(
        ["git", "ls-files", "-z", "--cached", "--others", "--exclude-standard", "*.html"],
        cwd=ROOT, capture_output=True, text=True, check=True
    ).stdout.split("\0")
    changed = 0
    for f in files:
        path = ROOT / f
        if not f or not path.is_file():
            continue
        text = path.read_text(encoding="utf-8")
        new = text
        for rel, h in stamps.items():
            new = re.sub(r'((?:\.\./)*' + re.escape(rel) + r')(\?v=[0-9a-f]+)?"', r'\1?v=' + h + '"', new)
        if new != text:
            path.write_text(new, encoding="utf-8")
            changed += 1
    print(f"stamped {changed} pages: " + ", ".join(f"{k}?v={v}" for k, v in stamps.items()))


if __name__ == "__main__":
    main()
