#!/usr/bin/env python3
"""Write shop/index.html, the one front door for everything on sale.

Stdlib only. Run after editing bin/templates-data.json, templates.html's head, nav
or footer, plugins/index.html or a kit page in shop/:

    python3 bin/build-shop.py           # write the page
    python3 bin/build-shop.py --check   # exit 1 if the page is out of date

The head, nav and footer are copied from templates.html. Names, prices, pictures
and one-line descriptions come from the data file, plugins/index.html and the kit
pages, so none of them are typed in here.
"""
import html
import json
import pathlib
import re
import sys

ROOT = pathlib.Path(__file__).resolve().parent.parent
SITE = "https://www.singhstudio.co.nz/"
OUT = ROOT / "shop/index.html"

FEATURED = ["toolbelt", "counter", "treatment-room", "commons", "storefront", "lodge"]
KITS = ["small-charity-impact-kit", "website-handover-kit", "community-event-sponsorship-kit"]
WORDS = "no one two three four five six seven eight nine ten eleven twelve".split()

data = json.loads((ROOT / "bin/templates-data.json").read_text(encoding="utf-8"))
prices = data["prices"]
live = [t for t in data["templates"] if t["status"] == "live"]
by_id = {t["id"]: t for t in live}


def read(rel):
    return (ROOT / rel).read_text(encoding="utf-8")


def one(pattern, text, what):
    m = re.search(pattern, text, re.S)
    if not m:
        raise SystemExit(f"build-shop: could not find {what}")
    return m.group(1)


def esc(s):
    return html.escape(s, quote=True)


def plain(s):
    return html.unescape(re.sub(r"<[^>]+>", "", s)).strip()


def nzd(n):
    return f"NZ${n:,}"


def usd(n):
    return f"US${n:,}"


def word(n):
    return WORDS[n] if n < len(WORDS) else str(n)


def base_price(t):
    return prices["edition"] if t["id"] == "edition" else prices["standard"]


# ---------- What is on sale ----------
def read_plugins():
    src = read("plugins/index.html")
    found = []
    for attrs, body in re.findall(r'<article class="tile[^"]*"([^>]*)>(.*?)</article>', src, re.S):
        slug = one(r'data-slug="([^"]+)"', attrs, "a plugin slug")
        found.append({
            "slug": slug,
            "name": plain(one(r'data-name="([^"]+)"', attrs, f"{slug}'s name")),
            "price": int(one(r'data-price="(\d+)"', attrs, f"{slug}'s price")),
            "img": "../plugins/" + one(r'<img src="([^"]+)"', body, f"{slug}'s picture"),
            "line": plain(one(r'<p class="tile-line">(.*?)</p>', body, f"{slug}'s description")),
        })
    if not found:
        raise SystemExit("build-shop: found no plugins on plugins/index.html")
    bundle = int(one(r'data-buy="bundle:single" data-price="(\d+)"', src, "the bundle price"))
    return found, bundle


def read_kit(slug):
    src = read(f"shop/{slug}/index.html")
    img = one(r'class="main-preview"[^>]*><img src="/shop/([^"]+)"', src, f"{slug}'s picture")
    return {
        "slug": slug,
        "name": plain(one(r"<h1>(.*?)</h1>", src, f"{slug}'s name")),
        "price": int(one(r'data-buy="' + slug + r'" data-price="(\d+)"', src, f"{slug}'s price")),
        "img": img,
        "line": plain(one(r'<p class="product-description">(.*?)</p>', src, f"{slug}'s description")),
        "files": plain(one(r"<dt>Files</dt><dd>(.*?)</dd>", src, f"{slug}'s file types")),
    }


plugins, bundle_price = read_plugins()
kits = [read_kit(s) for s in KITS]
missing = [i for i in FEATURED if i not in by_id]
if missing:
    raise SystemExit(f"build-shop: featured templates not live: {missing}")

from_template = nzd(min(base_price(t) for t in live))
from_plugin = usd(min(p["price"] for p in plugins))
from_kit = usd(min(k["price"] for k in kits))
saving = sum(p["price"] for p in plugins) - bundle_price


# ---------- Cards ----------
def template_card(t):
    """The same markup as a card on templates.html, one folder down."""
    shots = t["shots"]
    base, big = "../" + shots["card"], "../" + shots["desktop"]
    sizes = "(min-width:1100px) 31vw, 47vw"
    made = f'<span class="tx-made">From {nzd(base_price(t))}</span>' if t["id"] == "edition" else ""
    return f'''<a class="tx-card" href="../website-templates/{t['slug']}/" data-id="{t['id']}" data-group="{t['group']}" data-alt="../{shots['phone']}" data-track="template_view" data-track-label="{t['id']}">
          <span class="tx-shot"><picture><source type="image/webp" srcset="{base}.webp 960w, {big}.webp 1920w" sizes="{sizes}"><img src="{base}.jpg" srcset="{base}.jpg 960w, {big}.jpg 1920w" sizes="{sizes}" width="960" height="1125" alt="" loading="lazy" decoding="async"></picture></span>
          <span class="tx-name">{esc(t['name'])}</span>
          <span class="tx-for">{esc(t['for'])}</span>{made}
        </a>'''


def product_card(href, img, size, name, line, extra, kind):
    return f'''<a class="tx-card" href="{href}" data-track="shop_view" data-track-label="{href.strip('./').split('/')[-1]}">
          <span class="tx-shot tx-shot-{kind}"><img src="{img}" width="{size[0]}" height="{size[1]}" alt="" loading="lazy" decoding="async"></span>
          <span class="tx-name">{esc(name)}</span>
          <span class="tx-for">{esc(line)}</span>
          {extra}
        </a>'''


def plugin_card(p):
    return product_card(f"../plugins/{p['slug']}/", p["img"], (1280, 800), p["name"], p["line"],
                        f'<span class="tx-made">{usd(p["price"])}</span>', "wide")


def file_names(files):
    """The programs people know, from the kit page's own list of formats."""
    known = [n for ext, n in (("PPTX", "PowerPoint"), ("DOCX", "Word"), ("XLSX", "Excel"), ("PDF", "PDF")) if ext in files]
    return ", ".join(known[:-1]) + " and " + known[-1]


def kit_card(k):
    return product_card(f"{k['slug']}/", k["img"], (1600, 1200), k["name"], k["line"],
                        f'<span class="tx-made">{usd(k["price"])}</span><span class="tx-files">{esc(file_names(k["files"]))}</span>', "kit")


def grid(cards):
    return '<div class="tx-grid">\n        ' + "\n        ".join(cards) + "\n      </div>"


# ---------- Head ----------
def ld(obj):
    return ('  <script type="application/ld+json">\n  '
            + json.dumps(obj, ensure_ascii=False, indent=2).replace("</", "<\\/").replace("\n", "\n  ")
            + "\n  </script>")


def head_block():
    title = "Shop: website templates, plugins and kits | Singh Studio"
    desc = (f"Website templates I set up for you from {from_template}, Squarespace plugins from {from_plugin} "
            f"and document kits from {from_kit}, all from Singh Studio.")
    items = ([(by_id[i]["name"], f"website-templates/{by_id[i]['slug']}/") for i in FEATURED]
             + [("Website templates", "templates.html")]
             + [(p["name"], f"plugins/{p['slug']}/") for p in plugins]
             + [("Plugin bundle", "plugins/bundle/"), ("Squarespace plugins", "plugins/")]
             + [(k["name"], f"shop/{k['slug']}/") for k in kits])
    item_list = {"@context": "https://schema.org", "@type": "ItemList", "name": "Singh Studio shop",
                 "itemListElement": [{"@type": "ListItem", "position": i, "name": n, "url": SITE + u}
                                     for i, (n, u) in enumerate(items, 1)]}
    crumbs = {"@context": "https://schema.org", "@type": "BreadcrumbList", "itemListElement": [
        {"@type": "ListItem", "position": i, "name": n, "item": SITE + u}
        for i, (n, u) in enumerate([("Home", ""), ("Shop", "shop/")], 1)]}
    return f'''  <title>{esc(title)}</title>
  <meta name="description" content="{esc(desc)}">
  <meta property="og:title" content="{esc(title)}">
  <meta property="og:description" content="{esc(desc)}">
  <meta property="og:url" content="{SITE}shop/">
{ld(item_list)}
{ld(crumbs)}'''


def deeper(fragment):
    """Point the site-root links in a copied fragment one folder up."""
    return re.sub(r'\b(href|src)="(?!https?:|mailto:|tel:|data:|#|\.\./|/)([^"]*)"', r'\1="../\2"', fragment)


# ---------- Page ----------
def build():
    shell = read("templates.html")
    rest_of_head = one(r"<!-- /build:head -->(.*?)</head>", shell, "the shared head")
    rest_of_head, n = re.subn(r'<link rel="canonical" href="[^"]*">',
                              f'<link rel="canonical" href="{SITE}shop/">', rest_of_head)
    if n != 1:
        raise SystemExit("build-shop: templates.html has no canonical link to replace")
    rest_of_head = deeper(rest_of_head)
    body_top = deeper(one(r"<body>(.*?)<main id=\"main\">", shell, "the nav"))
    body_end = deeper(one(r"</main>(.*?)</body>", shell, "the footer"))

    main = f'''
    <header class="tx-hero tx-shop-hero">
      <h1 class="sub-title tx-title">Shop</h1>
      <p class="tx-lede">I set up websites for you, and sell plugins and document kits you can use yourself.</p>
      <nav class="tx-jump" aria-label="On this page">
        <a class="tx-a" href="#templates">Website templates, from {from_template}</a>
        <a class="tx-a" href="#plugins">Squarespace plugins, from {from_plugin}</a>
        <a class="tx-a" href="#kits">Document kits, from {from_kit}</a>
      </nav>
    </header>

    <div id="catalogue">
    <section class="tx-sec tx-shelf" id="templates" aria-labelledby="txTemplates">
      <h2 class="tx-h2" id="txTemplates">Website templates</h2>
      <p>Choose a design, try your name and colours on it, and I’ll build it for you.</p>
      <form class="tx-find" method="get" action="../templates.html">
        <div class="se-sentence tx-sentence">
          <label for="txFor">I need a website for a</label>
          <input class="se-blank tx-input" id="txFor" name="for" type="text" placeholder="plumber" size="10" maxlength="60" autocomplete="off" autocapitalize="none" spellcheck="false">
        </div>
        <button class="tx-btn tx-btn-line" type="submit">Find one</button>
      </form>
      {grid([template_card(by_id[i]) for i in FEATURED])}
      <p class="tx-more"><a class="tx-btn tx-btn-solid" href="../templates.html">See all {len(live)} templates</a></p>
    </section>

    <section class="tx-sec tx-shelf" id="plugins" aria-labelledby="txPlugins">
      <h2 class="tx-h2" id="txPlugins">Squarespace plugins</h2>
      <p>Each plugin is one file you paste into your Squarespace site. You pay once, in US dollars.</p>
      {grid([plugin_card(p) for p in plugins])}
      <div class="tx-bundle">
        <a class="tx-bundle-main" href="../plugins/bundle/"><strong>All {word(len(plugins))} plugins, {usd(bundle_price)}</strong> <span>Save {usd(saving)}</span></a>
        <a class="tx-a" href="../plugins/">More about the plugins</a>
      </div>
    </section>

    <section class="tx-sec tx-shelf" id="kits" aria-labelledby="txKits">
      <h2 class="tx-h2" id="txKits">Document kits</h2>
      <p>Ready-made documents that you fill in yourself. You pay once, in US dollars.</p>
      {grid([kit_card(k) for k in kits])}
    </section>
    </div>

    <section class="tx-sec tx-close tx-unsure" aria-labelledby="txUnsure">
      <div>
        <h2 class="tx-h2" id="txUnsure">Help choosing</h2>
        <p>Tell me what you need and I’ll suggest which one suits you.</p>
      </div>
      <a class="tx-btn tx-btn-solid" href="../index.html#contact" data-track="book_click" data-track-label="shop-close">Get in touch</a>
    </section>

    <p class="tx-note">Template prices are in New Zealand dollars. Plugins and document kits are in US dollars, with any tax shown at checkout.</p>
  '''

    # Old ?category= links from the kit and plugin pages, and bookmarks.
    old_links = '''  <script>(function(){var c=new URLSearchParams(location.search).get("category"),to=c==="templates"?"kits":c==="plugins"?"plugins":"";if(to&&(!location.hash||location.hash==="#catalogue"))location.replace(location.search+"#"+to)})()</script>
'''

    return f'''<!DOCTYPE html>
<!-- Written by bin/build-shop.py. Edit that, then run it. -->
<html lang="en-NZ">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
{head_block()}{rest_of_head}</head>
<body>{body_top}<main id="main">{main}</main>{body_end.rstrip()}
{old_links}</body>
</html>
'''


page = build()
if "--check" in sys.argv[1:]:
    current = OUT.read_text(encoding="utf-8") if OUT.exists() else ""
    if current != page:
        print("shop/index.html is out of date: run python3 bin/build-shop.py")
        sys.exit(1)
    print("shop/index.html is up to date")
elif OUT.exists() and OUT.read_text(encoding="utf-8") == page:
    print("shop/index.html unchanged")
else:
    OUT.write_text(page, encoding="utf-8")
    print("shop/index.html written")
