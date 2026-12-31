#!/usr/bin/env python3
"""Write shop/index.html, the shop front: one card each for templates, plugins and kits.

Stdlib only. Run after editing bin/shop-data.json, bin/templates-data.json or
templates.html's head, nav or footer:

    python3 bin/build-shop.py           # write the page
    python3 bin/build-shop.py --check   # exit 1 if the page is out of date

The head tags are the ones in shop-data.json; the nav and footer are copied from
templates.html.
"""
import json

from shop_common import bar, card, cover, drawing, finish, page, read, screen, shop, usd

prices = json.loads(read("bin/templates-data.json"))["prices"]
plugins = {p["slug"]: p for p in shop["plugins"]}
kits = shop["kits"]
up = "../"

cards = "\n      ".join([
    card(f"{up}templates.html", screen("counter", up, eager=True), shop["templateMounts"]["counter"],
         "Website templates", "Choose a design. Send your words and photos. I’ll set up the site in 2 to 3 weeks.", f"From NZ${prices['standard']:,}"),
    card(f"{up}plugins/", drawing(plugins["events-explorer"]), plugins["events-explorer"]["mount"],
         "Squarespace plugins", "Try each plugin here. Check your Squarespace plan before you buy.",
         "From " + usd(min(p["one"] for p in shop["plugins"]))),
    card("document-kits/", cover(kits[0], up), kits[0]["mount"], "Document kits",
         "Download an editable report, handover or proposal and change it to suit you.", "From " + usd(min(k["price"] for k in kits))),
])

main = f'''    {bar("", up)}
    <div class="sh-pane">
      <header class="sh-head">
        <h1>Shop</h1>
        <p>I build the website for you. Plugins and document kits are downloads you use yourself.</p>
      </header>
      <div class="sh-grid sh-front">
      {cards}
      </div>
      <p class="sh-helpme">Not sure which one you need? <a class="sh-link" href="{up}index.html#contact" data-track="book_click" data-track-label="shop-close">Get in touch</a></p>
    </div>'''

# Old #kits and ?category= links, and bookmarks. Category "templates" meant the kits.
old_links = '''
  <script>(function(){var c=new URLSearchParams(location.search).get("category"),h=location.hash.slice(1),to=h==="templates"?"../templates.html":h==="plugins"?"../plugins/":h==="kits"||c==="templates"?"document-kits/":c==="plugins"?"../plugins/":"";if(to)location.replace(to)})()</script>'''

finish({"shop/index.html": page(up, shop["shopFront"]["head"], main, after=old_links,
                                note="Written by bin/build-shop.py. Edit that, then run it.")})
