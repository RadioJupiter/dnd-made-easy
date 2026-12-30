"""Original decorative mascots added to every page at build time."""
import re

INK = "#49356f"

def svg(inner, cls="mascot"):
    return f'<svg class="{cls}" viewBox="0 0 100 100" aria-hidden="true" focusable="false"><g stroke="{INK}" stroke-width="3" stroke-linejoin="round" stroke-linecap="round">{inner}</g></svg>'

FACE = '<circle cx="38" cy="55" r="3.6" fill="#302447" stroke="none"/><circle cx="62" cy="55" r="3.6" fill="#302447" stroke="none"/><circle cx="39" cy="54" r="1.2" fill="#fff" stroke="none"/><circle cx="63" cy="54" r="1.2" fill="#fff" stroke="none"/><ellipse cx="29" cy="64" rx="6" ry="3.5" fill="#f5a9bd" stroke="none"/><ellipse cx="71" cy="64" rx="6" ry="3.5" fill="#f5a9bd" stroke="none"/>'

DRAGON = svg(
 '<path d="M25 56 8 35l7 35 14 8m46-22 17-21-7 35-14 8" fill="#a8e6d5"/>'
 '<path d="m30 32-4-17 16 10m28 7 4-17-16 10" fill="#ffe99c"/>'
 '<path d="M71 78q22 7 20-12-9 8-20 1" fill="#c7b0f0"/>'
 '<ellipse cx="50" cy="57" rx="32" ry="31" fill="#cdb8f3"/>'
 '<ellipse cx="50" cy="73" rx="15" ry="10" fill="#fff3c4" stroke="none"/>'
 + FACE +
 '<path d="M44 64q6 7 12 0" fill="none"/>'
 '<ellipse cx="36" cy="88" rx="10" ry="5" fill="#cdb8f3"/><ellipse cx="64" cy="88" rx="10" ry="5" fill="#cdb8f3"/>')

SLIME = svg(
 '<path d="M13 77c-2-16 13-20 18-35C35 29 43 17 53 13c-3 15 13 20 20 32 7 12 16 18 14 32-2 15-72 15-74 0z" fill="#a9e8d7"/>'
 '<path d="M29 49q3-10 10-15" fill="none" stroke="#fff" stroke-width="5"/>'
 + FACE + '<path d="M44 65q6 6 12 0" fill="none"/>'
 '<path d="M76 20v10m-5-5h10" fill="none" stroke="#d477a0"/>')

OWL = svg(
 '<path d="M22 39 17 16l22 13q11-5 22 0l22-13-5 23q14 24 7 39-6 17-35 17T15 78q-7-15 7-39z" fill="#f5c9a9"/>'
 '<circle cx="37" cy="51" r="16" fill="#fff8e8"/><circle cx="63" cy="51" r="16" fill="#fff8e8"/>'
 + FACE.replace('cy="55"','cy="52"').replace('cy="54"','cy="51"').replace('cy="64"','cy="67"') +
 '<path d="m44 61 6-3 6 3-6 8z" fill="#ffdc7a"/>'
 '<path d="M17 62q-8 15 5 20m61-20q8 15-5 20" fill="#eab591"/>'
 '<path d="M36 91v-5m-5 5h9m19 0v-5m-4 5h9" fill="none"/>')

MIMIC = svg(
 '<path d="M17 47c0-29 66-29 66 0v34q0 9-10 9H27q-10 0-10-9z" fill="#f6c5d8"/>'
 '<path d="M17 47q33-13 66 0v21q-33 17-66 0z" fill="#65476f"/>'
 '<path d="m23 46 6 12 7-13 7 13 7-13 7 13 7-13 7 13 6-12" fill="#fffdf5"/>'
 '<path d="M17 45c0-29 66-29 66 0" fill="#f8d3e1"/>'
 '<circle cx="39" cy="34" r="4" fill="#302447" stroke="none"/><circle cx="61" cy="34" r="4" fill="#302447" stroke="none"/>'
 '<path d="M43 76q7 8 15 0" fill="#ed91ad"/>'
 '<path d="M28 20v17m44-17v17M27 74v14m46-14v14" fill="none" stroke="#b988c9" stroke-width="5"/>'
 '<path d="M12 90h13m50 0h13" fill="none"/>')

MASCOTS = [DRAGON, SLIME, OWL, MIMIC]

def decorate(doc, index=0, available=None):
    first = MASCOTS[index % 4]
    second = MASCOTS[(index + 1) % 4]
    third = MASCOTS[(index + 2) % 4]

    doc = doc.replace('<aside class="summary"><h2>',
        f'<aside class="summary">{first}<div class="guide-copy"><h2>', 1)
    doc = re.sub(r'(<aside class="summary">.*?</p>)(</aside>)', r'\1</div>\2', doc, count=1, flags=re.S)
    doc = doc.replace('<div class="tip">', f'<div class="tip">{second}<div class="guide-copy">')
    # Tip contents are simple blocks without nested divs.
    doc = re.sub(r'(<div class="tip"><svg.*?</svg><div class="guide-copy">.*?)(</div>)',
                 r'\1</div>\2', doc, flags=re.S)
    doc = doc.replace('<section class="selfcheck noprint"><h2>Check yourself</h2>',
        f'<section class="selfcheck noprint"><div class="quiz-head">{third}<h2>Check yourself</h2></div>')

    # Give older lessons a friendly quiz guide too.
    found = False
    def old_quiz(m):
        nonlocal found
        if found:
            return m.group(0)
        found = True
        return f'<div class="old-quiz-guide noprint">{third}<span>A little question for you!</span></div>' + m.group(0)
    if 'class="selfcheck' not in doc:
        doc = re.sub(r'<details>\s*<summary>Quick question:', lambda m: old_quiz(m), doc, count=1)

    parade = f'<div class="parade" aria-hidden="true">{SLIME}<span>✦</span>{OWL}<span>✧</span>{MIMIC}<span>✦</span>{DRAGON}</div>'
    if '<body data-page="index">' in doc:
        doc = doc.replace('<nav class="journey"', parade + '<nav class="journey"', 1)
    doc = doc.replace('<footer>', '<footer><div class="foot-friends noprint" aria-hidden="true">' +
                      DRAGON + SLIME + OWL + MIMIC + '</div>', 1)
    return doc

