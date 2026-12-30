#!/usr/bin/env python3
"""Build the static D&D Made Easy site from content/*.py into the repo root."""
import os, sys, html
ROOT = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, ROOT)

from content.part1 import PAGES
import content.part2, content.part3, content.part4

ORDER = [
 "what-is-dnd", "what-you-need", "dice", "making-a-character",
 "ability-scores", "sample-character", "your-turn-and-checks", "combat",
 "healing-and-rest", "spells", "being-the-dm", "more-heroes",
 "first-adventure", "first-adventure-ending", "character-sheet", "glossary"
]
by_slug = {p["slug"]: p for p in PAGES}
assert sorted(ORDER) == sorted(by_slug), "Page order does not match content"
PAGES = [by_slug[s] for s in ORDER]

def layout(title, body, current=""):
    links = []
    for p in PAGES:
        active = ' aria-current="page"' if p["slug"] == current else ""
        links.append(f'<li><a href="{p["slug"]}.html"{active}>{p["title"]}</a></li>')
    full_title = "D&amp;D Made Easy" if current == "index" else f'{title} | D&amp;D Made Easy'
    return f"""<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="description" content="A friendly guide to Dungeons &amp; Dragons basics for kids ages 8 and up and their families.">
<title>{full_title}</title>
<link rel="icon" href="assets/favicon.svg" type="image/svg+xml">
<link rel="stylesheet" href="assets/style.css">
<script defer src="assets/app.js"></script>
</head>
<body data-page="{current}">
<a class="skip" href="#main">Skip to content</a>
<header class="top">
<div class="top-inner">
<a class="brand" href="index.html"><span aria-hidden="true">🎲</span> D&amp;D Made Easy</a>
<nav class="quick" aria-label="Quick links"><a href="dice.html#roller">Roll dice</a><a href="glossary.html">Glossary</a></nav>
<details class="menu"><summary>All lessons</summary><nav aria-label="All lessons"><ul>{''.join(links)}</ul></nav></details>
</div>
</header>
<main id="main">
{body}
</main>
<footer><p>An independent learning guide with original explanations and adventures. Dungeons &amp; Dragons is a trademark of Wizards of the Coast. This site is not affiliated with or endorsed by Wizards of the Coast.</p><p>Based on the basic concepts of fifth edition (2014), as shared in the System Reference Document 5.1. Some rules are simplified for a first game.</p></footer>
</body>
</html>
"""

def summary(text):
    return f'<aside class="summary"><h2>You only need to know this</h2><p>{text}</p></aside>'

def write(name, text):
    with open(os.path.join(ROOT, name), "w", encoding="utf-8") as f:
        f.write(text)

def card(p, i):
    return f'<li><a class="lesson-card" href="{p["slug"]}.html"><span class="icon" aria-hidden="true">{p["icon"]}</span><span><span class="number">Lesson {i}</span><strong>{p["title"]}</strong><span class="blurb">{p["blurb"]}</span></span></a></li>'

DRAGON = """<svg class="dragon" viewBox="0 0 240 210" role="img" aria-label="A smiling purple baby dragon">
<g stroke="#49356f" stroke-width="4" stroke-linejoin="round">
<path d="M72 128c-38-8-53-40-43-67 28 4 45 18 55 40z" fill="#8ad8c5"/>
<path d="M157 120c39-12 60-39 49-67-30 6-48 23-57 45z" fill="#8ad8c5"/>
<path d="M144 169c48 22 72-3 66-27-17 17-35 12-51-3" fill="#a88be0"/>
<ellipse cx="119" cy="137" rx="51" ry="53" fill="#a88be0"/>
<ellipse cx="119" cy="149" rx="27" ry="32" fill="#fff1bc" stroke="none"/>
<path d="M83 67l-7-35 29 22m42 0 27-23-5 37" fill="#ffd36e"/>
<ellipse cx="119" cy="88" rx="55" ry="46" fill="#bba3eb"/>
<ellipse cx="94" cy="187" rx="20" ry="10" fill="#a88be0"/>
<ellipse cx="144" cy="187" rx="20" ry="10" fill="#a88be0"/>
</g>
<circle cx="99" cy="84" r="6" fill="#302447"/><circle cx="140" cy="84" r="6" fill="#302447"/>
<circle cx="101" cy="82" r="2" fill="#fff"/><circle cx="142" cy="82" r="2" fill="#fff"/>
<ellipse cx="84" cy="99" rx="9" ry="5" fill="#f5a6b8"/><ellipse cx="154" cy="99" rx="9" ry="5" fill="#f5a6b8"/>
<path d="M106 101q13 15 27 0" fill="none" stroke="#302447" stroke-width="4" stroke-linecap="round"/>
<path d="m24 133 4 10 11 2-9 7 2 11-9-6-9 6 2-11-9-7 11-2z" fill="#e9ad32"/>
<path d="m215 139 3 7 8 1-6 5 2 8-7-4-7 4 1-8-6-5 8-1z" fill="#e9ad32"/>
</svg>"""

def main():
    for i, p in enumerate(PAGES):
        prev = PAGES[i-1] if i else None
        nxt = PAGES[i+1] if i+1 < len(PAGES) else None
        prev_link = f'<a class="prev" href="{prev["slug"]}.html"><span>← Previous</span>{prev["title"]}</a>' if prev else '<a class="prev" href="index.html"><span>← Back</span>Home</a>'
        next_link = f'<a class="next" href="{nxt["slug"]}.html"><span>Next →</span>{nxt["title"]}</a>' if nxt else '<a class="next" href="index.html"><span>Finished →</span>Back home</a>'
        body = f"""<p class="crumbs"><a href="index.html">Home</a> / Lesson {i+1} of {len(PAGES)}</p>
<h1><span aria-hidden="true">{p["icon"]}</span> {p["title"]}</h1>
{summary(p["summary"])}
<article>
{p["body"]}
</article>
<nav class="pager noprint" aria-label="Previous and next lessons">{prev_link}{next_link}</nav>"""
        write(p["slug"] + ".html", layout(p["title"], body, p["slug"]))

    sections = [
        ("Start here", 0, 3),
        ("Create your hero", 3, 6),
        ("Learn to play", 6, 10),
        ("Run an adventure", 10, 14),
        ("Handy pages", 14, 16),
    ]
    home_cards = ""
    for name, start, end in sections:
        home_cards += f'<h2>{name}</h2><ol class="lessons">' + "".join(card(PAGES[i], i+1) for i in range(start, end)) + "</ol>"
    home = f"""<section class="hero">
<div><p class="eyebrow">For curious kids and their families</p>
<h1>Your first D&amp;D adventure starts here!</h1>
<p class="lede">Learn Dungeons &amp; Dragons one little step at a time. No experience needed.</p>
<a class="btn" href="what-is-dnd.html">Start learning →</a>
<p class="hero-note"><a href="first-adventure.html">Want to play now? Try the first adventure.</a></p></div>
{DRAGON}
</section>
{summary("D&amp;D is a game where friends or family make up a story together. Read one short lesson at a time, and take a break whenever you like. Every lesson is open.")}
{home_cards}
<p class="small edition">This guide uses the original 2014 fifth edition rules. The revised 2024 rules are similar, but some details differ.</p>"""
    write("index.html", layout("Home", home, "index"))
    print(f"Built {len(PAGES)+1} pages.")

if __name__ == "__main__":
    main()
