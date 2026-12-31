from content.part1 import add, PAGES
from design import DRAGON, SLIME, OWL, MIMIC

def summary(text, mascot):
    return f'<div class="lesson-summary">{mascot}<div><b>You only need to know this</b><p>{text}</p></div></div>'

def quiz(*items):
    out = '<section class="selfcheck noprint"><h2>Check yourself</h2><p>Answer each question first, then open it to see the answer.</p>'
    for i, (q, a) in enumerate(items, 1):
        out += f'<details class="quiz"><summary>{i}. {q}</summary><p>{a}</p></details>'
    return out + '</section>'

body = f"""
<div class="den-hero">{DRAGON}<div><h2>Welcome to the Dice Den</h2><p>Choose a cute dice set, roll a pool like 2d6 + 3, and see why some totals show up more often than others.</p></div></div>

<section class="den-panel" aria-labelledby="sets-title">
<h2 id="sets-title">Choose a dice set</h2>
<p>These sets are original drawings for this site. Your choice is saved in this browser and also used by the roller on the <a href="dice.html#roller">Dice page</a>.</p>
<div class="den-sets" id="den-sets" data-dice-sets></div>
</section>

<section class="den-panel" id="dice-den" aria-labelledby="den-roller-title">
<h2 id="den-roller-title">Roll some dice</h2>
<noscript><p>The Dice Den needs JavaScript turned on.</p></noscript>
<p>Tap a die, then choose how many to roll and what to add.</p>
<div class="den-dice-row" role="group" aria-label="Choose a die">
<button type="button" class="den-die-btn" data-sides="4" aria-pressed="false">d4</button>
<button type="button" class="den-die-btn" data-sides="6" aria-pressed="false">d6</button>
<button type="button" class="den-die-btn" data-sides="8" aria-pressed="false">d8</button>
<button type="button" class="den-die-btn" data-sides="10" aria-pressed="false">d10</button>
<button type="button" class="den-die-btn" data-sides="12" aria-pressed="false">d12</button>
<button type="button" class="den-die-btn" data-sides="20" aria-pressed="true">d20</button>
<button type="button" class="den-die-btn" data-sides="100" aria-pressed="false">d100</button>
</div>
<div class="den-pool">
<label>How many dice?<input id="den-count" type="number" min="1" max="10" step="1" value="1"></label>
<label>Add or subtract<input id="den-mod" type="number" min="-20" max="20" step="1" value="0"></label>
<div><span class="small">Your pool</span><div class="den-notation" id="den-notation">1d20</div></div>
</div>
<div class="den-modes" role="group" aria-label="Advantage or disadvantage">
<button type="button" data-mode="normal" aria-pressed="true">Normal</button>
<button type="button" data-mode="advantage" aria-pressed="false">Advantage</button>
<button type="button" data-mode="disadvantage" aria-pressed="false">Disadvantage</button>
</div>
<p class="small" id="den-mode-help">Advantage keeps the higher d20. Disadvantage keeps the lower one.</p>
<button class="btn" type="button" id="den-roll">Roll!</button>
<div class="den-stage" aria-live="polite">
<div class="den-burst" id="den-burst" aria-hidden="true"></div>
<div class="den-faces" id="den-faces"></div>
<div class="den-total" id="den-total">✦</div>
<p class="den-words" id="den-words">Pick a die, build a pool like 2d6 + 3, then press Roll.</p>
<p class="den-note" id="den-note"></p>
</div>
<div id="den-history-wrap" hidden>
<h3>Roll history</h3>
<ol class="den-history" id="den-history"></ol>
<button class="btn secondary" type="button" id="den-clear">Clear history</button>
</div>
</section>

<section class="den-lesson" id="what-dice">
<h2>What each die is for</h2>
{summary("The number after d is how many sides the die has. You use the d20 to see if something succeeds, and the other dice mostly for damage and other amounts.", OWL)}
<p>Tap a die to see what it is usually for.</p>
<div class="den-uses" id="use-dice"></div>
<p class="den-readout" id="use-text"></p>
{quiz(
("Which die do you roll to see if an attack hits?", "The d20."),
("A dagger often uses which die for damage?", "A d4."),
)}
</section>

<section class="den-lesson" id="histogram">
<h2>Even chances and bell shapes</h2>
{summary("On one die, every number is equally likely. When you add two or more dice, middle totals happen more often, so the chart looks like a hill.", SLIME)}
<p>Roll many times and watch the bars grow. Try one die first, then switch to two or three dice.</p>
<div class="den-controls">
<label>How many dice?<select id="hist-dice"><option value="1">1 die</option><option value="2" selected>2 dice</option><option value="3">3 dice</option></select></label>
<label>Which die?<select id="hist-sides"><option value="4">d4</option><option value="6" selected>d6</option><option value="8">d8</option><option value="10">d10</option><option value="12">d12</option><option value="20">d20</option></select></label>
<button class="btn" type="button" id="hist-10">Roll 10 times</button>
<button class="btn secondary" type="button" id="hist-100">Roll 100 times</button>
<button class="btn secondary" type="button" id="hist-1000">Roll 1,000 times</button>
<button class="btn secondary" type="button" id="hist-reset">Clear chart</button>
</div>
<div class="den-bars" id="hist-bars" role="img" aria-label="Histogram of dice totals"></div>
<p class="den-readout" id="hist-text"></p>
{quiz(
("On one fair d6, is 6 rarer than 1?", "No. Each face has the same chance, 1 in 6."),
("Why is 7 common when you roll 2d6?", "Many pairs add up to 7, such as 1+6, 2+5, 3+4, and the same pairs reversed. Only one pair makes 2, and only one pair makes 12."),
)}
</section>

<section class="den-lesson" id="averages">
<h2>Averages and modifiers</h2>
{summary("The average of a die is the lowest face plus the highest face, divided by 2. A d6 averages 3.5. A modifier moves that average up or down by the same amount.", MIMIC)}
<div class="avg-faces" aria-hidden="true"><span>1</span><span>2</span><span>3</span><span>4</span><span>5</span><span>6</span></div>
<div class="den-controls">
<label>Die<select id="avg-die"><option value="4">d4</option><option value="6" selected>d6</option><option value="8">d8</option><option value="10">d10</option><option value="12">d12</option><option value="20">d20</option></select></label>
<label>Modifier<input id="avg-mod" type="number" min="-10" max="10" value="0"></label>
<button class="btn" type="button" id="avg-roll">Roll 20 times</button>
</div>
<p class="den-readout" id="avg-out"></p>
{quiz(
("Why does a d6 average 3.5, even though you never roll a 3.5?", "The average is the middle of all possible results. 1 and 6, 2 and 5, and 3 and 4 each pair to 7, and 7 ÷ 2 = 3.5."),
("If you add +2 to a d6, what is the new average?", "5.5, because 3.5 + 2 = 5.5."),
)}
</section>

<section class="den-lesson" id="chance">
<h2>Chance to hit a target</h2>
{summary("Slide the target and the modifier. The chart shows which d20 faces succeed, and the big number is the chance.", DRAGON)}
<div class="den-controls">
<label>Target number (DC or AC)<input id="hit-dc" type="range" min="1" max="30" value="15"></label>
<label>Modifier<input id="hit-mod" type="range" min="-5" max="15" value="5"></label>
</div>
<p>Target: <b id="hit-dc-out">15</b> · Modifier: <b id="hit-mod-out">+5</b></p>
<label class="check-line"><input type="checkbox" id="hit-attack" checked> This is an attack roll, so a natural 20 hits and a natural 1 misses</label>
<p class="den-chance" id="hit-chance"></p>
<div class="den-bars" id="hit-bars" role="img" aria-label="Which d20 faces succeed"></div>
<p class="den-readout" id="hit-explain"></p>
{quiz(
("You need 15 or higher, and your modifier is +5. What do you need on the d20?", "10 or higher, because 10 + 5 = 15."),
("On an attack roll, what happens on a natural 1?", "The attack misses, even if the modifier is huge."),
)}
</section>

<section class="den-lesson" id="advantage">
<h2>Advantage and disadvantage</h2>
{summary("Advantage means rolling two d20s and keeping the higher one. Disadvantage means keeping the lower one. They change the chance to succeed.", OWL)}
<div class="den-controls">
<label>Target number<input id="adv-target" type="range" min="1" max="30" value="15"></label>
<label>Modifier<input id="adv-mod" type="range" min="-5" max="15" value="5"></label>
</div>
<p>Target: <b id="adv-target-out">15</b> · Modifier: <b id="adv-mod-out">+5</b></p>
<div class="den-compare">
<div><span>Normal</span><b id="adv-normal"></b></div>
<div><span>Advantage</span><b id="adv-adv"></b></div>
<div><span>Disadvantage</span><b id="adv-dis"></b></div>
</div>
<div class="den-bars" id="adv-bars" role="img" aria-label="Normal, advantage, and disadvantage chances"></div>
<p class="den-readout" id="adv-text"></p>
{quiz(
("With advantage, which d20 do you keep?", "The higher one."),
("If you have both advantage and disadvantage, what happens?", "They cancel out, and you roll one d20."),
)}
</section>

<section class="den-lesson" id="crits">
<h2>Critical hits</h2>
{summary("A natural 20 on an attack roll is a critical hit. It hits, and you roll twice as many damage dice. You add the damage modifier only once.", SLIME)}
<p>Advantage makes a natural 20 more likely. Disadvantage makes it less likely.</p>
<div class="den-compare">
<div><span>Normal</span><b id="crit-n"></b></div>
<div><span>Advantage</span><b id="crit-a"></b></div>
<div><span>Disadvantage</span><b id="crit-d"></b></div>
</div>
<div class="den-bars" id="crit-bars" role="img" aria-label="Chance of a natural 20"></div>
<p class="den-readout" id="crit-out"></p>
<p>Example: a longsword normally deals 1d8 + 3. On a critical hit, roll 2d8 + 3. The +3 is not doubled.</p>
{quiz(
("Does a critical hit double the damage modifier?", "No. You double the damage dice, then add the modifier once."),
("What is the chance of a natural 20 on one d20?", "1 in 20, or 5%."),
)}
</section>

<section class="den-lesson" id="damage">
<h2>Expected damage per attack</h2>
{summary("Expected damage is the chance to hit times the average damage on a hit. Misses count as zero, so the expected damage is usually smaller than the damage on a hit.", MIMIC)}
<div class="den-controls">
<label>Damage dice<select id="dmg-count"><option value="1" selected>1</option><option value="2">2</option><option value="3">3</option></select></label>
<label>Die<select id="dmg-die"><option value="4">d4</option><option value="6">d6</option><option value="8" selected>d8</option><option value="10">d10</option><option value="12">d12</option></select></label>
<label>Damage modifier<input id="dmg-mod" type="number" min="-5" max="10" value="3"></label>
</div>
<div class="den-controls">
<label>Target AC<input id="dmg-ac" type="range" min="1" max="30" value="15"></label>
<label>Attack bonus<input id="dmg-atk" type="range" min="-5" max="15" value="5"></label>
</div>
<p>AC: <b id="dmg-ac-out">15</b> · Attack bonus: <b id="dmg-atk-out">+5</b></p>
<p class="den-readout" id="dmg-out"></p>
{quiz(
("What is the average of 1d8 + 3?", "7.5, because a d8 averages 4.5, and 4.5 + 3 = 7.5."),
("If the chance to hit is 50% and the average damage on a hit is 8, what is the expected damage?", "4, because 50% × 8 = 4."),
)}
</section>
"""

add("dice-den", "Dice Den", "🐾",
    "Cute dice sets, a playful roller, and dice math you can try.",
    "Pick a cute dice set, roll a pool such as 2d6 + 3, and try the little dice-math lessons. Your dice set is saved only in this browser.",
    body, "Practice")

for p in PAGES:
    if p["slug"] == "dice":
        p["body"] = (
            '<div class="den-callout">' + SLIME +
            '<div><b>Visit the Dice Den</b><p>Choose Cat, Little Monsters, Slime, Dragon Egg, or Starry Night dice, and try the dice-math lessons. '
            '<a href="dice-den.html">Open the Dice Den →</a></p></div></div>'
        ) + p["body"]
        break
