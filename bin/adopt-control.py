#!/usr/bin/env python3
"""Put the shared "Try it on" control on the Commons and Edition demos.

    python3 bin/adopt-control.py [--kit PATH/TO/Templates/kit]

Copies the kit's control files to templates/kit/ (as Templates/kit/build.py lays them out) and patches every page,
stylesheet and script of templates/commons/ and templates/edition/. Safe to run again, and safe to run after a
fresh Commons rebuild has overwritten templates/commons/. It stops with a message if the markup it expects has moved.
"""
import hashlib
import json
import os
import re
import shutil
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = os.path.join(ROOT, 'templates')
KIT_FILES = ('tryon.js', 'tryon.css', 'motion.js', 'motion.css', 'switzer-variable.woff2')
MARK = '/* adopt-control */'
GF = 'https://fonts.googleapis.com/css2?'


def die(msg):
    raise SystemExit('adopt-control: ' + msg)


def find_kit():
    if '--kit' in sys.argv:
        return sys.argv[sys.argv.index('--kit') + 1]
    d = ROOT
    while os.path.dirname(d) != d:
        d = os.path.dirname(d)
        k = os.path.join(d, 'Templates', 'kit')
        if os.path.isfile(os.path.join(k, 'build.py')):
            return k
    die('cannot find Templates/kit; pass --kit')


def read(p):
    with open(p, encoding='utf-8') as f:
        return f.read()


def write(p, text):
    if os.path.isfile(p) and read(p) == text:
        return
    with open(p, 'w', encoding='utf-8', newline='\n') as f:
        f.write(text)


def sub(text, pattern, repl, where, count=0, need=True):
    """Regex replace that fails loudly when nothing matches."""
    out, n = re.subn(pattern, repl, text, count=count, flags=re.S)
    if need and not n:
        die('%s: expected markup not found: %s' % (where, pattern))
    return out


def attr(text, pattern, extra, where, count=1, need=True):
    """Add attributes just before the `>` of the tag that `pattern` matches (group 1 = the tag without `>`)."""
    return sub(text, pattern, lambda m: m.group(1) + ' ' + extra + m.group(0)[len(m.group(1)):], where, count, need)


# ---------------------------------------------------------------- configuration
def pal(key, name, ink, paper, tint, main, on_main, accent, on_accent, second, line, dark, on_dark):
    return {'key': key, 'name': name, 'tokens': {
        'ink': ink, 'paper': paper, 'tint': tint, 'main': main, 'on-main': on_main, 'accent': accent,
        'on-accent': on_accent, 'second': second, 'line': line, 'dark': dark, 'on-dark': on_dark}}


def face(key, name, families, head, body, weight, track='normal'):
    return {'key': key, 'name': name, 'href': GF + families + '&display=swap', 'vars': {
        'font-head': head, 'font-body': body, 'head-weight': weight, 'head-track': track, 'head-case': 'none'}}


def commons_pal(key, name, ink, main, accent, soft, second, tint):
    return pal(key, name, ink, '#ffffff', tint, main, ink, accent, '#ffffff', second, soft, ink, '#ffffff')


def edition_pal(key, name, accent, second):
    return pal(key, name, '#1C1917', '#FBF9F4', '#F2EDE3', accent, '#FBF9F4', accent, '#FBF9F4', second, '#E3DCCE',
               '#201B17', '#F4EFE6')


SITES = {
    'commons': {
        'templateName': 'Commons', 'name': 'Tide Street Community House',
        # The same words name the street, so the short name is left to the data-t="short" marks on the page.
        'short': 'Tide Street Community House', 'town': 'Lower Hutt',
        'palettes': [
            commons_pal('kitchen', 'Kitchen', '#2a1a2e', '#ffcf4a', '#c9361a', '#bfdfe8', '#b9d17a', '#f6f1f4'),
            commons_pal('harbour', 'Harbour', '#0f2438', '#9fd3e6', '#b23a0e', '#ffe0b0', '#c9dca8', '#eef4f7'),
            commons_pal('garden', 'Garden', '#17301f', '#b9d17a', '#8a2f5b', '#f6d9e0', '#ffd98a', '#f2f6ec'),
            commons_pal('dusk', 'Dusk', '#1d1a3a', '#f2a7b5', '#4c3fb5', '#ffe1a8', '#c4c0ee', '#f5f2fb')],
        'types': [
            face('table', 'Table', 'family=Bricolage+Grotesque:opsz,wdth,wght@12..96,75..100,200..800&family=Instrument+Sans:wdth,wght@75..100,400..700',
                 "'Bricolage Grotesque', sans-serif", "'Instrument Sans', sans-serif", '750', '-0.03em'),
            face('workshop', 'Workshop', 'family=Familjen+Grotesk:wght@400..700',
                 "'Familjen Grotesk', sans-serif", "'Familjen Grotesk', sans-serif", '700'),
            face('hall', 'Hall', 'family=Young+Serif&family=Hanken+Grotesk:wght@400..700',
                 "'Young Serif', serif", "'Hanken Grotesk', sans-serif", '400')],
        'setups': [
            {'key': 'community', 'label': 'Community house'},
            {'key': 'charity', 'label': 'Charity or trust', 'photo': 'pantry',
             'headline': 'Help us keep a seat for everyone.',
             'line': '{name} is a charity in {town}. Gifts and spare hours keep most of what we do free for the people who come.',
             'button': {'label': 'Give', 'href': '#give'},
             'services': [
                 {'name': 'Food', 'text': 'Kai Night on Tuesdays and the pantry on Thursdays.'},
                 {'name': 'Learning', 'text': 'Homework Club after school and te reo for beginners on Wednesdays.'},
                 {'name': 'Making and mending', 'text': 'Repair Café on the first Saturday of the month.'},
                 {'name': 'Little ones', 'text': 'Playgroup on Friday mornings.'}],
             'progHead': 'What your support keeps going',
             'progIntro': 'All of these run through the week, and most of them are free to come to.',
             'kind': 'charity'},
            {'key': 'club', 'label': 'Club or society', 'photo': 'kai',
             'headline': 'Club night is Tuesday. Come and meet us.',
             'line': '{name} is a club in {town}. We eat together every week and look after the hall between us.',
             'button': {'label': 'Come to club night', 'href': '#table'},
             'headerButton': {'label': 'Visit', 'href': 'find-us/'},
             'services': [
                 {'name': 'Club night', 'text': 'Tuesdays from 5.30 to 7.30pm, at three long tables.'},
                 {'name': 'Working bees', 'text': 'Every other Saturday in the garden, with tea supplied.'},
                 {'name': 'Hall hire', 'text': 'The hall, the kitchen and the front room can be booked.'}],
             'progHead': 'What the club does',
             'progIntro': 'Turn up to any of these and someone will show you round.',
             'noteLine': 'One short email on Thursday mornings, with what is on over the weekend and the week after.',
             'kind': 'club'}],
    },
    'edition': {
        'templateName': 'Edition', 'name': 'Groundwork', 'short': 'Groundwork', 'town': 'Whanganui',
        'palettes': [
            edition_pal('newsprint', 'Newsprint', '#1F4E79', '#163A5B'),
            edition_pal('terracotta', 'Terracotta', '#A63D24', '#6B7F3A'),
            edition_pal('kawakawa', 'Kawakawa', '#2E5E3A', '#B8562B'),
            edition_pal('marigold', 'Marigold', '#7D4F00', '#2F6B57')],
        'types': [
            face('broadsheet', 'Broadsheet', 'family=Archivo:wght@400..800&family=Newsreader:ital,opsz,wght@0,6..72,200..800;1,6..72,200..800',
                 "'Newsreader', serif", "'Newsreader', serif", '700'),
            face('hall', 'Hall', 'family=Young+Serif&family=Hanken+Grotesk:wght@400..800',
                 "'Young Serif', serif", "'Hanken Grotesk', sans-serif", '400'),
            face('workshop', 'Workshop', 'family=Familjen+Grotesk:wght@400..700',
                 "'Familjen Grotesk', sans-serif", "'Familjen Grotesk', sans-serif", '700')],
        'setups': [
            {'key': 'news', 'label': 'News site'},
            {'key': 'magazine', 'label': 'Magazine', 'photo': 'orchard',
             'alt': 'A man with a ladder walking between rows of bare orchard trees on a grass lane.',
             'kicker': 'Features',
             'headline': {'label': 'The orchard at the end of Rātā Street', 'href': 'features/the-orchard-at-the-end-of-rata-street/'},
             'line': 'Thirty-one years after the first twelve trees went in, Rātā Street Orchard in Napier has 46 trees, 62 pickers and a roster kept on a whiteboard.',
             'cta': {'label': 'Read the full story', 'href': 'features/the-orchard-at-the-end-of-rata-street/'},
             'button': {'label': 'Browse the issues', 'href': 'magazine/'},
             'tagline': 'The quarterly of the community gardens of Aotearoa',
             'resHead': 'Inside',
             'services': [
                 {'name': 'Features', 'text': 'Longer pieces from gardens around the country.'},
                 {'name': 'Comment', 'text': 'Columns from the people who do the digging.'},
                 {'name': 'The archive', 'text': 'Every issue since the first photocopied newsletter.'},
                 {'name': 'Growing calendar', 'text': 'What to sow, plant and pick each fortnight.'}],
             'mailLine': 'A weekly email with new stories from the gardens.'},
            {'key': 'member', 'label': 'Member or trade body', 'photo': 'hui-workshop',
             'alt': 'People seated on chairs in a timber-floored hall, listening.',
             'kicker': 'Members',
             'headline': {'label': 'Members’ survey results are in', 'href': 'news/members-survey-results-are-in/'},
             'line': 'Gardeners put water, leases and volunteers at the top of their worries. The full results are online for members.',
             'cta': {'label': 'Read the full story', 'href': 'news/members-survey-results-are-in/'},
             'button': {'label': 'Get member updates'},
             'tagline': 'News for the member gardens of Aotearoa',
             'resHead': 'For members',
             'services': [
                 {'name': 'Model licence to occupy', 'text': 'The text adopted at the hui, with notes for councils and for gardens.'},
                 {'name': 'Governance kit', 'text': 'Constitutions, meeting notes and the yearly accounts, in plain language.'},
                 {'name': 'Running a working bee', 'text': 'A checklist for the day, from tools and morning tea to the safety talk.'},
                 {'name': 'Find a garden', 'text': 'Member gardens and the five regions.'}],
             'mailLine': 'Members get the week’s news from the gardens by email.'}],
    },
}


def config(slug, root):
    c = SITES[slug]
    setups = []
    for s in c['setups']:
        d = {k: v for k, v in s.items() if k not in ('photo', 'alt')}
        if s.get('photo'):
            base = '%simg/%s-' % (root, s['photo'])
            if not os.path.isfile(os.path.join(OUT, slug, 'img', s['photo'] + '-1200.webp')):
                die('%s: missing photo %s' % (slug, s['photo']))
            alt = s.get('alt') or {'pantry': 'A wooden crate of peppers, tomatoes and aubergines seen from above.',
                                   'kai': 'Hands passing a small plate of food across a table.'}[s['photo']]
            d['photo'] = {'src': base + '1200.webp', 'alt': alt,
                          'srcset': ', '.join('%s%d.webp %dw' % (base, w, w) for w in (640, 1200, 2400))}
        for k in ('button', 'headline', 'cta', 'headerButton'):
            h = d.get(k)
            if isinstance(h, dict) and h.get('href') and not h['href'].startswith('#'):
                d[k] = dict(h, href=root + h['href'])
        setups.append(d)
    return {'slug': slug, 'templateName': c['templateName'], 'name': c['name'], 'short': c['short'], 'town': c['town'],
            'allUrl': root + '../../website-templates/', 'css': root + '../kit/tryon.css', 'palettes': c['palettes'],
            'types': c['types'], 'setups': setups, 'preset': {}}


# ---------------------------------------------------------------- head and scripts
NIGHT = ('var d=document.documentElement;d.classList.add("js");try{var s=localStorage.getItem("edition.night");'
         'var n=(s==="1"||s==="0")?s==="1":matchMedia("(prefers-color-scheme: dark)").matches;if(n)d.classList.add("night");}catch(e){}')
STAGE = ('try{var st=sessionStorage.getItem("edition.stage");if(!sessionStorage.getItem("tio:edition")&&location.hash.indexOf("#look=")!==0'
         '&&(st==="lantern"||st==="casebook"||st==="southerly"))d.setAttribute("data-stage",st);}catch(e){}')
OLD_HEAD = {'commons': r"<script>\s*\(function\(\)\{[^<]*?commons\.v1[^<]*?</script>",
            'edition': r'<script>\(function\(\)\{[^\n]*?edition\.night[^\n]*?</script>'}


def head_block(slug, root, boot, css_v, base):
    cfg = json.dumps(config(slug, root), ensure_ascii=False, separators=(',', ':')).replace('<', '\\u003c')
    pre = '<script>(function(){%s%s%s})();</script>\n' % (NIGHT, base, STAGE) if slug == 'edition' else ''
    return ('<!--tio:head-->\n' + pre +
            '<style>html.tio-pending body{visibility:hidden}</style>\n'
            '<script>window.TRYON=%s;\n%s\n(function(){var s=window.TRYON.boot.state.s;if(s)document.documentElement.setAttribute("data-setup",s);})();</script>\n'
            '<link rel="stylesheet" href="%s../kit/tryon.css?v=%s">\n'
            '<!--/tio:head-->' % (cfg, boot, root, css_v))


def patch_shell(slug, t, root, boot, vers, where):
    """Head block, old panel out, shared script in. The marked blocks are rewritten on every run."""
    # Edition's 404 writes its own <base> from the head script; that line is carried into the new one
    m = re.search(r'var p=location\.pathname.*?document\.write\(\'<base href="\'\+b\+\'">\'\);', t)
    block = head_block(slug, root, boot, vers['tryon.css'], m.group(0) if m else '')
    if '<!--tio:head-->' in t:
        t = sub(t, r'<!--tio:head-->.*?<!--/tio:head-->', lambda m: block, where)
    else:
        t = sub(t, OLD_HEAD[slug], lambda m: block, where, 1)
        if slug == 'commons':
            t = sub(t, r'\n<div class="tio needs-js" id="tio">.*?</div>\n', '', where, 1)
        else:
            t = sub(t, r'\n<div class="tio" id="tio">.*?</div>(?=\n<dialog)', '', where, 1)
        t = sub(t, r'\n<dialog (?:id="tio-panel" class="tio-panel"|class="tio-panel" id="tio-panel").*?</dialog>', '', where, 1)
    tag = '<script src="%s../kit/tryon.js?v=%s"></script><!--tio:js-->\n' % (root, vers['tryon.js'])
    if '<!--tio:js-->' in t:
        t = sub(t, r'<script src="[^"]*kit/tryon\.js[^"]*"></script><!--tio:js-->\n', lambda m: tag, where)
    else:
        t = sub(t, r'(?=<script src="(?:\.\./)*js/|<script>document\.write\("<script)', lambda m: tag, where, 1)
    return t


# ---------------------------------------------------------------- Commons pages
def commons_page(t, root, home, where):
    t = t.replace('The Commons template', 'the Commons template')
    t = re.sub(r'\bdata-org-full\b', 'data-t="name"', t)
    t = re.sub(r'\bdata-org\b(?!-)', 'data-t="short"', t)
    t = re.sub(r'\bdata-town\b', 'data-t="town"', t)
    if 'data-t-logo' not in t:
        t = sub(t, r'(<svg class="logo-mark"[^>]*>.*?</svg>)', r'<span data-t-logo style="display:contents">\1</span>', where)
    if 'data-t="headerButton"' not in t:
        t = attr(t, r'(<a class="btn btn-accent give-btn"[^>]*)>', 'data-t="headerButton"', where)
        t = sub(t, r'is a made-up community house,', 'is a made-up <span data-t="kind">community house</span>,', where)
        t = attr(t, r'(<p)>Registered charity CC00000', 'data-setup-hide="club"', where)
    if not home or 'data-t="headline"' in t:
        return t
    t = attr(t, r'(<h1 id="h1")>', 'data-t="headline"', where)
    t = attr(t, r'(<p class="lead")>', 'data-t="line"', where)
    t = attr(t, r'(<a class="btn btn-ink" href="#table")>Save a seat', 'data-t="button"', where)
    t = attr(t, r'(<a class="btn btn-outline" href="#week")>', 'data-setup-hide="club"', where)
    t = attr(t, r'(<a class="notice-link" href="#week")>', 'data-setup-hide="club"', where)
    t = attr(t, r'(<img id="hero-img"[^>]*)>', 'data-t-photo', where)
    t = attr(t, r'(<h2 id="prog-h")>', 'data-t="progHead"', where)
    t = attr(t, r'(<p class="prog-intro")>', 'data-t="progIntro"', where)
    t = sub(t, r'( *)(<div class="mosaic")>',
            r'\1<ul class="tio-list" data-t="services"><li><h3 data-f="name"></h3><p data-f="text"></p></li></ul>\n'
            r'\1\2 data-setup-hide="charity club">', where, 1)
    for sec in ('week-sec', 'story-sec', 'count-sec on-ink', 'give-sec', 'help-sec', 'people-sec'):
        t = attr(t, r'(<section class="%s"[^>]*)>' % sec, 'data-setup-hide="club"', where)
    t = sub(t, r'(<h2 id="note-h">The Thursday note</h2>\s*<p)>', r'\1 data-t="noteLine">', where, 1)
    return t


def commons_css(t, where):
    if MARK in t:
        return t[:t.index(MARK)] + COMMONS_CSS
    a = t.find('/* ---------- Try it on ----------')
    b = t.find('.long-name .logo {')
    if a < 0 or b < a:
        die(where + ': Try it on styles not found')
    old = t[a:b]
    m = re.search(r'@media \(prefers-reduced-motion: reduce\) \{\n  html \{ scroll-behavior.*?\n\}', old, re.S)
    if not m:
        die(where + ': reduced motion rules not found')
    keep = '\n'.join(l for l in m.group(0).split('\n') if '.tio' not in l)
    t = t[:a] + keep + '\n\n' + t[b:]
    t = sub(t, r'html\.pending \[data-org\][^\n]*\n', '', where)
    t = t.replace(', .tio-panel', '')
    return t.rstrip('\n') + '\n\n' + COMMONS_CSS


COMMONS_CSS = MARK + """
/* The shared Try it on control (../kit/): its variables mapped onto this demo's, and what the setups show. */
:root { --paper: var(--page); --on-main: var(--ink); --line: var(--ink); --dark: var(--ink); --on-dark: var(--page); --font-head: var(--f-head); --font-body: var(--f-body); --head-weight: var(--hw); }
/* a visitor's own colour: this design puts dark ink on the main colour, so use a pale tint of theirs */
:root[style*="--accent"] { --main: color-mix(in oklab, var(--accent) 30%, #fff) !important; }
.logo { --tio-logo-h: 36px; }
.tio-list { display: none; }
html[data-setup="charity"] .tio-list, html[data-setup="club"] .tio-list { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 250px), 1fr)); gap: var(--gut); }
.tio-list li { border-top: 3px solid var(--ink); padding-top: 16px; display: grid; gap: 8px; align-content: start; }
html[data-setup="charity"] [data-setup-hide~="charity"], html[data-setup="club"] [data-setup-hide~="club"] { display: none !important; }
"""


def commons_js(t, where):
    if MARK in t:
        return t
    t = sub(t, r"var KEY = 'commons\.v1', KEYI = 'commons\.img', ", 'var ', where, 1)
    t = sub(t, r'  /\* ---------- Customisation .*?(?=  /\* ---------- Notice)', '', where, 1)
    t = sub(t, r'  /\* ---------- Try it on ---------- \*/.*?(?=  /\* ---------- Map labels)', lambda m: "  var SVGNS = 'http://www.w3.org/2000/svg';\n\n", where, 1)
    t = sub(t, r'function orgFull\(\) \{[^\n]*\}', "function orgFull() { return window.TIO ? window.TIO.value('name') : D.org.full; }", where, 1)
    t = sub(t, r'function townName\(\) \{[^\n]*\}', "function townName() { return window.TIO ? window.TIO.value('town') : D.org.town; }", where, 1)
    t = sub(t, r"var name = \(custom\.org \|\| ''\)\.trim\(\) \|\| D\.org\.full;", 'var name = orgFull();', where, 1)
    t = sub(t, r'initTio\(\); initTioHide\(\); ', '', where, 1)
    # the headline follows the clock only while the first setup is showing
    t = sub(t, r'if \(h1\) h1\.textContent = heroLine\(ms\);',
            "if (h1 && (!window.TIO || window.TIO.value('setup') === 'community')) h1.textContent = heroLine(ms);", where, 1)
    glue = """  """ + MARK + """
  /* what follows the shared Try it on control: the chosen setup, a long name in the header, the name on the home map */
  function tioLook() {
    var T = window.TIO, typed = T && T.value('name') !== D.org.full;
    if (T) root.setAttribute('data-setup', T.value('setup'));
    root.classList.toggle('long-name', (typed ? T.value('short') : D.org.name).length > 14);
    layoutMap();
    refreshClock();
  }
  doc.addEventListener('tio:change', tioLook);
  tioLook();
"""
    t = sub(t, r"(?=  root\.classList\.add\('ready'\);)", lambda m: glue, where, 1)
    if re.search(r'\bcustom\b\.|\bimgs\.|applyOrg|saveCustom', t):
        die(where + ': old panel code still referenced')
    return t


# ---------------------------------------------------------------- Edition pages
def edition_page(t, root, home, where):
    if 'data-t="town"' not in t:
        t = re.sub(r'(Ridgway Street,(?:\s|<br>)*)Whanganui(?![^<>]*>)', r'\1<span data-t="town">Whanganui</span>', t)
    if 'data-t-logo' not in t:
        t = sub(t, r'(<svg class="mark (?:mark|foot|drawer|mini)"[^>]*>.*?</svg>)', r'<span data-t-logo style="display:contents">\1</span>', where)
    if 'data-t="button"' not in t:
        t = attr(t, r'(<a class="(?:btn btn-solid|slim-sub)" href="[^"]*#mailout"[^>]*)>Join the mailout', 'data-t="button"', where, 0)
        t = attr(t, r'(<(?:p|span) class="(?:tagline|foot-line)"[^>]*)>News from', 'data-t="tagline"', where, 0)
    if not home or 'data-t="headline"' in t:
        return t
    a = t.index('<div id="lead-pkg">')
    b = t.index('<div class="secondary">', a)
    lead = t[a:b]
    lead = attr(lead, r'(<p class="kicker")>', 'data-t="kicker"', where)
    lead = attr(lead, r'(<a class="hl" href="[^"]*")>', 'data-t="headline"', where)
    lead = attr(lead, r'(<p class="stand")>', 'data-t="line"', where)
    lead = attr(lead, r'(<p class="meta")>', 'data-setup-hide="magazine member"', where)
    lead = sub(lead, r'(<a class="lead-cta" href="[^"]*")>Read the full story ',
               r'\1 data-t="cta"><span data-t-label>Read the full story</span> ', where, 1)
    lead = attr(lead, r'(<img [^>]*)>', 'data-t-photo', where)
    lead = attr(lead, r'(<figcaption class="cap")>', 'data-setup-hide="magazine member"', where)
    t = t[:a] + lead + t[b:]
    t = attr(t, r'(<section class="on-night band"[^>]*)>', 'data-setup-hide="magazine"', where)
    t = attr(t, r'(<section [^>]*aria-labelledby="gardens-h")>', 'data-setup-hide="magazine"', where)
    t = attr(t, r'(<section [^>]*aria-labelledby="nb-h")>', 'data-setup-hide="magazine"', where)
    t = attr(t, r'(<h2 class="sect" id="res-h")>', 'data-t="resHead"', where)
    t = attr(t, r'(<ul class="res")>', 'data-t="services"', where)
    t = sub(t, r'(<ul class="res" data-t="services">\s*<li><a [^>]*>)<h3>(.*?)</h3><p>', r'\1<h3 data-f="name">\2</h3><p data-f="text">', where, 1)
    t = sub(t, r'(<h2 id="nl-h">Join the mailout</h2>\s*<p)>', r'\1 data-t="mailLine">', where, 1)
    return t


def edition_css(t, where):
    if MARK in t:
        return t[:t.index(MARK)] + EDITION_CSS
    t = sub(t, r'\n/\* Try it on \*/\n.*?(?=\n/\* type pairings \*/)', '\n', where, 1)
    t = sub(t, r',\.tio \.hint,\.tio-body \.hint', '', where, 1)
    return t.rstrip('\n') + '\n\n' + EDITION_CSS


EDITION_CSS = MARK + """
/* The shared Try it on control (../kit/): its variables mapped onto this demo's, and what the setups show. */
:root{--main:var(--band-bg);--on-main:var(--band-ink);--line:var(--hairline);--dark:var(--night);--on-dark:var(--paper-on-night);--font-head:var(--display);--font-body:var(--serif)}
/* a visitor's own colour, on paper and in the night edition */
html:not(.night)[style*="--accent"]{--accent-deep:color-mix(in oklab,var(--accent) 80%,#000)!important;--second:var(--accent-deep)!important;--second-text:var(--accent)!important;--btn-bg:var(--accent)!important;--btn-bg-hover:var(--accent-deep)!important;--btn-ink:#FBF9F4!important;--band-bg:var(--accent)!important;--band-ink:#FBF9F4!important;--accent-on-night:color-mix(in oklab,var(--main) 38%,#fff)!important;--sel-bg:var(--accent)!important;--sel-ink:#FBF9F4!important}
html.night[style*="--accent"]{--btn-bg:var(--accent)!important;--btn-bg-hover:var(--accent-deep)!important;--btn-ink:#17130F!important;--accent:color-mix(in oklab,var(--main) 38%,#fff)!important;--accent-deep:color-mix(in oklab,var(--main) 30%,#fff)!important;--second:var(--accent-deep)!important;--second-text:var(--accent)!important;--accent-on-night:var(--accent)!important;--band-bg:color-mix(in oklab,var(--main) 35%,#17130F)!important;--sel-bg:var(--accent)!important;--sel-ink:#141110!important}
.brand{--tio-logo-h:69px}
.mini{--tio-logo-h:26px}
.foot-brand{--tio-logo-h:47px}
.drawer-top .brand{--tio-logo-h:38px}
@media (max-width:819px){.brand{--tio-logo-h:38px}}
/* light button text on these colours at night; the dark text they had read under 3 to 1 */
html.night:not([data-stage]):is([data-palette="terracotta"],[data-palette="kawakawa"],[data-palette="marigold"]){--btn-ink:#F2ECE1}
/* kept from the old corner button, so the foot of the page sits as it did */
.foot-base{padding-bottom:5.5rem}
/* things fixed to the bottom sit above the bar */
.drawer,.ovl,.lb{bottom:var(--tio-bar,0px)}
.toast{bottom:calc(2rem + var(--tio-bar,0px))}
.upnext{bottom:calc(14px + var(--tio-bar,0px))}
@media (max-width:819px){.upnext{bottom:var(--tio-bar,0px)}}
@media (min-width:820px){.upnext{right:auto;left:14px}}
html[data-setup="magazine"]:not([data-stage]) [data-setup-hide~="magazine"],html[data-setup="member"]:not([data-stage]) [data-setup-hide~="member"]{display:none!important}
"""

EDITION_GLUE = """  """ + MARK + """
  /* ---------------------------------------------------------- the shared Try it on control (../kit/tryon.js) */
  var T = window.TIO;
  if (T) {
    var SERVICE_LINKS = { magazine: ["features/", "comment/", "magazine/", "resources/"], member: ["resources/", "resources/", "resources/", "network/"] };
    var innerImg = $(".art-hero img") || $(".nf-photo img");
    var inner0 = innerImg ? { src: innerImg.getAttribute("src"), set: innerImg.getAttribute("srcset") } : null;
    var innerFull = innerImg && innerImg.closest("[data-full]");
    var full0 = innerFull ? innerFull.getAttribute("data-full") : null;
    var renamed = false;
    var tioLook = function () {
      var setup = T.value("setup");
      html.setAttribute("data-setup", setup);
      BRAND = T.value("name");
      if (!html.getAttribute("data-stage") && (renamed || BRAND !== "Groundwork")) {
        renamed = true;
        $$(".wm, .foot-wm").forEach(function (w) { setWordmark(w, wmParts(["Ground", "work"])); });
      }
      var head = $("#lead-pkg .hd-lead a"), mat = $("#lead-pkg a.mat");
      if (head && mat) mat.setAttribute("href", head.getAttribute("href"));
      if (SERVICE_LINKS[setup]) $$(".res li a").forEach(function (a, i) { a.setAttribute("href", ROOT + SERVICE_LINKS[setup][i]); });
      if (innerImg) {
        /* a visitor's own photo also stands in for the picture at the top of a story */
        var own = SS.get("tio:edition:photo");
        if (own) { innerImg.removeAttribute("srcset"); innerImg.src = own; if (innerFull) innerFull.setAttribute("data-full", own); }
        else if (innerImg.getAttribute("src") !== inner0.src) {
          innerImg.src = inner0.src; if (inner0.set) innerImg.setAttribute("srcset", inner0.set); if (full0) innerFull.setAttribute("data-full", full0);
        }
      }
    };
    document.addEventListener("tio:change", function () {
      if (html.getAttribute("data-stage")) { applyStage("groundwork"); T.apply(); }
      SS.set("edition.stage", "groundwork");
      tioLook();
    });
    tioLook();
  }
})();
"""


def edition_js(t, where):
    if MARK in t:
        return t
    t = sub(t, r'  /\* -+ Try it on \*/\n.*\Z', lambda m: EDITION_GLUE, where, 1)
    # the front-page switch keeps the lead's own elements, so the control's marks survive a round trip
    t = sub(t, r'var baseHTML = leadPkg \? leadPkg\.innerHTML : "";',
            'var baseNodes = leadPkg ? Array.prototype.slice.call(leadPkg.childNodes) : [];', where, 1)
    t = sub(t, r'if \(key === "groundwork"\) leadPkg\.innerHTML = baseHTML;',
            'if (key === "groundwork") leadPkg.replaceChildren.apply(leadPkg, baseNodes);', where, 1)
    # typing in the control's panel must not set off the page's one-key shortcuts
    t = sub(t, r'tag === "input" \|\| tag === "textarea" \|\| tag === "select";',
            'tag === "input" || tag === "textarea" || tag === "select" || tag === "tio-control";', where, 1)
    t = sub(t, r'if \(tag === "input" \|\| tag === "textarea" \|\| tag === "select"\) return;',
            'if (tag === "input" || tag === "textarea" || tag === "select" || tag === "tio-control") return;', where, 1)
    return t


# ---------------------------------------------------------------- run
def main():
    kit = find_kit()
    dest = os.path.join(OUT, 'kit')
    os.makedirs(dest, exist_ok=True)
    for n in KIT_FILES:
        a, b = os.path.join(kit, n), os.path.join(dest, n)
        if not os.path.isfile(b) or open(a, 'rb').read() != open(b, 'rb').read():
            shutil.copyfile(a, b)
    vers = {n: hashlib.sha1(open(os.path.join(dest, n), 'rb').read()).hexdigest()[:8] for n in KIT_FILES}
    boot = (read(os.path.join(kit, 'colour.js')) + read(os.path.join(kit, 'boot.js'))).strip()

    pages = {'commons': commons_page, 'edition': edition_page}
    total = 0
    for slug, patch in pages.items():
        base = os.path.join(OUT, slug)
        for folder, dirs, names in os.walk(base):
            dirs.sort()
            for n in sorted(names):
                if not n.endswith('.html'):
                    continue
                p = os.path.join(folder, n)
                rel = os.path.relpath(p, base).replace(os.sep, '/')
                t = read(p)
                if slug == 'commons' and 'id="tio' not in t and 'tio:head' not in t:
                    continue  # a redirect or stub without the panel
                root = '' if rel == '404.html' else '../' * rel.count('/')
                t = patch_shell(slug, t, root, boot, vers, rel)
                write(p, patch(t, root, rel == 'index.html', slug + '/' + rel))
                total += 1
    for rel, fn in (('commons/css/base.css', commons_css), ('commons/js/commons.js', commons_js),
                    ('edition/css/edition.css', edition_css), ('edition/js/edition.js', edition_js)):
        p = os.path.join(OUT, rel)
        write(p, fn(read(p), rel))
    print('adopt-control: %d pages use the shared control' % total)


if __name__ == '__main__':
    main()
