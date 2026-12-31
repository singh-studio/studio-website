#!/usr/bin/env python3
"""Write the plugin help pages: install guides list, practical guides, support,
licence, privacy and changelog.

    python3 bin/build-help.py           # write the pages
    python3 bin/build-help.py --check   # exit 1 if any page is out of date

The words and head tags are in bin/plugin-help.json. The nav and footer are
copied from templates.html. The six install guides in plugins/docs/<plugin>/ are
the same files buyers download, so they are not touched. Do not sync the plugin
store build (Plugins/store) over the top of these pages.
"""
import json

from shop_common import bar, card, drawing, finish, page, read, shop

NOTE = "Written by bin/build-help.py from bin/plugin-help.json. Edit those, then run it."
help_pages = json.loads(read("bin/plugin-help.json"))
LINKS = [("docs", "Docs"), ("guides", "Guides"), ("support", "Support"), ("licence", "Licence and terms"),
         ("privacy", "Privacy"), ("changelog", "Changelog")]


def guide_list(path):
    if path == "docs":
        cards = "\n        ".join(card(f"{p['slug']}/", drawing(p), p["mount"], p["name"], "Read the guide")
                                  for p in shop["plugins"])
        return f'      <div class="sh-grid sh-doc-cards">\n        {cards}\n      </div>'
    rows = "".join(f'<li><a href="{k.split("/")[1]}/"><span>{v["title"]}</span><span>Read the guide</span></a></li>'
                   for k, v in help_pages.items() if k.startswith("guides/"))
    return f'      <ul class="sh-rows">{rows}</ul>'


def build(path, data):
    up = "../" * (path.count("/") + 2)
    article = path.startswith("guides/")
    store = "../" * (path.count("/") + 1)
    back = ('../', "Practical guides") if article else (store, "All plugins")
    # the first paragraph leads; any others follow it at the usual size
    intro = [x for x in data["intro"] if x != "[[list]]"]
    lede = "\n        ".join([x.replace("<p>", '<p class="sh-doc-lede">', 1) if i == 0 else x for i, x in enumerate(intro)])
    byline = '\n        <p class="sh-muted">By Kris Singh</p>' if article else ""
    parts = [f'''      <header class="sh-head sh-doc-head">
        <h1>{data["title"]}</h1>
        {lede}{byline}
      </header>''']
    if "[[list]]" in data["intro"]:
        parts.append(guide_list(path))
    for s in data["sections"]:
        body = "\n        ".join(s["body"])
        parts.append(f'''      <section class="sh-sec" id="{s["id"]}" aria-labelledby="{s["id"]}Title">
        <h2 id="{s["id"]}Title">{s["title"]}</h2>
        {body}
      </section>''')
    links = "".join(f'<a href="{store}{k}/"' + (' aria-current="page"' if k == path else "") + f">{name}</a>"
                    for k, name in LINKS)
    body = "\n".join(parts)
    main = f'''    {bar("plugins", up)}
    <div class="sh-pane sh-doc">
      <a class="sh-back sh-link" href="{back[0]}">{back[1]}</a>
{body}
      <nav class="sh-links" aria-label="Plugin help">{links}</nav>
    </div>'''
    return page(up, data["head"], main, note=NOTE, cta=True)


finish({f"plugins/{k}/index.html": build(k, v) for k, v in help_pages.items()})
