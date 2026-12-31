"""The parts every shop page shares: the site frame copied from templates.html,
the slim shop bar, the cards and the buying panel.

Used by build-shop.py, build-templates.py and build-products.py. Product facts,
prices and checkout links live in bin/shop-data.json.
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
DOWNLOADS = "https://app.lemonsqueezy.com/my-orders"
FINE = "Paid once, in US dollars. Tax is added at checkout if it applies. Digital purchases aren’t refundable."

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


def usd(n):
    return f"US${n:,}"


def ld(obj):
    return ('<script type="application/ld+json">' + json.dumps(obj, ensure_ascii=False).replace("</", "<\\/")
            + "</script>")


def stamp(rel):
    """The same content hash bin/bust-cache.py writes."""
    return f"{rel}?v={hashlib.sha1((ROOT / rel).read_bytes()).hexdigest()[:10]}"


def deeper(fragment, up):
    """Point the site-root links in a fragment copied from templates.html up `up`."""
    if not up:
        return fragment
    return re.sub(r'\b(href|src|srcset)="(?!https?:|mailto:|tel:|data:|#|\.\./|/)([^"]*)"',
                  lambda m: f'{m.group(1)}="{up}{m.group(2)}"', fragment)


def bar(current, up):
    """current is templates, plugins or kits; "" for the shop front."""
    links = [("templates", "Templates", "templates.html"), ("plugins", "Plugins", "plugins/"),
             ("kits", "Kits", "shop/document-kits/")]
    here = "".join(f'<a href="{up}{href}"' + (' aria-current="page"' if k == current else "") + f">{name}</a>"
                   for k, name, href in links)
    help_name = {"plugins": "Plugin", "templates": "Template", "kits": "Document kit"}.get(current, "Order")
    return f'''<nav class="sh-bar" aria-label="Shop">
      <div class="sh-bar-in">
        <div class="sh-bar-set">{here}</div>
        <details class="sh-orders"><summary>Orders &amp; help</summary>
          <div><p>Use the email address you used at checkout to find your files.</p>
          <a href="{DOWNLOADS}" target="_blank" rel="noopener">Your downloads</a>
          <a class="sh-support" href="{up}index.html?about=shop%20support%20-%20{help_name.replace(' ', '%20')}#contact">Ask about an order</a></div>
        </details>
      </div>
    </nav>'''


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


def cover(kit, up):
    tall = " tall" if kit["slug"] == "small-charity-impact-kit" else ""
    return f'<img class="sh-cover{tall}" src="{up}shop/assets/{kit["slug"]}/{kit["pages"][0][0]}.jpg" alt="" loading="lazy" decoding="async">'


def drawing(plugin):
    return plugin["drawing"].replace('class="draw"', 'class="sh-draw"', 1)


# ---------- The frame ----------
def shell():
    src = read("templates.html")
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
    if not websites:  # templates.html marks Websites as current; shop pages mark nothing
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


# ---------- The buying panel ----------
def buy_data(slugs, up):
    """What js/shop.js needs for the products that can be bought on a page."""
    out = {}
    for p in shop["plugins"]:
        if p["slug"] in slugs:
            out[p["slug"]] = {"name": p["name"], "kind": "plugin", "one": p["one"], "many": p["many"],
                              "checkout": p["checkout"], "pics": [f"{up}shop/assets/stills/plugin-{p['slug']}.webp"],
                              "steps": p["steps"], "docs": f"{up}plugins/docs/{p['slug']}/"}
    b = shop["bundle"]
    if "bundle" in slugs:
        out["bundle"] = {"name": b["name"], "kind": "bundle", "one": b["one"], "many": b["many"],
                         "checkout": b["checkout"],
                         "pics": [f"{up}shop/assets/stills/plugin-{p['slug']}.webp" for p in shop["plugins"]],
                         "docs": f"{up}plugins/docs/"}
    for k in shop["kits"]:
        if k["slug"] in slugs:
            out[k["slug"]] = {"name": k["name"], "kind": "kit", "one": k["price"], "checkout": k["checkout"],
                              "pics": [f"{up}shop/assets/{k['slug']}/{k['pages'][0][0]}.jpg"],
                              "licence": k["licence"], "files": k["files"]}
    return out


def panel(slugs, up):
    data = {"items": buy_data(slugs, up), "plans": shop["plans"], "fine": FINE}
    blob = json.dumps(data, ensure_ascii=False, separators=(",", ":")).replace("</", "<\\/")
    return f'''
    <dialog class="sh-panel" id="shPanel" aria-labelledby="shPanelTitle">
      <div class="sh-panel-in">
        <div class="sh-panel-top"><h2 id="shPanelTitle" tabindex="-1">Buy</h2><button type="button" class="sh-close" data-close>Close</button></div>
        <div class="sh-panel-body" id="shPanelBody"></div>
      </div>
    </dialog>
    <script type="application/json" id="shData">{blob}</script>'''


def buy_link(slug, checkout, label, price, cls="sh-btn sh-btn-red"):
    """A real link to the single-licence checkout, so buying works without JavaScript."""
    return f'<a class="{cls}" href="{checkout["single"]}" data-buy="{slug}" data-price="{price}">{label}</a>'


# ---------- Writing ----------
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
