#!/usr/bin/env python3
"""Build the static D&D Made Easy site from content/*.py into the repo root."""
import os, sys, html
ROOT = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, ROOT)

from content.part1 import PAGES
import content.part2, content.part3, content.part4
import content.monsters, content.dm, content.rules1, content.rules2, content.rules3
import importlib.util
for optional in ("intermediate", "expert", "final"):
    if importlib.util.find_spec("content." + optional):
        __import__("content." + optional)
import content.supplement
from design import decorate
import content.indexes
import content.arena
import content.dice_den
from content.indexes import ATTRIBUTION, ICONS, SPELLS, MONSTERS

from content.dm import RULES, RUN
SECTIONS = [
 ("Beginner", [
   ("Start here", ["what-is-dnd", "what-you-need", "dice"]),
   ("Create your hero", ["making-a-character", "ability-scores", "sample-character"]),
   ("Learn to play", ["your-turn-and-checks", "combat", "healing-and-rest", "spells"]),
   ("Run your first adventure", ["more-heroes", "first-adventure", "first-adventure-ending"]),
   ("Make your own monster", ["make-your-own-monster", "monster-tricks", "monster-card"]),
 ]),
 ("Intermediate", [
   ("Becoming a Dungeon Master: Rules a DM must know", ["being-the-dm"] + [r[0] for r in RULES] + ["dm-cheat-sheet"]),
   ("Becoming a Dungeon Master: Running the game", [r[0] for r in RUN]),
 ]),
 ("Expert", []),
]
if importlib.util.find_spec("content.intermediate"):
 from content.intermediate import SECTIONS as MID
 SECTIONS[1][1].extend(MID)
if importlib.util.find_spec("content.expert"):
 from content.expert import SECTIONS as ADV
 SECTIONS[2][1].extend(ADV)
SECTIONS.append(("Practice and reference", [
 ("Interactive practice", ["practice-arena", "dice-den"]),
 ("Spell and monster indexes", ["spell-index", "monster-index"]),
 ("Handy pages", (["final-quiz"] if "final-quiz" in {p["slug"] for p in PAGES} else []) + ["character-sheet", "glossary"])
]))
ORDER = [slug for _, groups in SECTIONS for _, slugs in groups for slug in slugs]
LEVEL = {slug: level for level, groups in SECTIONS for _, slugs in groups for slug in slugs}
by_slug = {p["slug"]: p for p in PAGES}
assert sorted(ORDER) == sorted(by_slug), "Page order does not match content"
PAGES = [by_slug[s] for s in ORDER]

def arena_assets(current):
    if current != "practice-arena":
        return ""
    return ('<link rel="stylesheet" href="assets/indexes.css"><link rel="stylesheet" href="assets/arena.css">'
            '<script defer src="assets/data-loader.js"></script><script defer src="assets/arena-engine.js"></script>'
            '<script defer src="assets/arena.js"></script>')

def layout(title, body, current=""):
    links = []
    for level, groups in SECTIONS:
        if not groups:
            continue
        links.append(f'<li class="menu-level">{level}</li>')
        for name, slugs in groups:
            for slug in slugs:
                pg = by_slug[slug]
                active = ' aria-current="page"' if pg["slug"] == current else ""
                links.append(f'<li><a href="{slug}.html"{active}>{pg["title"]}</a></li>')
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
<link rel="stylesheet" href="assets/cute.css">
{('<link rel="stylesheet" href="assets/indexes.css"><script defer src="assets/data-loader.js"></script><script defer src="assets/indexes.js"></script>') if current in ("spell-index", "monster-index") else ''}
{arena_assets(current)}
{('<link rel="stylesheet" href="assets/dice-den.css"><script defer src="assets/dice-meaning.js"></script><script defer src="assets/dice-den.js"></script>') if current in ("dice-den", "dice") else ''}
<script defer src="assets/app.js"></script>
<script defer src="assets/extra.js"></script>
</head>
<body data-page="{current}">
<a class="skip" href="#main">Skip to content</a>
<header class="top">
<div class="top-inner">
<a class="brand" href="index.html"><span aria-hidden="true">🎲</span> D&amp;D Made Easy</a>
<nav class="quick" aria-label="Quick links"><a href="index.html#beginner">Beginner</a><a href="index.html#intermediate">Intermediate</a>{'<a href="index.html#expert">Expert</a>' if SECTIONS[2][1] else ''}<a href="practice-arena.html">Practice Arena</a><a href="spell-index.html">Spells</a><a href="monster-index.html">Monsters</a><a href="dice-den.html">Dice Den</a><a href="dice.html#roller">Roll dice</a><a href="glossary.html">Glossary</a></nav>
<details class="menu"><summary>All lessons</summary><nav aria-label="All lessons"><ul>{''.join(links)}</ul></nav></details>
</div>
</header>
<main id="main">
{body}
</main>
<footer><p>An independent learning guide with original explanations and adventures. Dungeons &amp; Dragons is a trademark of Wizards of the Coast. This site is not affiliated with or endorsed by Wizards of the Coast.</p><p>Based on the basic concepts of fifth edition (2014), as shared in the System Reference Document 5.1. Some rules are simplified for a first game.</p><p class="small">{ATTRIBUTION}</p></footer>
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

def link_references():
    links = {
        "spells": ["spell-index"],
        "expert-spells": ["spell-index"],
        "dm-rules-spells": ["spell-index"],
        "make-your-own-monster": ["monster-index"],
        "expert-encounters": ["monster-index"],
    }
    for slug, targets in links.items():
        extra = '<div class="tip"><p><b>Look it up:</b> '
        extra += " ".join(f'<a href="{t}.html">Open the {by_slug[t]["title"]}</a>.' for t in targets)
        extra += '</p></div>'
        pg = by_slug[slug]
        marker = '<section class="selfcheck'
        if marker in pg["body"]:
            pg["body"] = pg["body"].replace(marker, extra + marker, 1)
        else:
            pg["body"] = extra + pg["body"]

def link_arena():
    targets = ["being-the-dm"] + [r[0] for r in RULES] + [r[0] for r in RUN] + ["monster-card", "expert-encounters"]
    extra = ('<div class="tip"><p><b>Try it yourself:</b> '
             '<a href="practice-arena.html">Open the Practice Arena</a> to test heroes and encounters, '
             'and tap each roll to see the math.</p></div>')
    for slug in targets:
        pg = by_slug[slug]
        marker = '<section class="selfcheck'
        if marker in pg["body"]:
            pg["body"] = pg["body"].replace(marker, extra + marker, 1)
        else:
            pg["body"] += extra
    for slug in ["monster-index", "spell-index"]:
        by_slug[slug]["body"] = '<p><a href="practice-arena.html">✨ Use these in the Practice Arena →</a></p>' + by_slug[slug]["body"]

def offline_data():
    # GitHub Pages uses JSON. These copies keep the indexes usable when opening files directly offline.
    from pathlib import Path
    folder = Path(ROOT) / "assets/data"
    dest = folder / "offline"
    dest.mkdir(exist_ok=True)
    for f in folder.glob("*.json"):
        text = 'window.SRDOffline=window.SRDOffline||{};window.SRDOffline["' + f.stem + '"]=' + f.read_text(encoding="utf-8") + ';\n'
        (dest / (f.stem + ".js")).write_text(text, encoding="utf-8")

def main():
    link_references()
    link_arena()
    offline_data()
    for i, p in enumerate(PAGES):
        prev = PAGES[i-1] if i else None
        nxt = PAGES[i+1] if i+1 < len(PAGES) else None
        prev_link = f'<a class="prev" href="{prev["slug"]}.html"><span>← Previous</span>{prev["title"]}</a>' if prev else '<a class="prev" href="index.html"><span>← Back</span>Home</a>'
        next_link = f'<a class="next" href="{nxt["slug"]}.html"><span>Next →</span>{nxt["title"]}</a>' if nxt else '<a class="next" href="index.html"><span>Finished →</span>Back home</a>'
        body = f"""<p class="crumbs"><a href="index.html">Home</a> / <a href="index.html#{LEVEL[p["slug"]].split()[0].lower()}">{LEVEL[p["slug"]]}</a> / Lesson {i+1} of {len(PAGES)}</p>
<h1><span aria-hidden="true">{p["icon"]}</span> {p["title"]}</h1>
{summary(p["summary"])}
<article>
{p["body"]}
</article>
<nav class="pager noprint" aria-label="Previous and next lessons">{prev_link}{next_link}</nav>"""
        write(p["slug"] + ".html", decorate(layout(p["title"], body, p["slug"]), i))

    descriptions = {
        "Beginner": "Start with the basics, play a story, and invent a monster.",
        "Intermediate": "Learn to run a whole game, rule by rule, and deepen your knowledge.",
        "Expert": "Explore the wider game and handle unusual situations with confidence.",
        "Practice and reference": "Test what you know and find things quickly.",
    }
    home_cards = ""
    for level, groups in SECTIONS:
        if not groups:
            continue
        anchor = level.split()[0].lower()
        home_cards += f'<section class="level level-{anchor}" id="{anchor}"><div class="level-head"><h2>{level}</h2><p>{descriptions[level]}</p></div>'
        for name, slugs in groups:
            home_cards += f'<h3>{name}</h3><ol class="lessons">' + "".join(card(by_slug[slug], ORDER.index(slug)+1) for slug in slugs) + "</ol>"
        home_cards += "</section>"
    expert_link = '<a href="#expert"><b>3. Expert</b><span>Explore the whole game</span></a>' if SECTIONS[2][1] else ''
    home = f"""<section class="hero">
<div><p class="eyebrow">For curious kids and their families</p>
<h1>Your first D&amp;D adventure starts here!</h1>
<p class="lede">Learn Dungeons &amp; Dragons one little step at a time. No experience needed.</p>
<a class="btn" href="what-is-dnd.html">Start learning →</a>
<p class="hero-note"><a href="first-adventure.html">Want to play now? Try the first adventure.</a></p></div>
{DRAGON}
</section>
<a class="arena-home" href="dice-den.html"><span><strong>🐾 Visit the Dice Den</strong><p>Pick a cute dice set, roll a pool, and see dice math in pictures.</p></span><span class="arena-home-button">Enter the Den →</span></a>
<a class="arena-home" href="practice-arena.html"><span><strong>✨ Try the Practice Arena</strong><p>Build a hero, choose some creatures, and watch a tiny battle unfold.</p></span><span class="arena-home-button">Enter the Arena →</span></a>
<nav class="reference-home" aria-label="Browse reference indexes">
<a href="spell-index.html"><span class="creature-icon">{ICONS["spell"]}</span><span><strong>Spell Index →</strong><small>Explore {len(SPELLS)} magical spells</small></span></a>
<a href="monster-index.html"><span class="creature-icon">{ICONS["beast"]}</span><span><strong>Monster Index →</strong><small>Meet {len(MONSTERS)} creatures and monsters</small></span></a>
</nav>
<nav class="journey" aria-label="Learning levels">
<a href="#beginner"><b>1. Beginner</b><span>Learn the basics</span></a>
<a href="#intermediate"><b>2. Intermediate</b><span>Run games and grow</span></a>
{expert_link}
</nav>
{summary("D&amp;D is a game where friends or family make up a story together. Read one short lesson at a time, and take a break whenever you like. Every lesson is open.")}
{home_cards}
<p class="small edition">This guide uses the original 2014 fifth edition rules. The revised 2024 rules are similar, but some details differ.</p>"""
    write("index.html", decorate(layout("Home", home, "index"), 0))
    print(f"Built {len(PAGES)+1} pages.")

if __name__ == "__main__":
    main()
