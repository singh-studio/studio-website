#!/usr/bin/env python3
"""Write the plugin pages.

    python3 bin/build-products.py           # write the pages
    python3 bin/build-products.py --check   # exit 1 if any page is out of date

Written: plugins/index.html, plugins/<slug>/ (six) and plugins/bundle/.
Product facts, prices, checkout links, steps, features, questions and head tags are all in bin/shop-data.json.
The nav and footer are copied from templates.html. The demos, docs, guides,
licence, privacy and support pages are not touched.

These replace the pages the plugin store build (Plugins/store) used to write
into plugins/, so do not sync that build over the top of them.
"""
from shop_common import SITE, bar, buy_link, card, drawing, esc, finish, ld, page, panel, shop, usd

NOTE = "Written by bin/build-products.py from bin/shop-data.json. Edit those, then run it."
plugins = shop["plugins"]
bundle = shop["bundle"]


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


pages = {"plugins/index.html": plugins_index(), "plugins/bundle/index.html": bundle_page()}
pages.update({f"plugins/{p['slug']}/index.html": plugin_page(p) for p in plugins})
finish(pages)
