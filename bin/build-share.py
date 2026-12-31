#!/usr/bin/env python3
"""Share pictures (1200x630) for links on LinkedIn, Facebook, Messages and so on.
Run: python3 bin/build-share.py [name ...]   Writes assets/img/share/<name>.jpg and points each page at its picture.
Plugin pages keep their own pictures."""
import functools, html, http.server, re, sys, threading
from pathlib import Path
R = Path(__file__).resolve().parent.parent
OUT = R / "assets/img/share"
T = "assets/img/templates/%s-1920.jpg"
W = "assets/img/work-%s.jpg"
SV = "assets/img/services/"
# name: (page, kind, title, line, picture, options)
C = {
 "home": ("index.html", "home", "Singh Studio", "Websites, communications, photography, audio and film", "assets/img/home/kris-full.webp", {}),
 "kris": ("kris.html", "photo", "Kris<br>Singh", "Creative and communications, Wellington", "assets/img/kris-headshot.jpg", {"half": 1, "pos": "50% 20%"}),
 "websites": ("websites/index.html", "fan", "Websites", "Designed, written and built in Wellington", None, {"pics": [T % "chapel", "signature/screens/margin-home.webp", T % "pass"]}),
 "guide-website-costs": ("guides/website-costs-nz/index.html", "bars", "What a website costs in New Zealand", "A buyer’s guide", None, {}),
 "ready-made": ("templates.html", "fan", "Website templates", "Ready-made sites, set up with your content", None, {"pics": [T % "commons", T % "lodge", T % "counter"]}),
 "shop": ("shop/index.html", "fan", "Shop", "Website templates, plugins and document kits", None, {"pics": [T % "folio", T % "storefront", T % "edition"]}),
 "signature": ("signature/index.html", "shot", "Signature", "An original website, designed around you", "signature/screens/margin-home.webp", {"dark": 1}),
 "experience": ("experience/index.html", "photo", "Experience", "Custom interactive websites", "assets/img/home/lamp-wide-on.webp", {"pos": "70% 60%", "noscrim": 1}),
 "work": ("work.html", "photo", "The work", "Websites, apps, audio and photography", "assets/img/home/bridge-2560.webp", {"pos": "50% 62%"}),
 "photography": ("archive.html", "photo", "Photo&shy;graphy", "", "assets/img/hero-dancer-red.jpg", {"half": 1, "dark": 1, "pos": "50% 58%", "size": 80}),
 "services": ("services/index.html", "photo", "Services", "Websites, communications, AI, photography, audio and film", "assets/img/work-photography.jpg", {"half": 1, "pos": "62% 50%"}),
 "services-ai": ("services/ai-and-apps/index.html", "type", "AI policy, automation and training", "For organisations in New Zealand", None, {}),
 "services-audio": ("services/audio-production/index.html", "photo", "Audio", "Podcasts, music and sound", "assets/img/home/brass-player-rain.webp", {"half": 1, "pos": "50% 18%"}),
 "services-communications": ("services/communications/index.html", "photo", "Communi&shy;cations", "Campaigns, writing and reports", SV + "lent27-social.jpg", {"half": 1, "size": 78}),
 "services-film-photography": ("services/film-and-photography/index.html", "photo", "Film and photography", "", "assets/img/film-flowers.jpg", {"half": 1, "pos": "60% 50%", "size": 74}),
 "services-squarespace": ("services/squarespace-websites/index.html", "shot", "Square&shy;space websites", "", W % "nextgen", {"size": 74}),
 "services-care": ("services/website-care/index.html", "shot", "Website care", "Updates, fixes and support", W % "futurepartners", {}),
 "services-fix": ("services/website-fix-and-refresh/index.html", "shot", "Website fix and refresh", "", W % "ndcu", {}),
 "not-for-profit": ("not-for-profit-websites/index.html", "shot", "Not-for-profit websites", "", T % "commons", {}),
 "case-amplify": ("case-amplify.html", "shot", "Amplify", "Conference website", W % "amplify", {}),
 "case-bearers": ("case-bearers.html", "photo", "Bearers", "Worship albums", W % "bearers", {"pos": "50% 50%", "right": 1, "contain": 1}),
 "case-butterfly": ("case-butterfly.html", "photo", "Butterfly Builds", "Website and words", W % "butterfly", {"pos": "100% 40%"}),
 "case-futurepartners": ("case-futurepartners.html", "shot", "Future Partners", "Website", W % "futurepartners", {}),
 "case-noted-known": ("case-littlethings.html", "app", "Noted &amp; Known", "An iPhone app", W % "littlethings", {}),
 "case-tino-taonga": ("case-nextgen.html", "shot", "Tino Taonga", "Website for Salvation Army Next Gen", W % "nextgen", {}),
 "case-peniel": ("case-peniel.html", "photo", "Peniel Trust", "Website", W % "peniel", {"pos": "60% 45%"}),
 "case-rhythms": ("case-rhythms.html", "photo", "The Rhythms Podcast", "", W % "rhythms", {"half": 1, "pos": "67% 0%", "panel": 740}),
 "case-wcn": ("case-wcn.html", "photo", "Wellington Church Network", "Website", W % "wcn", {"pos": "50% 60%"}),
 "case-ndcu": ("ndcu/index.html", "photo", "NDCU", "Brand identity and website", "assets/img/home/ndcu-sea-2560.webp", {"pos": "50% 45%"}),
 "kit-sponsorship": ("shop/community-event-sponsorship-kit/index.html", "shot", "Event Sponsorship Kit", "", "shop/assets/community-event-sponsorship-kit/cover.jpg", {"ar": "4/3", "size": 74}),
 "kit-impact": ("shop/small-charity-impact-kit/index.html", "shot", "Small Charity Impact Kit", "", "shop/assets/small-charity-impact-kit/product-preview.jpg", {"ar": "4/3"}),
 "kit-handover": ("shop/website-handover-kit/index.html", "shot", "Website Handover Kit", "", "shop/assets/website-handover-kit/website-handover-kit.jpg", {"ar": "4/3"}),
 "kits": ("shop/document-kits/index.html", "shot", "Document kits", "Ready to edit and send", "shop/assets/small-charity-impact-kit/product-preview.jpg", {"ar": "4/3"}),
}
for slug, pic, title in [("accommodation","lodge","Accom&shy;modation"),("accountant-and-professional","ledger","Accountants and advisers"),("builder-and-trades","toolbelt","Builders and trades"),("cafe-and-food","counter","Cafés and food"),("church-and-parish","chapel","Churches and parishes"),("community-and-charity","commons","Community and charity"),("conference-and-events","programme","Conferences and events"),("early-learning","sandpit","Early learning"),("health-clinic","treatment-room","Health clinics"),("news-and-publishing","edition","News and publishing"),("personal-trainer-and-gym","fieldhouse","Trainers and gyms"),("photographer-and-portfolio","folio","Photo&shy;graphers"),("restaurant-and-takeaway","pass","Restaurants and takeaways"),("salon-and-barber","mirror","Salons and barbers"),("small-shop","storefront","Small shops")]:
    C["template-" + slug] = (f"website-templates/{slug}/index.html", "shot", title, "Website template", T % pic, {"size": 72 if "&shy;" in title or "Restaurants" in title or "Accountants" in title or "Conferences" in title else 80})
SAME = {"privacy/index.html": "home", "shop/licences/index.html": "shop"}

CSS = """@font-face{font-family:Sw;src:url(/assets/fonts/switzer-variable.woff2);font-weight:100 900}
*{box-sizing:border-box;margin:0}body{width:1200px;height:630px;overflow:hidden;position:relative;background:#ebe8e5;color:#141210;font-family:Sw;-webkit-font-smoothing:antialiased}
h1{font-weight:700;font-size:var(--s,88px);line-height:.98;letter-spacing:-.045em;hyphens:manual}
.t{position:absolute;left:64px;bottom:60px;width:430px;z-index:3}.t p{margin-top:22px;font-size:31px;line-height:1.22;font-weight:500;letter-spacing:-.012em}
.b{position:absolute;left:64px;top:54px;z-index:3;font-weight:700;font-size:30px;letter-spacing:-.03em}.b:after{content:"";display:block;width:44px;height:5px;margin-top:14px;background:#b92a15}
.w{color:#fff}.d{background:#141210;color:#fff}
.shot{position:absolute;left:540px;top:64px;height:640px;border-radius:14px 0 0 0;overflow:hidden;box-shadow:0 24px 70px rgba(20,18,16,.28)}.shot img{display:block;height:100%;width:auto}
.full{position:absolute;inset:0}.full img{width:100%;height:100%;object-fit:cover}
.half{position:absolute;inset:0 0 0 auto;width:660px}.half img{width:100%;height:100%;object-fit:cover}
.scrim{position:absolute;inset:0;background:linear-gradient(90deg,rgba(12,10,9,.78),rgba(12,10,9,.45) 42%,rgba(12,10,9,0) 72%)}"""
def card(n):
    _, k, t, l, p, o = C[n]
    s = f'--s:{o.get("size", 88)}px'
    txt = f'<div class="t" style="{s};width:{{w}}px"><h1>{t}</h1>{f"<p>{l}</p>" if l else ""}</div>'
    b = '<div class="b">Singh Studio</div>'
    cls = ""
    if k == "home":
        x = f'<div class="t" style="--s:132px;width:700px"><h1>Singh<br>Studio</h1><p style="font-size:34px;width:560px">{l}</p></div><img src="/{p}" style="position:absolute;right:120px;top:26px;height:578px">'
        x += '<div style="position:absolute;left:64px;top:62px;width:64px;height:7px;background:#b92a15"></div>'
    elif k == "kris":
        x = f'<div class="full"><img src="/assets/img/home/kris-brick-wall.webp" style="object-position:50% 0"></div><div class="scrim" style="opacity:.8"></div><div class="t w" style="--s:190px;width:900px"><h1 style="line-height:.86">{t}</h1><p style="font-size:32px;margin-top:30px;width:400px">{l}</p></div><div class="full" style="z-index:4"><img src="/{p}" style="object-position:50% 0"></div>'
    elif k == "shot":
        cls = "d" if o.get("dark") else ""
        h = 'width:900px;height:auto' if not o.get("ar") else 'height:566px;width:auto'
        x = b + txt.format(w=440) + f'<div class="shot"><img src="/{p}" style="{h}"></div>'
    elif k == "app":
        cls = "y"; x = '<style>.y{background:#ffc61e}</style>' + b + txt.format(w=430) + f'<div style="position:absolute;left:520px;top:0;width:680px;height:630px;background:url(/{p}) left 46%/1290px auto"></div>'
    elif k == "fan":
        a = o["pics"]
        x = b + txt.format(w=460) + "".join(f'<div style="position:absolute;left:{L}px;top:{Y}px;width:{w}px;height:{h}px;border-radius:12px;overflow:hidden;box-shadow:0 20px 60px rgba(20,18,16,.3);z-index:{z}"><img src="/{q}" style="width:100%;height:100%;object-fit:cover;object-position:0 0"></div>' for q, L, Y, w, h, z in [(a[1], 700, 48, 560, 330, 1), (a[0], 560, 176, 560, 340, 2), (a[2], 790, 400, 470, 290, 3)])
    elif k == "bars":
        rows = [(2.4, 5, 0), (5, 22.8, 1), (16.7, 38.9, 0), (7.2, 85.4, 0)]
        x = b + f'<div class="t" style="--s:92px;width:760px"><h1>{t}</h1></div>' + '<div style="position:absolute;right:64px;top:64px;width:400px">' + "".join(f'<div style="height:34px;margin-bottom:22px;border-radius:7px;background:rgba(20,18,16,.08);position:relative"><i style="position:absolute;inset-block:0;left:{a}%;width:{w}%;border-radius:7px;background:{"#b92a15" if r else "#141210"}"></i></div>' for a, w, r in rows) + "</div>"
    elif k == "type":
        x = '<style>body{background:#b92a15}.b:after{background:#fff!important}</style>' + b.replace('"b"', '"b w"') + f'<div class="t w" style="--s:112px;width:1000px"><h1>{t}</h1><p>{l}</p></div>'
    else:
        pos = f'object-position:{o.get("pos", "50% 50%")}'
        if o.get("half"):
            cls = "d" if o.get("dark") else ""; x = b + txt.format(w=440 if not o.get("panel") else 380) + f'<div class="half" style="width:{o.get("panel", 660)}px"><img src="/{p}" style="{pos}"></div>'
        elif o.get("contain"):
            cls = "d"; x = b + txt.format(w=460) + f'<div class="half"><img src="/{p}" style="width:auto;height:630px;object-fit:cover;position:absolute;right:-174px"></div>'
        elif o.get("right"):
            x = f'<div class="full"><img src="/{p}" style="{pos}"></div><div class="scrim" style="transform:scaleX(-1)"></div>' + b.replace('class="b"', 'class="b w" style="left:670px"') + txt.format(w=460).replace('class="t"', 'class="t w"').replace("--s", "left:670px;--s")
        else:
            x = f'<div class="full"><img src="/{p}" style="{pos}"></div>' + ("" if o.get("noscrim") else '<div class="scrim"></div>') + b.replace('"b"', '"b w"') + txt.format(w=620).replace('"t"', '"t w"')
    return f'<!doctype html><meta charset=utf-8><style>{CSS}</style><body class="{cls}">{x}'
def alt(n):
    _, k, t, l, *_ = C[n]
    t = html.unescape(re.sub(r"<br>", " ", t).replace("&shy;", ""))
    return html.escape(t + (f". {l}" if l else "") + (". Singh Studio." if n != "home" else "."))
def with_share(page, s):
    """The page's html with its designed share picture set. The shop and template builders call this too."""
    n = SAME.get(page) or next((k for k, c in C.items() if c[0] == page), None)
    if not n: return s
    u = f"https://www.singhstudio.co.nz/assets/img/share/{n}.jpg"
    s = re.sub(r'\n?[ \t]*<meta (?:property|name)="(?:og:image(?::width|:height|:alt|:type)?|twitter:image(?::alt)?)"[^>]*>', "", s)
    tags = f'<meta property="og:image" content="{u}">\n  <meta property="og:image:width" content="1200">\n  <meta property="og:image:height" content="630">\n  <meta property="og:image:alt" content="{alt(n)}">'
    m = re.search(r'<meta property="og:description"[^>]*>', s) or re.search(r'<meta property="og:title"[^>]*>', s)
    return s[:m.end()] + "\n  " + tags + s[m.end():]
class H(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a): pass
    def do_GET(self):
        if self.path.startswith("/__card/"):
            d = card(self.path[8:]).encode(); self.send_response(200); self.send_header("content-type", "text/html"); self.end_headers(); self.wfile.write(d)
        else: super().do_GET()
if __name__ == "__main__":
    from playwright.sync_api import sync_playwright
    names = [a for a in sys.argv[1:] if not a.startswith("-")] or list(C); OUT.mkdir(exist_ok=True)
    v = http.server.ThreadingHTTPServer(("127.0.0.1", 0), functools.partial(H, directory=str(R))); threading.Thread(target=v.serve_forever, daemon=True).start()
    with sync_playwright() as p:
        b = p.chromium.launch(); g = b.new_page(viewport={"width": 1200, "height": 630})
        for n in names:
            g.goto(f"http://127.0.0.1:{v.server_port}/__card/{n}", wait_until="networkidle"); g.evaluate("document.fonts.ready")
            bad = g.evaluate("[...document.images].filter(i=>!i.naturalWidth).map(i=>i.src)")
            over = g.evaluate("(()=>{const t=document.querySelector('.t'),h=t.querySelector('h1');return h.scrollWidth>t.clientWidth+2||t.getBoundingClientRect().top<120&&!!document.querySelector('.b')})()")
            if bad or over: print("CHECK", n, bad, "text too big" if over else "")
            g.screenshot(path=str(OUT / f"{n}.jpg"), type="jpeg", quality=88)
        b.close()
    if "--set" in sys.argv:
        for pg in [c[0] for c in C.values()] + list(SAME):
            f = R / pg; f.write_text(with_share(pg, f.read_text()))
    print(len(names), "pictures")
