#!/usr/bin/env python3
"""Write the plugin pages, the document kits page and the kit pages.

    python3 bin/build-products.py           # write the pages
    python3 bin/build-products.py --check   # exit 1 if any page is out of date

Written: plugins/index.html, plugins/<slug>/ (six), plugins/bundle/,
shop/document-kits/ and shop/<kit>/ (three). Product facts, prices, checkout
links, steps, features, questions and head tags are all in bin/shop-data.json.
The nav and footer are copied from templates.html. The demos, docs, guides,
licence, privacy and support pages are not touched.

These replace the pages the plugin store build (Plugins/store) used to write
into plugins/, so do not sync that build over the top of them.
"""
from shop_common import SITE, bar, buy_link, card, cover, drawing, esc, finish, ld, page, panel, shop, usd

NOTE = "Written by bin/build-products.py from bin/shop-data.json. Edit those, then run it."
plugins = shop["plugins"]
bundle = shop["bundle"]
kits = shop["kits"]


def make(up, head, main, cta=False):
    return page(up, head, main, note=NOTE, cta=cta)


def faqs(items):
    return "\n".join(f'        <details class="sh-q"><summary>{f["q"]}</summary><p>{f["a"]}</p></details>' for f in items)


def section(anchor, title, body):
    return f'''      <section class="sh-sec" id="{anchor}" aria-labelledby="{anchor}Title">
        <h2 id="{anchor}Title">{title}</h2>
{body}
      </section>'''


def steps(items):
    return '        <ol class="sh-steps">\n' + "\n".join(f"          <li>{s}</li>" for s in items) + "\n        </ol>"


def back(href, label):
    return f'<a class="sh-back sh-link" href="{href}">{label}</a>'


def facts(items):
    return '<ul class="sh-facts">' + "".join(f"<li>{f}</li>" for f in items) + "</ul>"


# ---------- plugins/ ----------
def plugins_index():
    up = "../"
    cards = "\n      ".join(
        card(f"{p['slug']}/", drawing(p), p["mount"], p["name"], p["line"], usd(p["one"]),
             f' data-track="select_item" data-track-label="{p["slug"]}" data-item="{p["slug"]}"') for p in plugins)
    info = shop["pluginsIndex"]
    install = f"        <p>{info['installNote']}</p>\n" + steps(info["steps"])
    main = f'''    {bar("plugins", up)}
    <div class="sh-pane">
      <header class="sh-head">
        <h1>Squarespace plugins</h1>
        <p>One file you paste into your site. Pay once, updates included.</p>
      </header>
      <div class="sh-grid">
      {cards}
      </div>
      <div class="sh-bundle" id="bundle">
        <div><h2>All six plugins, {usd(bundle["one"])}</h2><p>{bundle["line"]}</p></div>
        <p class="sh-requires">Requires Squarespace Core or higher, or a legacy plan with JavaScript. Basic and Personal won’t run this plugin.</p>
        {buy_link("bundle", bundle["checkout"], "Buy all six", bundle["one"], "sh-btn sh-btn-line")}
      </div>
{section("install", "How to install", install)}
{section("faq", "Questions", faqs(info["faqs"]))}
      <p class="sh-small">{info["pricesNote"]}</p>
      <p class="sh-links"><a href="docs/">Docs</a><a href="guides/">Guides</a><a href="support/">Support</a><a href="licence/">Licence and terms</a><a href="privacy/">Privacy</a><a href="changelog/">Changelog</a></p>
    </div>{panel(["bundle"], up)}'''
    return make(up, info["head"], main, cta=True)


# ---------- plugins/<slug>/ ----------
def licences(p):
    blocks = "\n".join(
        f'''          <div><h3>{plan["title"]}, {usd(price)}</h3><p>{plan["for"]}</p>
            <ul>{"".join(f"<li>{x}</li>" for x in plan["points"])}</ul></div>'''
        for plan, price in zip(p["licences"], (p["one"], p["many"])))
    return f'''        <p>{p["priceIntro"]}</p>
        <div class="sh-two">
{blocks}
        </div>
        <noscript><p><a class="sh-link" href="{p["checkout"]["unlimited"]}">Buy unlimited for {usd(p["many"])}</a></p></noscript>
        <p><a class="sh-inline" href="{p["installMail"]}" data-track="install_click" data-track-label="{p["name"]}">{p["install"]}</a></p>
        <p>Prices are in US dollars. Checkout shows your local currency and adds any tax that applies where you are.</p>
        <p class="sh-links"><a href="../bundle/">All six plugins, {usd(bundle["one"])}</a><a href="../licence/">Licence and terms</a><a href="../support/">Support</a><a href="../privacy/">Privacy</a></p>'''


def plugin_page(p):
    up = "../../"
    slug = p["slug"]
    features = "\n".join(f'          <div><h3>{f["title"]}</h3><p>{f["text"]}</p></div>' for f in p["features"])
    does = f'''        <p>{p["lede"]} {p["summary"]}</p>
        <p>{p["fits"]}</p>
        <p>For: {p["audience"][0].lower() + p["audience"][1:]}.</p>
        <div class="sh-two">
{features}
        </div>'''
    install = f'''        <p>{p["installTitle"]} {p["guideNote"]}</p>
{steps(p["steps"])}
        <p>{p["need"]}</p>
        <p><a class="sh-link" href="../docs/{slug}/">Read the install guide</a></p>'''
    main = f'''    {bar("plugins", up)}
    <div class="sh-pane sh-one" data-product="{slug}" data-name="{esc(p["name"])}" data-price="{p["one"]}">
      {back("../", "All plugins")}
      <div class="sh-split sh-split-plug">
        <div class="sh-info">
          <h1>{p["name"]}</h1>
          <p class="sh-line">{p["line"]}</p>
          {facts(p["facts"])}
          <p class="sh-requires">Requires Squarespace Core or higher, or a legacy plan with JavaScript. Basic and Personal won’t run this plugin.</p>
          {buy_link(slug, p["checkout"], "Buy for " + usd(p["one"]), p["one"])}
          <a class="sh-link sh-more" href="#features">Full details</a>
        </div>
        <div class="sh-stagecol" id="demo">
          <div class="sh-stage"><div class="sh-view" data-src="demo/?embed=1" data-title="{esc(p["name"])} demo"><img src="{up}shop/assets/stills/plugin-{slug}.webp" alt="{esc(p["name"])} on a website"></div></div>
          <p class="sh-stage-note">This is the real plugin running on a made-up website. Try it.</p>
          <button type="button" class="sh-btn sh-btn-line sh-try" data-demo="demo/?embed=1" data-title="{esc(p["name"])}" data-track="demo_click" data-track-label="buybox" hidden>Try the demo</button>
        </div>
      </div>
{section("features", "What it does", does)}
{section("install", "Install", install)}
{section("faq", "Questions", faqs(p["faqs"]))}
{section("pricing", "Licences and price", licences(p))}
    </div>{panel([slug, "bundle"], up)}
    <dialog class="sh-demo" id="shDemo" aria-labelledby="shDemoTitle">
      <div class="sh-panel-top"><h2 id="shDemoTitle"></h2><button type="button" class="sh-close" data-close>Close</button></div>
    </dialog>'''
    return make(up, p["head"], main)


# ---------- plugins/bundle/ ----------
def bundle_page():
    up = "../../"
    b = bundle
    six = "".join(f'<span style="--mount:{p["mount"]}">{drawing(p)}</span>' for p in plugins)
    names = ", ".join(f'<a class="sh-inline" href="../{p["slug"]}/">{p["name"]}</a>' for p in plugins)
    body = f'''        <p>{b["lede"]}</p>
        <p>{names}.</p>
        <p>{usd(b["one"])} for one website ({b["apart"][0]}). {usd(b["many"])} for unlimited websites ({b["apart"][1]}).</p>
        <noscript><p><a class="sh-link" href="{b["checkout"]["unlimited"]}">Buy unlimited for {usd(b["many"])}</a></p></noscript>
        <p><a class="sh-inline" href="{b["installMail"]}" data-track="install_click" data-track-label="a plugin from the library">{b["install"]}</a></p>
        <p>Prices are in US dollars. Checkout shows your local currency and adds any tax that applies where you are.</p>
        <p class="sh-links"><a href="../docs/">Install guides</a><a href="../licence/">Licence and terms</a><a href="../support/">Support</a><a href="../privacy/">Privacy</a></p>'''
    main = f'''    {bar("plugins", up)}
    <div class="sh-pane sh-one" data-product="bundle" data-name="{esc(b["name"])}" data-price="{b["one"]}">
      {back("../", "All plugins")}
      <div class="sh-split">
        <div class="sh-six" aria-hidden="true">{six}</div>
        <div class="sh-info">
          <h1>{b["name"]}</h1>
          <p class="sh-line">{b["line"]}</p>
          {facts(b["boxFacts"])}
          <p class="sh-cost">{usd(b["one"])}</p>
          <p class="sh-requires">Requires Squarespace Core or higher, or a legacy plan with JavaScript. Basic and Personal won’t run this plugin.</p>
          {buy_link("bundle", b["checkout"], "Buy all six", b["one"])}
        </div>
      </div>
{section("pricing", "Licences and price", body)}
{section("faq", "Questions", faqs(b["faqs"]))}
    </div>{panel(["bundle"], up)}'''
    return make(up, b["head"], main, cta=True)


# ---------- shop/document-kits/ ----------
def kits_index():
    up = "../../"
    title = "Document kits | Singh Studio"
    low = usd(min(k["price"] for k in kits))
    desc = f"Editable reports, handovers and proposals from {low}. Fill them in yourself in Word, PowerPoint and Excel."
    url = SITE + "shop/document-kits/"
    crumbs = {"@context": "https://schema.org", "@type": "BreadcrumbList", "itemListElement": [
        {"@type": "ListItem", "position": i, "name": n, "item": SITE + u}
        for i, (n, u) in enumerate([("Home", ""), ("Shop", "shop/"), ("Document kits", "shop/document-kits/")], 1)]}
    image = f"{SITE}shop/assets/{kits[0]['slug']}/{kits[0]['pages'][0][0]}.jpg"
    head = [f"<title>{title}</title>", f'<meta name="description" content="{desc}">',
            f'<link rel="canonical" href="{url}">', '<meta property="og:type" content="website">',
            '<meta property="og:site_name" content="Singh Studio">', f'<meta property="og:title" content="{title}">',
            f'<meta property="og:description" content="{desc}">', f'<meta property="og:url" content="{url}">',
            f'<meta property="og:image" content="{image}">',
            '<meta name="twitter:card" content="summary_large_image">',
            ld(crumbs)]
    cards = "\n      ".join(
        card(f"../{k['slug']}/", cover(k, up), k["mount"], k["name"], k["short"], usd(k["price"]),
             f' data-track="shop_view" data-track-label="{k["slug"]}"') for k in kits)
    main = f'''    {bar("kits", up)}
    <div class="sh-pane">
      <header class="sh-head">
        <h1>Document kits</h1>
        <p>Fill them in yourself in Word, PowerPoint and Excel.</p>
      </header>
      <div class="sh-grid">
      {cards}
      </div>
    </div>'''
    return make(up, head, main, cta=True)


# ---------- shop/<kit>/ ----------
def kit_page(k):
    up = "../../"
    pics = "".join(
        f'<img src="../assets/{k["slug"]}/{name}.jpg" alt="{esc(alt)}"' + (' loading="lazy" hidden' if i else "") + ">"
        for i, (name, alt) in enumerate(k["pages"]))
    specs = "".join(f"<div><dt>{a}</dt><dd>{b}</dd></div>" for a, b in k["specs"])
    details = "\n".join(
        section(anchor, s["title"], "        " + s["html"].replace('href="/shop/licences/"', 'href="../licences/"'))
        for anchor, s in zip(("included", "software", "licence", "before"), k["sections"]))
    main = f'''    {bar("kits", up)}
    <div class="sh-pane sh-one" data-product="{k["slug"]}" data-name="{esc(k["name"])}" data-price="{k["price"]}">
      {back("../document-kits/", "All kits")}
      <div class="sh-split">
        <div class="sh-viewer">
          <div class="sh-mount sh-mount-kit" style="--mount:{k["mount"]}">{pics}</div>
          <div class="sh-pager" hidden><button type="button" data-step="-1">Previous</button><span aria-live="polite">1 of {len(k["pages"])}</span><button type="button" data-step="1">Next</button></div>
          <p class="sh-stage-note">{k["previewNote"]}</p>
        </div>
        <div class="sh-info">
          <h1>{k["name"]}</h1>
          <p class="sh-line">{k["line"]}</p>
          <p class="sh-muted">{k["files"]}</p>
          <p class="sh-muted">{k["licence"]}</p>
          {buy_link(k["slug"], k["checkout"], "Buy for " + usd(k["price"]), k["price"])}
          <a class="sh-link" href="#included">What’s in it</a>
          <p class="sh-muted">{k["purchaseNote"]}</p>
          <dl class="sh-specs">{specs}</dl>
        </div>
      </div>
{details}
    </div>{panel([k["slug"]], up)}'''
    return make(up, k["head"], main, cta=True)


pages = {"plugins/index.html": plugins_index(), "plugins/bundle/index.html": bundle_page(),
         "shop/document-kits/index.html": kits_index()}
pages.update({f"plugins/{p['slug']}/index.html": plugin_page(p) for p in plugins})
pages.update({f"shop/{k['slug']}/index.html": kit_page(k) for k in kits})
finish(pages)
