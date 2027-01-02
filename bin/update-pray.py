#!/usr/bin/env python3
"""Refresh the Pray the News card on kris/index.html from Substack.

    python3 bin/update-pray.py

Rewrites only the block between <!-- pray:start --> and <!-- pray:end -->:
the issue count, one bar per issue and the latest three issues. The page
itself never calls Substack. Changes nothing and exits non-zero if a request
fails, comes back empty, or the count has fallen.
"""
import datetime
import email.utils
import html
import pathlib
import re
import sys
import urllib.request
import xml.etree.ElementTree as ET

PAGE = pathlib.Path(__file__).resolve().parent.parent / "kris/index.html"
SITE = "https://praythenews.substack.com"
POST = SITE + "/p/"
# Only issues under this byline are featured; guest writers never are.
AUTHOR = "Anglican Missions"
CREATOR = "{http://purl.org/dc/elements/1.1/}creator"
BLOCK = re.compile(r"(<!-- pray:start -->\n).*?([ \t]*<!-- pray:end -->)", re.S)


def stop(message):
    sys.exit("update-pray: " + message + " Nothing changed.")


def fetch(url):
    request = urllib.request.Request(url, headers={"User-Agent": "site-build/1.0"})
    try:
        with urllib.request.urlopen(request, timeout=20) as response:
            return ET.fromstring(response.read())
    except (OSError, ValueError, ET.ParseError) as error:
        stop(f"could not read {url} ({error}).")


def issue_count():
    urls = {(el.text or "").strip() for el in fetch(SITE + "/sitemap.xml").iter() if el.tag.endswith("loc")}
    return len({u for u in urls if u.startswith(POST)})


def latest_three():
    found = []
    for item in fetch(SITE + "/feed").iter("item"):
        if (item.findtext(CREATOR) or "").strip() != AUTHOR:
            continue
        link = (item.findtext("link") or "").strip()
        title = " ".join(html.unescape(item.findtext("title") or "").split())
        try:
            date = email.utils.parsedate_to_datetime(item.findtext("pubDate") or "").date()
        except (TypeError, ValueError):
            continue
        if link.startswith(POST) and title:
            found.append((date, title, link))
    found.sort(key=lambda entry: entry[0], reverse=True)
    return found[:3]


def render(count, issues):
    bars = "".join(f'<i style="--i:{n}"></i>' for n in range(count))
    rows = "".join(
        f'\n          <li><a href="{html.escape(link)}" target="_blank" rel="noopener">'
        f'<time datetime="{date.isoformat()}">{date.day} {date:%B %Y}</time> '
        f"<span>{html.escape(title)}</span></a></li>"
        for date, title, link in issues
    )
    return (
        f'        <p class="kp-count"><b>{count}</b> <span>issues on Substack</span></p>\n'
        f'        <div class="kp-bars" data-arrive aria-hidden="true" style="--n:{count}">{bars}</div>\n'
        f'        <ol class="kp-issues">{rows}\n        </ol>\n'
    )


def main():
    page = PAGE.read_text(encoding="utf-8")
    match = BLOCK.search(page)
    if not match:
        stop("the pray:start and pray:end markers are not in kris/index.html.")
    count, issues = issue_count(), latest_three()
    if count == 0:
        stop("the sitemap lists no issues.")
    if len(issues) < 3:
        stop(f"the feed has fewer than three issues by {AUTHOR}.")
    before = re.search(r'class="kp-count"><b>(\d+)</b>', match.group(0))
    if before and count < int(before.group(1)):
        stop(f"the count fell from {before.group(1)} to {count}.")
    new = page[:match.start()] + match.group(1) + render(count, issues) + match.group(2) + page[match.end():]
    if new == page:
        print(f"update-pray: already current ({count} issues).")
        return
    PAGE.write_text(new, encoding="utf-8")
    print(f"update-pray: {count} issues, latest {issues[0][0].isoformat()}.")


if __name__ == "__main__":
    main()
