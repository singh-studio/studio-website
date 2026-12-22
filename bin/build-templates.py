#!/usr/bin/env python3
"""Write templates.html and website-templates/<slug>/index.html from bin/templates-data.json.

Stdlib only. Run after editing the data file, templates.html's nav or footer,
the Template tier on services/, or plugin prices:

    python3 bin/build-templates.py

templates.html keeps its own head, nav and footer; only the parts between the
build markers are written. The template pages copy that head, nav and footer.
Entries with status "soon" build no page and are counted nowhere (their keywords
still feed the finder, which says there is no template for them yet).
"""
import html
import json
import pathlib
import re
from urllib.parse import quote

ROOT = pathlib.Path(__file__).resolve().parent.parent
SITE = "https://www.singhstudio.co.nz/"
PRICE = 3500
PRICE_TEXT = "NZ$3,500"
SQSP = "Your Squarespace plan is separate and paid to them, about NZ$228 a year."
OUT = "website-templates"

data = json.loads((ROOT / "bin/templates-data.json").read_text(encoding="utf-8"))
live = [t for t in data["templates"] if t["status"] == "live"]
by_id = {t["id"]: t for t in live}


def esc(s):
    return html.escape(s, quote=True)


def read(rel):
    return (ROOT / rel).read_text(encoding="utf-8")


def one(pattern, text, what):
    m = re.search(pattern, text, re.S)
    if not m:
        raise SystemExit(f"build-templates: could not find {what}")
    return m.group(1)


def demo_link(demo, setup=None, palette=None):
    """The only place a demo deep link is made: <demo>#look=s=<setup>&p=<palette>."""
    params = "&".join(f"{k}={quote(v)}" for k, v in (("s", setup), ("p", palette)) if v)
    return demo + ("#look=" + params if params else "")


def enquiry_link(t):
    return "index.html?about=" + quote(t["name"] + " template") + "#contact"


def page_path(t):
    return f"{OUT}/{t['slug']}/"


def picture(t, kind, up, sizes, alt="", eager=False):
    """A <picture> with webp and jpg. kind is card, phone or moment."""
    base = up + t["shots"][kind]
    w, h = {"card": (960, 1125), "phone": (600, 1298), "moment": (1440, 960)}[kind]
    load = "eager" if eager else "lazy"
    webp, jpg = base + ".webp", base + ".jpg"
    extra_w = extra_j = ""
    if kind == "card":
        big = up + t["shots"]["desktop"]
        webp = f"{base}.webp 960w, {big}.webp 1920w"
        extra_j = f' srcset="{base}.jpg 960w, {big}.jpg 1920w" sizes="{sizes}"'
        extra_w = f' sizes="{sizes}"'
    return (f'<picture><source type="image/webp" srcset="{webp}"{extra_w}>'
            f'<img src="{jpg}"{extra_j} width="{w}" height="{h}" alt="{esc(alt)}" loading="{load}" decoding="async"></picture>')


def card(t, href, up, pic_up, sizes, eager=False):
    made = '<span class="tx-made">Made to measure</span>' if t.get("custom") else ""
    return f'''<a class="tx-card" href="{up}{href}" data-id="{t['id']}" data-group="{t['group']}" data-alt="{pic_up}{t['shots']['phone']}" data-track="template_view" data-track-label="{t['id']}">
          <span class="tx-shot">{picture(t, "card", pic_up, sizes, eager=eager)}</span>
          <span class="tx-name">{esc(t['name'])}</span>
          <span class="tx-for">{esc(t['for'])}</span>{made}
        </a>'''


def ld(obj):
    return ('  <script type="application/ld+json">\n  '
            + json.dumps(obj, ensure_ascii=False, indent=2).replace("</", "<\\/").replace("\n", "\n  ")
            + "\n  </script>")


def crumbs_ld(items):
    return {"@context": "https://schema.org", "@type": "BreadcrumbList", "itemListElement": [
        {"@type": "ListItem", "position": i, "name": n, "item": SITE + u} for i, (n, u) in enumerate(items, 1)]}


def faq_html(pairs):
    return "\n".join(
        f'        <details class="tx-q"><summary>{esc(f["q"])}</summary><p>{f["a_html"] if "a_html" in f else esc(f["a"])}</p></details>'
        for f in pairs)


# ---------- What the site already says ----------
services = read("services/index.html")
tier = one(r'id="om-template">(.*?)</div>', services, "the Template tier on services/")
covers = re.findall(r"<li>(.*?)</li>", tier, re.S)
weeks = one(r'<p class="tg-meta">(.*?)</p>', tier, "the Template tier's timing")
if one(r'for="site-template">.*?<span class="sv-amt">(.*?)</span>', services, "the Template price") != PRICE_TEXT:
    raise SystemExit("build-templates: the Template price on services/ no longer matches PRICE")

plugins = {slug: (name, price) for slug, price, name in re.findall(
    r'data-buy="([\w-]+):single" data-price="(\d+)" data-name="([^"]+)"', read("plugins/index.html"))}

WORDS = "no one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen".split()
count = len(live)
count_word = WORDS[count] if count < len(WORDS) else str(count)


# ---------- templates.html ----------
def index_page():
    src = read("templates.html")
    title = "Website templates for charities and small business | Singh Studio"
    quoted = " and ".join(t["name"] for t in live if t.get("custom"))
    desc = (f"Website templates I set up for you in Squarespace, most for {PRICE_TEXT}, "
            f"with {count_word} starting points and a working demo of each.")
    item_list = {"@context": "https://schema.org", "@type": "ItemList", "name": "Singh Studio website templates",
                 "itemListElement": [{"@type": "ListItem", "position": i, "name": t["name"], "url": SITE + page_path(t)}
                                     for i, t in enumerate(live, 1)]}
    head = f'''<!-- build:head -->
  <title>{esc(title)}</title>
  <meta name="description" content="{esc(desc)}">
  <meta property="og:title" content="{esc(title)}">
  <meta property="og:description" content="{esc(desc)}">
{ld(item_list)}
{ld(crumbs_ld([("Home", ""), ("Templates", "templates.html")]))}
  <!-- /build:head -->'''

    groups = "\n".join(
        f'        <button type="button" data-group="{g["id"]}" aria-pressed="false">{esc(g["name"])}</button>'
        for g in data["groups"])
    cards = "\n        ".join(
        card(t, page_path(t), "", "", "(min-width:1100px) 31vw, 47vw", eager=i < 3) for i, t in enumerate(live))

    finder = {"templates": {t["id"]: {"name": t["name"]} for t in live}}
    types = {}
    for t in data["templates"]:
        for k in t["keywords"]:
            row = types.setdefault(k["type"], {"type": k["type"], "plural": k.get("plural"), "hits": []})
            if t["status"] == "live":
                hit = {"id": t["id"]}
                if k.get("setup"):
                    if not any(s["look"] == "s=" + k["setup"] for s in t["setups"]):
                        raise SystemExit(f"build-templates: {k['type']} names a setup {t['id']} does not have")
                    hit["setup"] = k["setup"]
                row["hits"].append(hit)
    finder["types"] = list(types.values())
    finder_json = json.dumps(finder, ensure_ascii=False, separators=(",", ":")).replace("</", "<\\/")

    questions = [
        {"q": "Can I change it myself later?",
         "a": "Yes. It’s built in Squarespace, which your own team can run, and the build includes an hour of training."},
        {"q": "What if I need more than six pages?",
         "a": "The template price covers up to 6 pages. A Designed site covers up to 12 for NZ$7,500, and I can give you a fixed price in writing for anything in between."},
        {"q": "Can it take bookings, orders or donations?",
         "a": "Yes. Connecting a booking, ordering or donation service is quoted on top of the template price."},
        {"q": "Do I have to use Squarespace?",
         "a": "The templates are built for Squarespace, which suits most small organisations. If you’d rather use another platform I’m happy to work on it, and that is priced on a call. The Edition template is the exception, built in Astro with Sanity."},
        {"q": "What if none of these fit?",
         "a": "Tell me what you need and I’ll say which one comes closest. A Designed site, made for you from a blank page, is NZ$7,500."},
    ]
    main = f'''<!-- build:main -->
    <header class="tx-hero">
      <nav class="tx-crumbs" aria-label="Breadcrumb"><a href="shop/">Shop</a> <span aria-hidden="true">/</span> <span aria-current="page">Templates</span></nav>
      <h1 class="sub-title tx-title">Website templates</h1>
      <p class="tx-lede">Choose a starting point, try your own name and colours on it, then I build it for you in Squarespace.</p>
      <p class="tx-priceline"><strong>{PRICE_TEXT}</strong> <span>{weeks}, up to 6 pages, three months of care included. The {quoted} templates are quoted for you.</span></p>
    </header>

    <section class="tx-browse" aria-label="Find a template">
      <div class="tx-finder" id="txFinder" hidden>
        <div class="se-sentence tx-sentence"><span id="txLead">I need a website for a</span>
          <div class="tx-combo">
            <label class="se-vh" for="txInput">Your type of business or group</label>
            <input class="se-blank tx-input" id="txInput" type="text" role="combobox" aria-autocomplete="list" aria-expanded="false" aria-controls="txList" placeholder="plumber" autocomplete="off" autocapitalize="none" spellcheck="false">
            <ul class="tx-list" id="txList" role="listbox" aria-label="Suggestions" hidden></ul>
          </div>
          <button class="tx-clear" id="txClear" type="button" hidden>Clear</button></div>
      </div>
      <div class="tx-groups" id="txGroups" role="group" aria-label="Show a group of templates" hidden>
        <button type="button" data-group="all" aria-pressed="true">All</button>
{groups}
      </div>
      <p class="tx-status" id="txStatus" role="status" aria-live="polite"></p>
      <p class="tx-none" id="txNone" hidden>I haven’t got a template for that yet. <a id="txAsk" href="index.html#contact" data-track="template_enquiry" data-track-label="finder">Tell me about it</a> and I’ll say which one comes closest.</p>
      <h2 class="se-vh">The templates</h2>
      <div class="tx-grid" id="txGrid">
        {cards}
      </div>
    </section>

    <section class="tx-sec tx-split" id="covers" aria-labelledby="txCoversTitle">
      <h2 class="tx-h2" id="txCoversTitle">What {PRICE_TEXT} covers</h2>
      <div>
        <ul class="tx-list-lines">
{chr(10).join(f"          <li>{c}</li>" for c in covers)}
        </ul>
        <p>{SQSP}</p>
        <p>The businesses, people, reviews and prices in the demos are made up.</p>
        <p>For something bigger, see <a class="tx-a" href="services/">services and prices</a>.</p>
      </div>
    </section>

    <section class="tx-sec" aria-labelledby="txHowTitle">
      <h2 class="tx-h2" id="txHowTitle">How it goes</h2>
      <ol class="tx-steps">
        <li>Choose a template and try it on.</li>
        <li>Send me your text and photos.</li>
        <li>I build it, you check it twice, and it goes live.</li>
      </ol>
    </section>

    <section class="tx-sec tx-split" aria-labelledby="txFaqTitle">
      <h2 class="tx-h2" id="txFaqTitle">Questions</h2>
      <div class="tx-qs">
{faq_html(questions)}
      </div>
    </section>

    <section class="tx-sec tx-close" aria-labelledby="txCloseTitle">
      <h2 class="tx-h2" id="txCloseTitle">Found one you like?</h2>
      <a class="tx-btn tx-btn-solid" href="index.html#contact" data-track="book_click" data-track-label="templates-close">Get in touch</a>
    </section>

    <script type="application/json" id="txData">{finder_json}</script>
    <!-- /build:main -->'''

    new, a = re.subn(r"<!-- build:head -->.*?<!-- /build:head -->", lambda m: head, src, flags=re.S)
    new, b = re.subn(r"<!-- build:main -->.*?<!-- /build:main -->", lambda m: main, new, flags=re.S)
    if a != 1 or b != 1:
        raise SystemExit("build-templates: templates.html has lost its build markers")
    (ROOT / "templates.html").write_text(new, encoding="utf-8")
    return new


# ---------- The template pages ----------
def deeper(fragment):
    """Point the site-root links in a copied fragment two folders up."""
    return re.sub(r'\b(href|src)="(?!https?:|mailto:|tel:|data:|#|\.\./|/)([^"]*)"', r'\1="../../\2"', fragment)


def neighbours(t):
    i = live.index(t)
    picked, groups = [], {t["group"]}
    for other in live[i + 1:] + live[:i]:
        if other["group"] not in groups:
            picked.append(other)
            groups.add(other["group"])
    return picked[:3]


def template_page(t, shell):
    up = "../../"
    url = SITE + page_path(t)
    custom = t.get("custom")
    start = up + enquiry_link(t)
    demo = up + demo_link(t["demo"])

    theme = one(r"(<script>\(function\(\)\{try.*?</script>)", shell, "the theme script")
    links = "\n".join("  " + deeper(m) for m in re.findall(r'<link rel="(?:icon|apple-touch-icon|preload|stylesheet)"[^>]*>', shell))
    body_top = deeper(one(r"<body>(.*?)<main id=\"main\">", shell, "the nav"))
    body_end = deeper(one(r"</main>(.*?)<script src=", shell, "the footer"))
    scripts = "\n".join("  " + deeper(m) for m in re.findall(r'<script src="[^"]+" defer></script>', shell))

    schema = [ld(crumbs_ld([("Home", ""), ("Templates", "templates.html"), (t["name"], page_path(t))])),
              ld({"@context": "https://schema.org", "@type": "FAQPage", "mainEntity": [
                  {"@type": "Question", "name": f["q"], "acceptedAnswer": {"@type": "Answer", "text": f["a"]}} for f in t["faqs"]]})]
    if not custom:
        schema.insert(0, ld({"@context": "https://schema.org", "@type": "Service", "name": t["h1"], "serviceType": "Website design",
                             "description": t["description"], "url": url,
                             "areaServed": {"@type": "Country", "name": "New Zealand"},
                             "provider": {"@type": "Organization", "name": "Singh Studio", "url": SITE},
                             "offers": {"@type": "Offer", "price": PRICE, "priceCurrency": "NZD", "url": url}}))

    if custom:
        price, time = "Quoted for you", custom
        summary = t["summary"]
        included = summary
    else:
        price, time = PRICE_TEXT, weeks
        summary = ["A Squarespace template set up in your colours and type", "Up to 6 pages, with two rounds of design changes",
                   "Contact forms, an hour of training and three months of care"]
        included = covers

    buttons = lambda extra, where: (
        f'<a class="tx-btn tx-btn-solid{extra}" data-start href="{esc(start)}" data-track="template_enquiry" data-track-label="{t["id"]}{where}">Start with this one</a>\n'
        f'          <a class="tx-btn tx-btn-line{extra}" data-try href="{esc(demo)}" data-track="demo_view" data-track-label="{t["id"]}{where}">Try it on</a>')
    if custom:
        how_long = "I give you dates with the quote, once we know what you need."
        steps = ["Try the demo, then start with this one.", "Tell me what you need and I give you a fixed price in writing.",
                 "Send me your text and photos, and I build it."]
    else:
        how_long = f"{weeks}."
        steps = ["Try the demo, then start with this one.", "Send me your text and photos.",
                 "I build it, you check it twice, and it goes live."]
    inc = "\n".join(f"          <li>{x}</li>" for x in included)
    sections = [f'''      <section aria-labelledby="txDoes"><h2 class="tx-h2" id="txDoes">{esc(t["does"]["title"])}</h2>
        <p>{esc(t["does"]["text"])}</p>
      </section>''', f'''      <section id="included" aria-labelledby="txInc"><h2 class="tx-h2" id="txInc">What’s included</h2>
        <ul class="tx-list-lines">
{inc}
        </ul>
      </section>''', f'''      <section aria-labelledby="txStart"><h2 class="tx-h2" id="txStart">How long it takes and how to start</h2>
        <p>{esc(how_long)}</p>
        <ol class="tx-steps tx-steps-down">
{chr(10).join(f"          <li>{x}</li>" for x in steps)}
        </ol>
        <p><a class="tx-btn tx-btn-solid" data-start href="{esc(start)}" data-track="template_enquiry" data-track-label="{t["id"]}-steps">Start with this one</a></p>
      </section>''']
    sig = t["signature"]
    sections.append(f'''      <section aria-labelledby="txSig">
        <h2 class="tx-h2" id="txSig">{esc(sig["title"])}</h2>
        <p>{esc(sig["text"])}</p>
        <figure class="tx-moment">{picture(t, "moment", up, "", alt=f"{t['name']} template demo: {sig['title'].lower()}")}</figure>
      </section>''')
    if t["setups"]:
        items = "\n".join(
            f'          <li><a class="tx-chip" href="{up}{esc(demo_link(t["demo"], s["look"][2:]))}" data-setup="{s["look"][2:]}" data-label="{esc(s["label"][0].lower() + s["label"][1:])}" data-track="demo_view" data-track-label="{t["id"]}-setup">{esc(s["label"])}</a></li>'
            for s in t["setups"])
        sections.append(f'''      <section aria-labelledby="txSetup"><h2 class="tx-h2" id="txSetup">Set it up for</h2>
        <ul class="tx-chips">
{items}
        </ul>
      </section>''')
    pages = "\n".join(f'          <li><strong>{esc(p["name"])}</strong> <span>{esc(p["text"])}</span></li>' for p in t["pages"])
    extras = t["extras"]
    extra_line = ", ".join(extras[:-1]) + (" and " if len(extras) > 1 else "") + extras[-1]
    sections.append(f'''      <section id="pages" aria-labelledby="txPages"><h2 class="tx-h2" id="txPages">The pages</h2>
        <ul class="tx-list-lines">
{pages}
        </ul>
        <p>The demo also has {esc(extra_line)}. The business, people, reviews and prices in it are made up.</p>
      </section>''')
    if len(t["palettes"]) > 1:
        sw = []
        for p in t["palettes"]:
            dots = "".join(f'<i style="background:{c}"></i>' for c in p["colours"])
            sw.append(f'          <li><a class="tx-swatch" href="{up}{esc(demo_link(t["demo"], palette=p["key"]))}" data-track="demo_view" data-track-label="{t["id"]}-colour"><span aria-hidden="true">{dots}</span>{esc(p["name"])}</a></li>')
        sections.append(f'''      <section aria-labelledby="txColours"><h2 class="tx-h2" id="txColours">Colourways</h2>
        <ul class="tx-swatches">
{chr(10).join(sw)}
        </ul>
      </section>''')
    if t["pairs"]:
        rows = "\n".join(
            f'          <li><a class="tx-a" href="{up}plugins/{s}/">{esc(plugins[s][0])}</a> <span>US${plugins[s][1]} for one site</span></li>'
            for s in t["pairs"])
        sections.append(f'''      <section aria-labelledby="txPlugins"><h2 class="tx-h2" id="txPlugins">Plugins that suit it</h2>
        <ul class="tx-list-lines">
{rows}
        </ul>
      </section>''')
    sections.append(f'''      <section aria-labelledby="txNot"><h2 class="tx-h2" id="txNot">What isn’t in the price</h2>
        <ul class="tx-list-lines">
{chr(10).join(f"          <li>{esc(n)}</li>" for n in t["notIncluded"])}
        </ul>
      </section>''')
    sections.append(f'''      <section aria-labelledby="txFaq"><h2 class="tx-h2" id="txFaq">Questions</h2>
        <div class="tx-qs">
{faq_html(t["faqs"])}
        </div>
      </section>''')

    near = "\n        ".join(card(n, page_path(n), up, up, "(min-width:1100px) 31vw, 47vw") for n in neighbours(t))
    page = f'''<!DOCTYPE html>
<html lang="en-NZ">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>{esc(t["title"])}</title>
  <meta name="description" content="{esc(t["description"])}">
  <meta property="og:title" content="{esc(t["title"])}">
  <meta property="og:description" content="{esc(t["description"])}">
  <meta property="og:type" content="website">
  <meta property="og:site_name" content="Singh Studio">
  <meta property="og:locale" content="en_NZ">
  <meta property="og:url" content="{url}">
  <meta property="og:image" content="{SITE}{t["shots"]["desktop"]}.jpg">
  <meta name="theme-color" content="#0c0b09">
  <link rel="canonical" href="{url}">
  <meta name="twitter:card" content="summary_large_image">
{links}
  {theme}
  <noscript><style>[data-reveal]{{opacity:1;transform:none}}</style></noscript>
{chr(10).join(schema)}
</head>
<body>{body_top}<main id="main">
    <div class="tx-product">
      <div class="tx-head">
        <nav class="tx-crumbs" aria-label="Breadcrumb"><a href="{up}shop/">Shop</a> <span aria-hidden="true">/</span> <a href="{up}templates.html">Templates</a> <span aria-hidden="true">/</span> <span aria-current="page">{esc(t["name"])}</span></nav>
        <p class="tx-label">{esc(t["name"])}</p>
        <h1 class="tx-h1">{esc(t["h1"])}</h1>
        <p class="tx-lede">{esc(t["description"])}</p>
      </div>
      <aside class="tx-buy" aria-label="Price and next step">
        <div class="tx-cost"><p class="tx-price">{price}</p><p>{esc(time)}</p></div>
        <div class="tx-actions" id="txActions">
          {buttons("", "")}
        </div>
        <div class="tx-summary">
          <ul class="tx-list-lines">
{chr(10).join(f"            <li>{s}</li>" for s in summary)}
          </ul>
          <a class="tx-a" href="#included">See the full list</a>
        </div>
      </aside>
      <div class="tx-media">
        <div class="tx-desk">{picture(t, "card", up, "(min-width:960px) 62vw, 92vw", alt=f"{t['name']} template demo on a computer: {t['alt']}", eager=True)}</div>
        <div class="tx-phone">{picture(t, "phone", up, "", alt=f"{t['name']} template demo on a phone", eager=True)}</div>
      </div>
      <div class="tx-body">
{chr(10).join(sections)}
      </div>
    </div>

    <section class="tx-sec tx-near" aria-labelledby="txNear">
      <h2 class="tx-h2" id="txNear">Other templates</h2>
      <div class="tx-grid">
        {near}
      </div>
    </section>

    <div class="tx-bar" id="txBar" hidden>
          {buttons("", "-bar")}
    </div>
  </main>{body_end}{scripts.lstrip()}
</body>
</html>
'''
    out = ROOT / OUT / t["slug"] / "index.html"
    out.parent.mkdir(parents=True, exist_ok=True)
    out.write_text(page, encoding="utf-8")


# ---------- llms.txt ----------
def llms():
    src = read("llms.txt")
    lines = [f"- [Website templates]({SITE}templates.html): {count_word.capitalize()} website layouts with working demos, "
             f"set up in your brand and content by me. Squarespace template builds are {PRICE_TEXT}."]
    for t in live:
        cost = "quoted for you" if t.get("custom") else PRICE_TEXT
        lines.append(f"- [{t['h1']}]({SITE}{page_path(t)}): {t['name']}, {cost}.")
    block = "\n".join(lines) + "\n"
    new, n = re.subn(r"- \[Website templates\]\(.*?\n(?:- \[Website template for .*?\n)*", lambda m: block, src)
    if n != 1:
        raise SystemExit("build-templates: could not find the templates entry in llms.txt")
    (ROOT / "llms.txt").write_text(new, encoding="utf-8")


shell = index_page()
for t in live:
    template_page(t, shell)
llms()
print(f"templates.html + {count} template pages + llms.txt")
