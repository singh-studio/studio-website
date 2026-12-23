#!/usr/bin/env python3
"""Bring the template demo sites into templates/<slug>/.

    python3 bin/import-templates.py [slug ...]        all 13 when no slug is given

For each site it runs the source kit's build (Templates/kit/build.py) into a
temporary folder and replaces templates/<slug>/ with the result. templates/kit/
is copied only when it is missing or differs. Only what a visitor needs comes
across: pages, css, js, the sized images and the favicon.

The source folder is ../Templates beside the website repo (or beside its
_worktrees folder); set TEMPLATES_SRC to point somewhere else.
"""
import filecmp
import os
import pathlib
import re
import shutil
import subprocess
import sys
import tempfile

ROOT = pathlib.Path(__file__).resolve().parent.parent
SLUGS = ["toolbelt", "counter", "pass", "fieldhouse", "treatment-room", "mirror", "chapel",
         "sandpit", "lodge", "ledger", "storefront", "folio", "programme"]


def source():
    if os.environ.get("TEMPLATES_SRC"):
        return pathlib.Path(os.environ["TEMPLATES_SRC"])
    for parent in ROOT.parents:
        if (parent / "Templates" / "kit" / "build.py").is_file():
            return parent / "Templates"
    raise SystemExit("import-templates: cannot find the Templates folder; set TEMPLATES_SRC")


def files(folder):
    return {p.relative_to(folder).as_posix(): p for p in sorted(folder.rglob("*"))
            if p.is_file() and not p.name.startswith(".")}


def same(a, b):
    fa, fb = files(a), files(b)
    return fa.keys() == fb.keys() and all(filecmp.cmp(fa[k], fb[k], shallow=False) for k in fa)


def prune(built):
    """Drop sized photos no page, script or style names (replaced shots the source still keeps)."""
    text = "".join(p.read_text(encoding="utf-8") for p in built.rglob("*") if p.suffix in (".html", ".js", ".css"))
    for p in sorted((built / "img").glob("*")):
        if p.name not in text and re.sub(r"-(640|1200|2000)$", "", p.stem) not in text:
            p.unlink()


def replace(built, dest):
    """Swap dest for built, leaving it alone when nothing differs."""
    if dest.is_dir() and same(built, dest):
        return False
    if dest.exists():
        shutil.rmtree(dest)
    for rel, path in files(built).items():
        out = dest / rel
        out.parent.mkdir(parents=True, exist_ok=True)
        shutil.copyfile(path, out)
    return True


def main(argv):
    slugs = argv or SLUGS
    unknown = [s for s in slugs if s not in SLUGS]
    if unknown:
        raise SystemExit("import-templates: unknown slug " + ", ".join(unknown))
    src = source()
    env = {k: v for k, v in os.environ.items() if k != "TEMPLATE_BASE_URL"}
    env["PYTHONDONTWRITEBYTECODE"] = "1"
    with tempfile.TemporaryDirectory() as tmp:
        for slug in slugs:
            subprocess.run([sys.executable, str(src / "kit" / "build.py"), slug, "--out", tmp],
                           check=True, env=env, stdout=subprocess.DEVNULL)
            built = pathlib.Path(tmp) / "templates" / slug
            prune(built)
            changed = replace(built, ROOT / "templates" / slug)
            print(f"{slug}: {'imported' if changed else 'unchanged'}")
        kit, dest = pathlib.Path(tmp) / "templates" / "kit", ROOT / "templates" / "kit"
        was = "missing" if not dest.is_dir() else "different"
        print(f"templates/kit/ was {was}; copied from the source kit" if replace(kit, dest)
              else "templates/kit/ already matches the source kit")


if __name__ == "__main__":
    main(sys.argv[1:])
