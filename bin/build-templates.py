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
OUT = "website-templates"

data = json.loads((ROOT / "bin/templates-data.json").read_text(encoding="utf-8"))
prices = data["prices"]
money = {key: f"NZ${amount:,}" for key, amount in prices.items()}
PRICE_TEXT = money["standard"]
EXTRAS = {
    "page": "Another page",
    "bookings": "Online bookings set up",
    "donations": "Donations set up",
    "shop": "Online shop, up to 20 products",
    "words": "Words for six pages, written with you",
    "photos": "A photo day",
    "rush": "Rush, about half the time",
}
COMMONS_SIZES = f"{PRICE_TEXT} for 6 pages or {money['commons12']} for up to 12"
QUOTE = f"I’ll quote from {money['day']} a day and give you a written price before any work starts."
live = [t for t in data["templates"] if t["status"] == "live"]
for t in live:
    t["description"] = t["description"].format_map(money)
    for faq in t["faqs"]:
        faq["a"] = faq["a"].format_map(money)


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
    price = ""
    if t["id"] in ("commons", "edition"):
        base = money["edition"] if t["id"] == "edition" else PRICE_TEXT
        price = f'<span class="tx-made">From {base}</span>'
    return f'''<a class="tx-card" href="{up}{href}" data-id="{t['id']}" data-group="{t['group']}" data-alt="{pic_up}{t['shots']['phone']}" data-track="template_view" data-track-label="{t['id']}">
          <span class="tx-shot">{picture(t, "card", pic_up, sizes, eager=eager)}</span>
          <span class="tx-name">{esc(t['name'])}</span>
          <span class="tx-for">{esc(t['for'])}</span>{price}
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
    desc = (f"Try {count_word} website templates. Standard builds cost {PRICE_TEXT} with extras at set prices. "
            f"Commons starts at {PRICE_TEXT} and Edition at {money['edition']}.")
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
    for row in types.values():
        # A template with a setup made for this business leads the ones that only suit it.
        row["hits"].sort(key=lambda h: "setup" not in h)
    finder["types"] = list(types.values())
    finder_json = json.dumps(finder, ensure_ascii=False, separators=(",", ":")).replace("</", "<\\/")

    questions = [
        {"q": "Can I change it myself later?",
         "a": "Yes. It’s built in Squarespace, which your own team can run, and the build includes an hour of training."},
        {"q": "What if I need more than six pages?",
         "a": f"A standard template covers up to 6 pages. Add up to 6 more for {money['page']} each. Commons comes in two sizes, {COMMONS_SIZES}. The full 26-page version in the demo is quoted."},
        {"q": "Can it take bookings, orders or donations?",
         "a": f"I can set up online bookings for {money['bookings']} or donations for {money['donations']}. An online shop with up to 20 products costs {money['shop']} extra. Storefront already includes a shop. I quote separately for sending orders to a kitchen."},
        {"q": "Do I have to use Squarespace?",
         "a": "The templates are built for Squarespace, which suits most small organisations. If you’d rather use another platform I’m happy to work on it, and that is priced on a call. The Edition template is the exception, built in Astro with Sanity."},
        {"q": "What if none of these fit?",
         "a": "Tell me what you need and I’ll say which one comes closest. I can also design a site for you from a blank page."},
    ]
    main = f'''<!-- build:main -->
    <header class="tx-hero">
      <nav class="tx-crumbs" aria-label="Breadcrumb"><a href="shop/">Shop</a> <span aria-hidden="true">/</span> <span aria-current="page">Templates</span></nav>
      <h1 class="sub-title tx-title">Website templates</h1>
      <p class="tx-lede">Choose a starting point, try your own name and colours on it, then I build it for you.</p>
      <p class="tx-priceline"><strong>{PRICE_TEXT}</strong> <span>for every standard template, with extras at set prices.</span></p>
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
          <li>The template’s own feature, set up with your details</li>
        </ul>
        <p>You pay Squarespace separately for your plan.</p>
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


NEAR = {
    "toolbelt": ["storefront", "ledger", "counter"], "counter": ["pass", "storefront", "mirror"],
    "pass": ["counter", "lodge", "programme"], "fieldhouse": ["treatment-room", "mirror", "programme"],
    "treatment-room": ["fieldhouse", "mirror", "ledger"], "mirror": ["treatment-room", "fieldhouse", "storefront"],
    "commons": ["chapel", "sandpit", "edition"], "chapel": ["commons", "sandpit", "programme"],
    "sandpit": ["commons", "chapel", "treatment-room"], "edition": ["commons", "folio", "programme"],
    "ledger": ["treatment-room", "toolbelt", "folio"], "storefront": ["folio", "counter", "mirror"],
    "folio": ["storefront", "programme", "mirror"], "programme": ["lodge", "chapel", "edition"],
    "lodge": ["programme", "pass", "folio"],
}


def neighbours(t):
    """Three a visitor to this page might also consider, closest first."""
    by_id = {x["id"]: x for x in live}
    return [by_id[i] for i in NEAR[t["id"]] if i in by_id]


def extra_price(key):
    prefix = "from " if key == "photos" else ""
    suffix = " each" if key == "page" else ""
    return prefix + money[key] + suffix


def extras_section(t, price):
    # Without JS the labels and prices stay visible as a plain list.
    keys = ["edition" if t["id"] == "edition" else "standard", *t["extras"]]
    rows = []
    if t["id"] == "commons":
        keys.append("commons12")
        for size, label, cost in [(6, "6 pages", PRICE_TEXT), (12, "Up to 12 pages", money["commons12"])]:
            checked = " checked" if size == 6 else ""
            rows.append(f'''          <label class="tx-row">
            <input hidden data-control type="radio" name="size" id="txSize{size}" value="{size}"{checked}>
            <span>{label}</span><strong>{cost}</strong>
          </label>''')
        rows.append('          <p class="tx-size-note">The full 26-page version in the demo is quoted. Extra pages and rush are available with the 6-page size only.</p>')
    for key in t["extras"]:
        if key == "page":
            rows.append(f'''          <div class="tx-row tx-pages" data-extra="page">
            <label for="txPagesExtra">{EXTRAS[key]}</label>
            <span class="tx-step" hidden data-control>
              <button type="button" id="txMinus" aria-label="Remove a page">−</button>
              <input type="number" id="txPagesExtra" min="0" max="6" step="1" value="0" inputmode="numeric">
              <button type="button" id="txPlus" aria-label="Add a page">+</button>
            </span>
            <strong>{extra_price(key)}</strong>
          </div>''')
        else:
            rows.append(f'''          <label class="tx-row" data-extra="{key}">
            <input hidden data-control type="checkbox" id="tx-{key}" value="{key}">
            <span>{EXTRAS[key]}</span><strong>{extra_price(key)}</strong>
          </label>''')
    amounts = esc(json.dumps({k: prices[k] for k in keys}))
    return f'''      <section id="txExtras" aria-labelledby="txAdd" data-prices="{amounts}">
        <h2 class="tx-h2" id="txAdd">Add what you need</h2>
        <fieldset class="tx-options">
          <legend class="se-vh">Options for {esc(t["name"])}</legend>
{chr(10).join(rows)}
          <label class="tx-other" for="txOther">Something else in mind?</label>
          <p id="txRate">{QUOTE}</p>
          <textarea hidden data-control id="txOther" rows="2" maxlength="300" aria-describedby="txRate"></textarea>
        </fieldset>
        <p class="tx-total" hidden data-control aria-live="polite" aria-atomic="true">Total <strong id="txTotal" data-total>{price}</strong></p>
      </section>'''


def offers(t, url):
    offer = {"@type": "Offer", "priceCurrency": "NZD", "url": url}
    if t["id"] == "edition":
        return dict(offer, priceSpecification={"@type": "PriceSpecification", "minPrice": prices["edition"], "priceCurrency": "NZD"})
    if t["id"] == "commons":
        return [dict(offer, name="6 pages", price=prices["standard"]),
                dict(offer, name="Up to 12 pages", price=prices["commons12"])]
    return dict(offer, price=prices["standard"])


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
    schema.insert(0, ld({"@context": "https://schema.org", "@type": "Service", "name": t["h1"], "serviceType": "Website design",
                         "description": t["description"], "url": url,
                         "areaServed": {"@type": "Country", "name": "New Zealand"},
                         "provider": {"@type": "Organization", "name": "Singh Studio", "url": SITE},
                         "offers": offers(t, url)}))

    if custom:
        price, time = "from " + money["edition"], custom
        summary = t["summary"]
        included = summary
    else:
        price, time = PRICE_TEXT, weeks
        included = covers + [esc(t["feature"]) + ", set up with your details"]
        if t["id"] == "commons":
            included[1] = "6 pages or up to 12"
            time = "Choose your size below. The full 26-page version in the demo is quoted."
        summary = [included[1] + ", with two rounds of changes", esc(t["feature"]),
                   "Contact and enquiry forms, an hour of training and three months of Care"]
    note = t.get("priceNote", "").format_map(money)
    price_note = f"<p>{esc(note)}</p>" if note else ""
    pace = f' id="txPace" data-usual="{esc(weeks)}"' if time == weeks else ""

    buttons = lambda extra, where: (
        f'<a class="tx-btn tx-btn-solid{extra}" data-start href="{esc(start)}" data-track="template_enquiry" data-track-label="{t["id"]}{where}">Start with this one</a>\n'
        f'          <a class="tx-btn tx-btn-line{extra}" data-try href="{esc(demo)}" data-track="demo_view" data-track-label="{t["id"]}{where}">Try it on</a>')
    if custom:
        how_long = "I give you dates with the quote, once we know what you need."
        steps = ["Try the demo, then start with this one.", "Tell me what you need and I give you a fixed price in writing.",
                 "Send me your text and photos, and I build it."]
    else:
        how_long = ("I’ll confirm dates once you choose your pages." if t["id"] == "commons"
                    else f"{weeks} at the usual pace. Rush takes about half the time.")
        steps = ["Try the demo, then start with this one.", "Send me your text and photos.",
                 "I build it, you check it twice, and it goes live."]
    inc = "\n".join(f"          <li>{x}</li>" for x in included)
    sections = [f'''      <section aria-labelledby="txDoes"><h2 class="tx-h2" id="txDoes">{esc(t["does"]["title"])}</h2>
        <p>{esc(t["does"]["text"])}</p>
      </section>''', f'''      <section id="included" aria-labelledby="txInc"><h2 class="tx-h2" id="txInc">What’s included</h2>
        <ul class="tx-list-lines">
{inc}
        </ul>
      </section>''', extras_section(t, price), f'''      <section aria-labelledby="txStart"><h2 class="tx-h2" id="txStart">How long it takes and how to start</h2>
        <p>{esc(how_long)}</p>
        <ol class="tx-steps tx-steps-down">
{chr(10).join(f"          <li>{x}</li>" for x in steps)}
        </ol>
        <p><a class="tx-btn tx-btn-solid" data-start href="{esc(start)}" data-track="template_enquiry" data-track-label="{t["id"]}-steps">Start with this one</a></p>
      </section>''']
    sig = t["signature"]
    sections.insert(1, f'''      <section aria-labelledby="txSig">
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
    extras = t["demoFeatures"]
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
        <div class="tx-cost">
          <p class="tx-price" data-total>{price}</p>{price_note}
          <p{pace}>{esc(time)}</p>
        </div>
        <div class="tx-actions" id="txActions">
          {buttons("", "")}
        </div>
        <div class="tx-summary">
          <ul class="tx-list-lines">
{chr(10).join(f"            <li>{s}</li>" for s in summary)}
          </ul>
          <a class="tx-a" href="#included">See what’s included</a>
          <a class="tx-a" href="#txExtras">Add what you need</a>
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
          <strong data-total>{price}</strong>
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
             f"set up with your brand and content. Standard templates cost {PRICE_TEXT} for up to 6 pages. "
             + ". ".join(f"{label} {extra_price(k)}" for k, label in EXTRAS.items()) + ". " + QUOTE]
    for t in live:
        cost = PRICE_TEXT
        if t["id"] == "edition":
            cost = f"from {money['edition']}, built in Astro with Sanity"
        elif t["id"] == "commons":
            cost = COMMONS_SIZES + ". The full 26-page version in the demo is quoted"
        elif t["id"] == "storefront":
            cost += " including the online shop"
        note = t.get("priceNote", "").format_map(money)
        lines.append(f"- [{t['h1']}]({SITE}{page_path(t)}): {t['name']}, {cost}. {note}".rstrip())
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
