import json
from pathlib import Path
from content.part1 import add
from design import svg, FACE, DRAGON, SLIME, OWL, MIMIC

ROOT = Path(__file__).resolve().parents[1]
SPELLS = json.loads((ROOT / "assets/data/spells.json").read_text())
MONSTERS = json.loads((ROOT / "assets/data/monsters.json").read_text())

ATTRIBUTION = ('This work includes material taken from the System Reference Document 5.1 (“SRD 5.1”) '
 'by Wizards of the Coast LLC, available at '
 '<a href="https://dnd.wizards.com/resources/systems-reference-document">dnd.wizards.com/resources/systems-reference-document</a>. '
 'The SRD 5.1 is licensed under the Creative Commons Attribution 4.0 International License, available at '
 '<a href="https://creativecommons.org/licenses/by/4.0/legalcode">creativecommons.org/licenses/by/4.0/legalcode</a>.')

def creature(body, color):
    return svg(f'<g fill="{color}">{body}</g>' + FACE + '<path d="M44 64q6 7 12 0" fill="none"/>', "index-icon")

ROUND = '<ellipse cx="50" cy="55" rx="34" ry="33"/>'
HANDS = '<ellipse cx="15" cy="66" rx="9" ry="7"/><ellipse cx="85" cy="66" rx="9" ry="7"/>'
ICONS = {
 "spell": creature('<path d="M50 8l11 25 27 4-20 19 5 28-23-13-23 13 5-28-20-19 27-4z"/>', "#e2d4ff"),
 "aberration": creature('<path d="M24 76V38q0-25 26-25t26 25v43q-10 12-13-3-12 13-14-1-10 13-13 0-12 13-12-3z"/><path d="M31 25 20 11m47 14 13-14" fill="none"/>', "#d9b8ef"),
 "beast": creature('<circle cx="24" cy="29" r="14"/><circle cx="76" cy="29" r="14"/>'+ROUND, "#f5c9a9"),
 "celestial": creature('<ellipse cx="50" cy="12" rx="22" ry="6" fill="#ffe99c"/><path d="M23 50Q2 23 7 64l19 12m51-26Q98 23 93 64l-19 12" fill="#fff"/>'+ROUND, "#fff0b3"),
 "construct": creature('<path d="M50 22V10" fill="none"/><circle cx="50" cy="10" r="5"/><rect x="16" y="22" width="68" height="65" rx="13"/>'+HANDS, "#c8e5f5"),
 "dragon": DRAGON.replace('class="mascot"', 'class="index-icon"'),
 "elemental": creature('<path d="M50 9c8 22 33 27 33 52a33 33 0 0 1-66 0c0-18 12-24 17-37 6 12 10 14 16-15z"/>', "#ffd4ae"),
 "fey": creature('<path d="M30 48C-2 5-4 60 25 58 0 75 17 94 34 70m36-22C102 5 104 60 75 58c25 17 8 36-9 12z" fill="#c9efff"/>'+ROUND, "#f9cde5"),
 "fiend": creature('<path d="M24 40 13 12l27 17m36 11 11-28-27 17"/>'+ROUND, "#f5b7c4"),
 "giant": creature('<path d="M17 75V37q0-24 33-24t33 24v38l-10 15H27z"/><path d="M36 13l5 12 9-14 10 14 6-12" fill="#ffe99c"/>', "#d8e8b5"),
 "humanoid": creature('<path d="M29 44 9 32l12 29m50-17 20-12-12 29"/>'+ROUND+'<path d="M26 39q3-23 26-21 22 0 23 21-18-2-27-12-8 11-22 12z" fill="#b99cdd"/>', "#ffe3bf"),
 "monstrosity": OWL.replace('class="mascot"', 'class="index-icon"'),
 "ooze": SLIME.replace('class="mascot"', 'class="index-icon"'),
 "plant": creature('<path d="M50 29C22 28 22 8 25 8c20 0 25 21 25 21S58 6 78 10c3 17-28 19-28 19z" fill="#a9e8b5"/>'+ROUND, "#c8edb6"),
 "undead": creature('<path d="M17 87V45a33 33 0 0 1 66 0v42l-11-8-11 9-11-9-11 9-11-9z"/>', "#e1e8f5"),
 "mimic": MIMIC.replace('class="mascot"', 'class="index-icon"'),
}

def templates():
    return ''.join(f'<template id="icon-{k}">{v}</template>' for k,v in ICONS.items())

def select(key, label, first="All"):
    return f'<label>{label}<select id="filter-{key}" data-filter="{key}"><option value="">{first}</option></select></label>'

def index_body(kind):
    spells = kind == "spells"
    if spells:
        filters = (select("level","Spell level") + select("school","School") + select("class","Class") +
                   select("timing","Casting time") +
                   '<label>Concentration<select id="filter-concentration" data-filter="concentration"><option value="">All</option><option value="yes">Needs concentration</option><option value="no">No concentration</option></select></label>'
                   '<label>Ritual<select id="filter-ritual" data-filter="ritual"><option value="">All</option><option value="yes">Can be a ritual</option><option value="no">Not a ritual</option></select></label>')
        intro = '<p>New to magic? Start with <a href="spells.html">Spells basics</a>. Looking for a creature? Open the <a href="monster-index.html">Monster Index</a>.</p>'
    else:
        filters = select("cr","Challenge Rating (CR)")+select("type","Creature type")+select("size","Size")+select("environment","Environment")
        intro = '<p>Want to invent your own friend or foe? Read <a href="make-your-own-monster.html">Make your own monster</a>. Need magic? Open the <a href="spell-index.html">Spell Index</a>.</p>'
    count=len(SPELLS if spells else MONSTERS)
    noun="spells" if spells else "monsters"
    note = '' if spells else '<p class="small">Environment tags are extra filtering labels from the Open5e SRD 5.1 dataset, available under CC BY 4.0. Some creatures are listed as separate forms.</p>'
    return f"""{intro}
<section id="reference-index" data-kind="{kind}" aria-label="Browse {noun}">
<form class="index-controls" id="index-controls" role="search">
<label class="index-search">Search {noun}<input id="index-search" type="search" placeholder="{'Try Fireball, heal, or light' if spells else 'Try goblin, dragon, or Poison Breath'}" autocomplete="off"></label>
<details class="index-filter-box" id="filter-box" open><summary>Filters</summary><div class="index-filters">{filters}</div></details>
<div class="index-toolbar"><p id="index-count" role="status" aria-live="polite">Loading {count} {noun}…</p><button class="btn secondary" type="reset">Clear search and filters</button></div>
</form>
{note}
<noscript><p>Turn on JavaScript to browse and search this index.</p></noscript>
<div class="index-grid" id="index-grid"></div>
<div class="index-empty" id="index-empty" hidden>{OWL}<div><h2>No matches yet</h2><p>Try a different word or clear some filters.</p></div></div>
<div class="index-more"><button class="btn" id="index-more" type="button" hidden>Show more {noun}</button></div>
</section>
{templates()}
<section class="srd-credit" id="srd-license"><h2>Source and license</h2><p>{ATTRIBUTION}</p>
<p class="small">Rules descriptions come from SRD 5.1 through the open 5e-bits/5e-database project. The “In plain words” summaries and creature drawings were created for this site.</p></section>
"""

add("spell-index", "Spell Index", "✨", f"Search all {len(SPELLS)} SRD spells.",
    f"Here are all {len(SPELLS)} spells in SRD 5.1. Search for a name or choose filters, then open a card to read the whole spell.",
    index_body("spells"), "Reference")
add("monster-index", "Monster Index", "🐾", f"Search {len(MONSTERS)} SRD monsters and creatures.",
    f"Meet {len(MONSTERS)} SRD 5.1 creatures and creature forms. A higher Challenge Rating, or CR, usually means a harder fight.",
    index_body("monsters"), "Reference")
