#!/usr/bin/env python3
"""Check local links, anchors, structure, and external dependencies."""
from pathlib import Path
from html.parser import HTMLParser
from urllib.parse import urlsplit, unquote
import sys

ROOT = Path(__file__).resolve().parents[1]

class Page(HTMLParser):
    def __init__(self):
        super().__init__()
        self.refs, self.ids, self.h1 = [], [], 0
        self.license_links = []
        self.summary = False
    def handle_starttag(self, tag, attrs):
        a = dict(attrs)
        if "id" in a: self.ids.append(a["id"])
        if tag == "h1": self.h1 += 1
        if tag == "aside" and a.get("class") == "summary": self.summary = True
        if tag == "a" and a.get("href", "").startswith("https://"):
                self.license_links.append(a["href"])
        for key in ("href", "src"):
            if key in a: self.refs.append(a[key])

pages = {}
for p in sorted(ROOT.glob("*.html")):
    parser = Page()
    parser.feed(p.read_text(encoding="utf-8"))
    pages[p.name] = parser

bad = []
for name, p in pages.items():
    if p.h1 != 1: bad.append(f"{name}: expected one h1")
    if not p.summary: bad.append(f"{name}: missing summary")
    if len(p.ids) != len(set(p.ids)): bad.append(f"{name}: duplicate ids")
    for ref in p.refs:
        u = urlsplit(ref)
        allowed = {
            "https://dnd.wizards.com/resources/systems-reference-document",
            "https://creativecommons.org/licenses/by/4.0/legalcode",
        }
        if ref in allowed and ref in parser.license_links:
            continue
        if u.scheme or u.netloc:
            bad.append(f"{name}: external reference {ref}")
            continue
        if u.path.startswith("/"):
            bad.append(f"{name}: absolute path {ref}")
        target = unquote(u.path) or name
        if not (ROOT / target).exists():
            bad.append(f"{name}: broken link {ref}")
        elif u.fragment and target in pages and u.fragment not in pages[target].ids:
            bad.append(f"{name}: broken anchor {ref}")
if not pages:
    bad.append("No pages found")
if bad:
    print("\n".join(bad))
    sys.exit(1)
print(f"ALL CHECKS PASSED ({len(pages)} pages)")
