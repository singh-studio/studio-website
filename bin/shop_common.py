"""The parts every shop page shares: the site frame copied from website-templates/index.html,
and the cards.

Used by build-templates.py. The mount colours live in bin/shop-data.json. The plugin
shop and its builders are in git at the tag plugin-shop-parked.
"""
import hashlib
import html
import importlib.util
import json
import pathlib
import re
import sys

ROOT = pathlib.Path(__file__).resolve().parent.parent
SITE = "https://www.singhstudio.co.nz/"

shop = json.loads((ROOT / "bin/shop-data.json").read_text(encoding="utf-8"))


def esc(s):
    return html.escape(s, quote=True)


def read(rel):
    return (ROOT / rel).read_text(encoding="utf-8")


def one(pattern, text, what):
    m = re.search(pattern, text, re.S)
    if not m:
        raise SystemExit(f"shop build: could not find {what}")
    return m.group(1)


def ld(obj):
    return ('<script type="application/ld+json">' + json.dumps(obj, ensure_ascii=False).replace("</", "<\\/")
            + "</script>")


def stamp(rel):
    """The same content hash bin/bust-cache.py writes."""
    return f"{rel}?v={hashlib.sha1((ROOT / rel).read_bytes()).hexdigest()[:10]}"


def rewrite(fragment, change):
    """Run `change` over every local address in a fragment's links and pictures."""
    def one_attr(m):
        name, value = m.groups()
        if name == "srcset":
            value = ", ".join(" ".join([change(c.split()[0]), *c.split()[1:]]) for c in value.split(",") if c.strip())
        else:
            value = change(value)
        return f'{name}="{value}"'
    return re.sub(r'(?<![\w-])(href|src|data-src|srcset)="(?!https?:|mailto:|tel:|data:|[#?/])([^"]+)"', one_attr, fragment)


def rootward(fragment):
    """website-templates/index.html sits one folder down; give its addresses as the site root sees them."""
    return rewrite(fragment, lambda u: u.removeprefix("../") or "./" if u.startswith("../") else "website-templates/" + u.removeprefix("./"))


def deeper(fragment, up):
    """Point the site-root links in a fragment up `up`."""
    if not up:
        return fragment
    return rewrite(fragment, lambda u: u if u.startswith("../") else up + ("" if u == "./" else u))


def card(href, art, mount, title, sub, price="", attrs=""):
    price = f'<span class="sh-price">{price}</span>' if price else ""
    return f'''<a class="sh-card" href="{href}"{attrs}>
        <span class="sh-art" style="--mount:{mount}" aria-hidden="true">{art}</span>
        <span class="sh-t"><span class="sh-title">{title}</span><span class="sh-sub">{sub}</span>{price}</span>
      </a>'''


def screen(template_id, up, eager=False, first=False):
    load = "eager" if eager else "lazy"
    priority = ' fetchpriority="high"' if first else ""
    base = f"{up}shop/assets/cards/{template_id}"
    return (f'<img class="sh-screen" src="{base}.webp" srcset="{base}-560.webp 560w, {base}.webp 900w" '
            f'sizes="(max-width: 700px) 72vw, (max-width: 1099px) 35vw, (max-width: 1700px) 24vw, 420px" alt="" width="900" height="1055" '
            f'loading="{load}"{priority} decoding="async">')


# ---------- The frame ----------
def shell():
    src = rootward(read("website-templates/index.html"))
    return {
        "links": re.findall(r'<link rel="(?:icon|apple-touch-icon|preload|stylesheet)"[^>]*>', src),
        "top": one(r"<body[^>]*>(.*?)<main id=\"main\"[^>]*>", src, "the nav"),
        "end": one(r"</main>(.*?)<script src=", src, "the footer"),
    }


def with_cta(end):
    """The footer's contact band, pointing where the footer's own Contact link does."""
    href = one(r'<li><a href="([^"]*)">Contact</a>', end, "the footer's Contact link")
    return end.replace('<footer class="footer">', f'''<footer class="footer">
    <div class="ft-cta">
      <h2>Have something in mind?</h2>
      <a class="ft-btn" href="{href}">Talk to Kris</a>
    </div>''', 1)


def page(up, head, main, extra_css=(), scripts=("js/accordion.js", "js/main.js", "js/shop.js"), after="", note="", websites=False, cta=False):
    """A whole page. `head` is the list of the page's own title, meta, canonical and JSON-LD tags."""
    s = shell()
    if not websites:  # the templates page marks Websites as current; shop pages mark nothing
        s["top"] = s["top"].replace(' aria-current="page"', "")
    links = [deeper(x, up) for x in s["links"] if "css/templates.css" not in x and "css/shop.css" not in x and "css/inner.css" not in x]
    # the stamps are taken fresh, so this matches whether or not bust-cache has run
    links = [re.sub(r'css/style\.css(\?v=[0-9a-f]+)?', lambda m: stamp("css/style.css"), x) for x in links]
    links += [f'<link rel="stylesheet" href="{up}{stamp(c)}">' for c in (*extra_css, "css/shop.css")]
    js = "\n  ".join(f'<script src="{up}{stamp(j)}" defer></script>' for j in scripts)
    head_html = "\n  ".join([*head, *links])
    end = deeper(s["end"], up).rstrip()
    if cta:  # for pages that don't already end with a form or a call to action
        end = with_cta(end)
    return f'''<!DOCTYPE html>
<!-- {note} -->
<html lang="en-NZ" class="in" data-theme="light">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta name="color-scheme" content="light">
  <style>html{{background:#ebe8e5}}</style>
  <meta name="theme-color" content="#ebe8e5">
  {head_html}
  <noscript><style>[data-reveal]{{opacity:1;transform:none}}</style></noscript>
  <link rel="stylesheet" href="{up}{stamp("css/inner.css")}">
</head>
<body>{deeper(s["top"], up)}<main id="main" class="sh">
{main}
  </main>{end}

  {js}{after}
</body>
</html>
'''


def finish(pages):
    """Write {path: text}, or with --check report what is out of date."""
    check = "--check" in sys.argv[1:]
    stale = []
    spec = importlib.util.spec_from_file_location("build_share", ROOT / "bin/build-share.py")
    share = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(share)
    for rel, text in pages.items():
        text = share.with_share(rel, text)
        path = ROOT / rel
        if path.exists() and path.read_text(encoding="utf-8") == text:
            continue
        stale.append(rel)
        if not check:
            path.parent.mkdir(parents=True, exist_ok=True)
            path.write_text(text, encoding="utf-8")
    name = pathlib.Path(sys.argv[0]).name
    if check and stale:
        print(f"out of date (run python3 bin/{name}): " + ", ".join(stale))
        sys.exit(1)
    print(f"{name}: {len(pages)} pages up to date" if check else f"{name}: {len(pages)} pages, {len(stale)} written")
