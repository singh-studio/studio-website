#!/usr/bin/env python3
"""Write templates.html and website-templates/<slug>/index.html from bin/templates-data.json.

Stdlib only. Run after editing the data file, templates.html's nav or footer,
the Sites package below, bin/shop-data.json, or css/shop.css, js/shop.js:

    python3 bin/build-templates.py           # write the pages
    python3 bin/build-templates.py --check   # exit 1 if any is out of date

templates.html keeps its own head, nav and footer; only the parts between the
build markers are written. The template pages copy that head, nav and footer.
The shop bar, cards and mount colours come from bin/shop_common.py and
bin/shop-data.json. Entries with status "soon" build no page and are counted
nowhere (their keywords still narrow the grid for old ?for= links).
"""
import html
import json
import pathlib
import re
import sys
from urllib.parse import quote

import shop_common
from shop_common import card as shop_card, finish, screen, shop, stamp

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
COMMONS_SIZES = f"from {PRICE_TEXT} for 6 pages or from {money['commons12']} for up to 12"
QUOTE = "Tell me what you need and I’ll send a price in writing within two working days."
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


def picture(t, up, alt):
    """The template's signature moment, webp with a jpg behind it."""
    base = up + t["shots"]["moment"]
    return (f'<picture><source type="image/webp" srcset="{base}.webp">'
            f'<img src="{base}.jpg" width="1440" height="960" alt="{esc(alt)}" loading="lazy" decoding="async"></picture>')


def card(t, href, up, eager=False, first=False):
    """A treatment C card: who it is for, then the template name."""
    return shop_card(f"{up}{href}", screen(t["id"], up, eager, first), shop["templateMounts"][t["id"]],
                     esc(t["for"]), esc(t["name"]), "",
                     f' data-id="{t["id"]}" data-group="{t["group"]}" data-track="template_view" data-track-label="{t["id"]}"')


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


# ---------- The Sites package ----------
# templates.html is the Sites page, so what the package holds is kept here.
PAGES = "Up to 6, designed for phones and larger screens."


def package(pages, feature):
    """What a Sites website includes: the subject first, then what you get."""
    return [
        ("Pages", pages),
        ("Your look", "A Squarespace template set up with your colours, type and logo."),
        ("Words and photos", "You send them and I add them."),
        ("Forms", "Contact and enquiry forms, set up and tested."),
        ("Special feature", feature),
        ("Changes", "Two rounds before it goes live."),
        ("Training", "One hour on how to edit your site."),
        ("Care", "Three months after launch, with monthly checks, software updates and up to an hour of changes a month."),
    ]


weeks = "About 2 to 3 weeks"

plugins = {p["slug"]: (p["name"], p["one"]) for p in shop["plugins"]}

WORDS = "no one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen".split()
count = len(live)
count_word = WORDS[count] if count < len(WORDS) else str(count)


def spec(items):
    rows = "\n".join(f"          <div><dt>{lead}</dt><dd>{text}</dd></div>" for lead, text in items)
    return f'''        <dl class="tx-spec">
{rows}
        </dl>'''


# ---------- templates.html ----------
def index_page():
    src = read("templates.html")
    title = "Website templates for charities and small business | Singh Studio"
    desc = (f"Try {count_word} website templates. Standard builds start from {PRICE_TEXT} "
            f"and Commons from {PRICE_TEXT}.")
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
    cards = "\n      ".join(card(t, page_path(t), "", eager=i < 3, first=i == 0) for i, t in enumerate(live))

    finder = {}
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
         "a": f"A standard template covers up to 6 pages. Add up to 6 more from {money['page']} each. Commons comes in two sizes, {COMMONS_SIZES}. The full 26-page version in the demo is quoted."},
        {"q": "Can it take bookings, orders or donations?",
         "a": f"I can set up online bookings from {money['bookings']} or donations from {money['donations']}. An online shop with up to 20 products starts from {money['shop']} extra. Storefront already includes a shop. I quote separately for sending orders to a kitchen."},
        {"q": "Do I have to use Squarespace?",
         "a": "The templates are set up in Squarespace so your team can edit them. If you’d rather use another platform, I’m happy to work on it and I’ll price it with you on a call. The Edition template is the exception, built in Astro with Sanity."},
        {"q": "What if none of these fit?",
         "a": "Tell me what you need and I’ll say which one comes closest. I can also design a site for you from a blank page."},
    ]
    feature = ("Whatever makes your template different, such as a stay planner "
               "or a price finder, set up for you.")
    more = "\n".join(f"            <li><span>{label}</span> <strong>{extra_price(key)}</strong></li>"
                     for key, label in EXTRAS.items())

    main = f'''<!-- build:main -->
    <div class="sh-pane">
      <header class="sh-head">
        <h1>Website templates</h1>
        <p>From {PRICE_TEXT} each, built for you in about 2 to 3 weeks.</p>
        <p><a class="tx-a" href="websites/">All websites</a></p>
      </header>
      <div class="sh-filters" id="txGroups" role="group" aria-label="Filter templates" hidden>
        <button type="button" data-group="all" aria-pressed="true">All</button>
{groups}
      </div>
      <div class="sh-grid" id="txGrid">
      {cards}
      </div>
      <p class="tx-demo-note">The businesses, people, reviews and prices in the demos are made up.</p>
    </div>

    <section class="tx-pkg" id="covers" aria-labelledby="txCoversTitle">
      <h2 class="tx-h2" id="txCoversTitle">What the Sites package covers</h2>
      <p class="tx-pkg-lede">From {PRICE_TEXT}, ready in 2 to 3 weeks.</p>
      <div class="tx-pkg-cols">
{spec(package(PAGES, feature))}
        <div class="tx-more">
          <h3>If you need more</h3>
          <ul>
{more}
          </ul>
          <p>Hosting, your domain and software subscriptions, including your Squarespace plan, are paid separately.</p>
          <p><a class="tx-a" href="websites/#editing">See editing and support prices</a></p>
        </div>
      </div>
    </section>

    <section class="tx-sec tx-split" aria-labelledby="txSignatureTitle">
      <h2 class="tx-h2" id="txSignatureTitle">When to choose Signature</h2>
      <div>
        <p>A lodge with a few rooms to show can start with <a class="tx-a" href="templates/lodge/">Lodge</a>. If it also runs retreats and hosts weddings, each kind of guest needs different photos, prices and questions answered.</p>
        <p>Signature gives you up to twice as many pages and a layout designed from scratch. A couple can compare ceremony spaces while a retreat organiser checks room sizes and catering.</p>
        <p class="tx-sig"><a class="tx-a" href="signature/"><strong>Signature, from {money["commons12"]}</strong> <span>Explore Signature</span></a></p>
      </div>
    </section>

    <section class="tx-sec" aria-labelledby="txHowTitle">
      <h2 class="tx-h2" id="txHowTitle">How it works</h2>
      <ol class="tx-steps tx-steps-big">
        <li>Choose a template and try it on.</li>
        <li>Send me your text and photos.</li>
        <li>I build it, you have two rounds of changes, and it goes live.</li>
      </ol>
    </section>

    <section class="tx-sec tx-split" aria-labelledby="txFaqTitle">
      <h2 class="tx-h2" id="txFaqTitle">Questions</h2>
      <div class="tx-qs">
{faq_html(questions)}
      </div>
    </section>

    <section class="tx-sec tx-close" aria-labelledby="txCloseTitle">
      <h2 class="tx-h2" id="txCloseTitle">Start your website</h2>
      <a class="tx-btn tx-btn-solid" href="index.html#contact" data-track="book_click" data-track-label="templates-close">Get in touch</a>
    </section>

    <script type="application/json" id="txData">{finder_json}</script>
    <!-- /build:main -->'''

    new, a = re.subn(r"<!-- build:head -->.*?<!-- /build:head -->", lambda m: head, src, flags=re.S)
    # the shop's own stylesheet and script, stamped; the templates ones restamped
    new = re.sub(r'\n  <link rel="stylesheet" href="css/shop\.css[^"]*">|\n  <script src="js/shop\.js[^"]*" defer></script>', "", new)
    for rel in ("css/style.css", "css/templates.css", "js/main.js", "js/templates.js"):
        new = re.sub(re.escape(rel) + r'(\?v=[0-9a-f]+)?"', lambda m: stamp(rel) + '"', new)
    new = re.sub(r'(<link rel="stylesheet" href="css/templates\.css[^"]*">)', lambda m: m.group(1) + f'\n  <link rel="stylesheet" href="{stamp("css/shop.css")}">', new)
    new = re.sub(r'(<script src="js/templates\.js[^"]*" defer></script>)', lambda m: m.group(1) + f'\n  <script src="{stamp("js/shop.js")}" defer></script>', new)
    new = new.replace('<main id="main">', '<main id="main" class="sh">')
    new, b = re.subn(r"<!-- build:main -->.*?<!-- /build:main -->", lambda m: main, new, flags=re.S)
    if a != 1 or b != 1:
        raise SystemExit("build-templates: templates.html has lost its build markers")
    return new


# ---------- The template pages ----------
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
    if key == "photos":
        return "Quoted for each job"
    suffix = " each" if key == "page" else ""
    return "From " + money[key] + suffix


def extras_section(t, price):
    # Without JS the labels and prices stay visible as a plain list.
    custom = t.get("custom")
    keys = [*([] if custom else ["standard"]), *t["extras"]]
    rows = []
    if t["id"] == "commons":
        keys.append("commons12")
        for size, label, cost in [(6, "6 pages", "From " + PRICE_TEXT), (12, "Up to 12 pages", "From " + money["commons12"])]:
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
    total = "" if custom else f'''
        <p class="tx-total" hidden data-control aria-live="polite" aria-atomic="true">Total <strong id="txTotal" data-total>{price}</strong></p>'''
    return f'''      <section id="txExtras" aria-labelledby="txAdd" data-prices="{amounts}">
        <h2 class="tx-h2" id="txAdd">Add what you need</h2>
        <fieldset class="tx-options">
          <legend class="se-vh">Options for {esc(t["name"])}</legend>
{chr(10).join(rows)}
          <label class="tx-other" for="txOther">Something else in mind?</label>
          <p id="txRate">{QUOTE}</p>
          <textarea hidden data-control id="txOther" rows="2" maxlength="300" aria-describedby="txRate"></textarea>
        </fieldset>{total}
      </section>'''


def from_price(key):
    return {"@type": "PriceSpecification", "minPrice": prices[key], "priceCurrency": "NZD"}


def offers(t, url):
    offer = {"@type": "Offer", "priceCurrency": "NZD", "url": url}
    if t.get("custom"):
        return {"@type": "Offer", "url": url}
    if t["id"] == "commons":
        return [dict(offer, name="6 pages", priceSpecification=from_price("standard")),
                dict(offer, name="Up to 12 pages", priceSpecification=from_price("commons12"))]
    return dict(offer, priceSpecification=from_price("standard"))


def template_page(t):
    identity = {"chapel": "church or parish name", "commons": "organisation name"}.get(t["id"], "business name")
    up = "../../"
    url = SITE + page_path(t)
    custom = t.get("custom")
    start = up + enquiry_link(t)
    demo = up + demo_link(t["demo"])

    schema = [ld(crumbs_ld([("Home", ""), ("Templates", "templates.html"), (t["name"], page_path(t))])),
              ld({"@context": "https://schema.org", "@type": "FAQPage", "mainEntity": [
                  {"@type": "Question", "name": f["q"], "acceptedAnswer": {"@type": "Answer", "text": f["a"]}} for f in t["faqs"]]})]
    schema.insert(0, ld({"@context": "https://schema.org", "@type": "Service", "name": t["h1"], "serviceType": "Website design",
                         "description": t["description"], "url": url,
                         "areaServed": {"@type": "Country", "name": "New Zealand"},
                         "provider": {"@type": "Organization", "name": "Singh Studio", "url": SITE},
                         "offers": offers(t, url)}))

    if custom:
        price, time = "By quote", custom
    else:
        price, time = "From " + PRICE_TEXT, weeks
        if t["id"] == "commons":
            time = "Choose your size below. The full 26-page version in the demo is quoted."
    note = t.get("priceNote", "").format_map(money)

    if custom:
        how_long = "I’ll give you dates with the quote, once we know what you need."
        steps = ["Try the demo, then start with this one.", "Tell me what you need and I’ll give you a fixed price in writing.",
                 "Send me your text and photos, and I’ll build it."]
    else:
        how_long = ("I’ll confirm dates once you choose your pages." if t["id"] == "commons"
                    else f"{weeks}. A rush job takes about half the time.")
        steps = ["Try the demo, then start with this one.", "Send me your text and photos.",
                 "I build it, you have two rounds of changes, and it goes live."]
    if custom:
        rows = "\n".join(f"          <li><span>{esc(x)}</span></li>" for x in t["summary"])
        inc = f'''        <ul class="tx-pairs">
{rows}
        </ul>'''
    else:
        pages = "Up to 6, or up to 12 in the larger size, designed for phones and larger screens." if t["id"] == "commons" else PAGES
        inc = spec(package(pages, esc(t["feature"]) + ", set up for you."))
    sections = [f'''      <section aria-labelledby="txDoes"><h2 class="tx-h2" id="txDoes">{esc(t["does"]["title"])}</h2>
        <p>{esc(t["does"]["text"])}</p>
      </section>''', f'''      <section id="included" aria-labelledby="txInc"><h2 class="tx-h2" id="txInc">What’s included</h2>
{inc}
      </section>''', extras_section(t, price), f'''      <section aria-labelledby="txStart"><h2 class="tx-h2" id="txStart">How long it takes and how to start</h2>
        <p>{esc(how_long)}</p>
        <ol class="tx-steps tx-steps-down">
{chr(10).join(f"          <li>{x}</li>" for x in steps)}
        </ol>
        <p><a class="sh-btn sh-btn-line" data-start href="{esc(start)}" data-track="template_enquiry" data-track-label="{t["id"]}-steps">Start with this one</a></p>
      </section>''']
    sig = t["signature"]
    sections.insert(1, f'''      <section aria-labelledby="txSig">
        <h2 class="tx-h2" id="txSig">{esc(sig["title"])}</h2>
        <p>{esc(sig["text"])}</p>
        <figure class="tx-moment">{picture(t, up, f"{t['name']} template demo: {sig['title'].lower()}")}</figure>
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
    sections.append(f'''      <section aria-labelledby="txNot"><h2 class="tx-h2" id="txNot">Not included</h2>
        <ul class="tx-list-lines">
{chr(10).join(f"          <li>{esc(n)}</li>" for n in t["notIncluded"])}
        </ul>
      </section>''')
    sections.append(f'''      <section aria-labelledby="txFaq"><h2 class="tx-h2" id="txFaq">Questions</h2>
        <div class="tx-qs">
{faq_html(t["faqs"])}
        </div>
      </section>''')

    near = "\n        ".join(card(n, page_path(n), up) for n in neighbours(t))
    if custom:
        cost = f'<strong data-total>{price}</strong>'
        when = esc(note)
        pace = ""
    elif t["id"] == "commons":
        cost = f'<strong data-total>From {PRICE_TEXT}</strong>'
        when = esc(f"{COMMONS_SIZES[0].upper() + COMMONS_SIZES[1:]}. {time}")
        pace = ""
    else:
        cost = f'<strong data-total>From {PRICE_TEXT}</strong>,'
        when = ""
        pace = f' <span id="txPace" data-usual="built for you in {weeks[0].lower() + weeks[1:]}.">built for you in {weeks[0].lower() + weeks[1:]}.</span>'
    when = f'\n          <p class="sh-muted">{when}</p>' if when else ""

    main = f'''    <div class="sh-pane sh-one tx-product">
      <div class="sh-back sh-links"><a href="{up}websites/">All websites</a><a href="{up}templates.html">All templates</a></div>
      <div class="sh-split">
        <div class="sh-mount" style="--mount:{shop["templateMounts"][t["id"]]}"><div class="sh-window" data-preview data-src="{up}templates/{t["id"]}/?embed=1" data-title="{esc(t["name"])} template with your {identity}"><img src="{up}shop/assets/stills/{t["id"]}.webp" alt="{esc(t["name"])} template home page: {esc(t["alt"])}" width="1920" height="2250"></div></div>
        <div class="sh-info">
          <h1>{esc(t["h1"])}</h1>
          <p class="sh-muted">{esc(t["name"])}</p>
          <p class="sh-cost sh-cap">{cost}{pace}</p>{when}
          <div class="sh-field" hidden><label for="shBiz">See it with your {identity}</label><input id="shBiz" type="text" maxlength="40" autocomplete="organization" placeholder="Your {identity}"></div>
          <a class="sh-btn sh-btn-red" data-start href="{esc(start)}" data-track="template_enquiry" data-track-label="{t["id"]}">Start with this one</a>
          <a class="sh-link" data-try href="{esc(demo)}" data-track="demo_view" data-track-label="{t["id"]}">Open the full demo</a>
        </div>
      </div>
      <div class="tx-body">
        <p class="sh-lede">{esc(t["description"])}</p>
{chr(10).join(sections)}
      </div>

      <section class="tx-near" aria-labelledby="txNear">
        <h2 class="tx-h2" id="txNear">Other templates</h2>
        <div class="sh-grid">
        {near}
        </div>
      </section>
    </div>'''
    head = [f'<title>{esc(t["title"])}</title>',
            f'<meta name="description" content="{esc(t["description"])}">',
            f'<meta property="og:title" content="{esc(t["title"])}">',
            f'<meta property="og:description" content="{esc(t["description"])}">',
            '<meta property="og:type" content="website">',
            '<meta property="og:site_name" content="Singh Studio">',
            '<meta property="og:locale" content="en_NZ">',
            f'<meta property="og:url" content="{url}">',
            f'<meta property="og:image" content="{SITE}{t["shots"]["desktop"]}.jpg">',
            f'<link rel="canonical" href="{url}">',
            '<meta name="twitter:card" content="summary_large_image">',
            *[x.strip() for x in schema]]
    return shop_common.page(up, head, main, extra_css=("css/templates.css",),
                            scripts=("js/accordion.js", "js/main.js", "js/templates.js", "js/shop.js"), websites=True, cta=True,
                            note="Written by bin/build-templates.py. Edit that, then run it.")


# ---------- llms.txt ----------
def llms():
    src = read("llms.txt")
    lines = [f"- [Website templates]({SITE}templates.html): {count_word.capitalize()} website layouts with working demos, "
             f"set up with your brand and content. Standard templates start from {PRICE_TEXT} for up to 6 pages. "
             + ". ".join(f"{label}, {extra_price(k).lower()}" if k == "photos" else f"{label} {extra_price(k).lower().replace('nz$', 'NZ$')}" for k, label in EXTRAS.items()) + ". " + QUOTE]
    for t in live:
        cost = "from " + PRICE_TEXT
        if t["id"] == "edition":
            cost = "by quote, built in Astro with Sanity"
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
    return new


# templates.html first: the template pages copy its nav and footer
index = index_page()
if "--check" not in sys.argv[1:]:
    (ROOT / "templates.html").write_text(index, encoding="utf-8")
pages = {"templates.html": index, "llms.txt": llms()}
pages.update({page_path(t) + "index.html": template_page(t) for t in live})
finish(pages)
