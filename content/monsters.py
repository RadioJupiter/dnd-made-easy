from content.helpers import *

page("make-your-own-monster", "Make your own monster", "🍄",
"Invent a creature, then give it simple game numbers.",
"Start with one fun idea, then choose one row from the starter table. These homemade starting numbers are for a party of level 1 heroes.",
"""
<p>A monster doesn't have to be scary. It might be a grumpy puffball, a shy forest guardian, or a creature that only wants your lunch. You can make either a friend or an opponent.</p>

<h2>Step 1: Pick an idea</h2>
<p>Mix two things together, like making a sandwich with two favorite fillings. Try an animal with a plant, a food, the weather, or a household object.</p>
<ul>
<li><b>What does it look like?</b> A round mushroom with little feet and a leafy hood.</li>
<li><b>Where does it live?</b> Under the roots of an old tree.</li>
<li><b>What does it want?</b> To keep everyone from squishing its garden.</li>
</ul>
<p>Add a silly habit and a way to befriend it. A friendly solution gives the heroes another way to solve the problem.</p>

<h2>Step 2: Set the key numbers</h2>
<p><b>Hit points (HP)</b> show how tough your creature is. <b>Armor Class (AC)</b> is how hard it is to hit. <b>Speed</b> is how far it moves on its turn. If you need a reminder, see <a href="combat.html">Combat made simple</a>.</p>
""" + table(
["Difficulty", "HP", "AC", "Attack", "Damage", "Speed"],
[
["<b>Easy</b>", "4", "10", "+2", "1d4", "25 ft"],
["<b>Medium</b>", "8", "12", "+3", "1d6", "30 ft"],
["<b>Hard</b>", "16", "13", "+4", "1d6 + 1", "30 ft"],
]) + """
<p>This is a simplified homemade table, not an official monster-building table. Use the whole row for your first creature. Each monster makes <b>one attack per turn</b>. Say whether that attack is close-up (5 feet away) or from a distance (write a range, such as 30 feet).</p>
<p>For initiative, give easy monsters +0, medium monsters +1, and hard monsters +2. Use the same number for other rolls unless you want to give the monster a special skill.</p>
<p>If you want to change one number, trade something else. A speedy monster with 40 feet of speed could lose 2 HP. Keep the same damage until you've tried the creature in a game.</p>
""" + example("""<p>You imagine Olli Puffcap, a mushroom creature as tall as a backpack. Olli guards a moss garden and sneezes glitter when nervous. You want a gentle challenge, so you choose <b>Medium</b>: 8 HP, AC 12, an attack of d20 + 3, 1d6 damage, and speed 30 feet.</p>""") + """
<p>Next, <a href="monster-tricks.html">add special tricks and check that your monster is fair</a>.</p>
""",
[
("You want a medium monster. Which attack and damage do you write?", "Roll d20 + 3 to attack. On a hit, roll 1d6 damage."),
("Your monster idea has no way to become friends. What could you add?", "Give it something it wants or cares about, such as food, quiet, or help protecting its home."),
])

OLLISVG = """<svg class="monster-art" viewBox="0 0 240 210" role="img" aria-label="Olli Puffcap, a smiling mushroom creature with a pink spotted cap and a leaf hood">
<path d="M83 94c-40 13-42 63-25 70 19-4 35-30 39-52z" fill="#8ad8c5" stroke="#49356f" stroke-width="4"/>
<path d="M157 94c40 13 42 63 25 70-19-4-35-30-39-52z" fill="#8ad8c5" stroke="#49356f" stroke-width="4"/>
<path d="M91 99c0 34-28 47-25 75 5 22 103 22 108 0 3-28-25-41-25-75z" fill="#fff1d5" stroke="#49356f" stroke-width="4"/>
<path d="M87 185q-7 16 16 15h17v-13m29 0v13h18q19-1 3-17" fill="#a88be0" stroke="#49356f" stroke-width="4"/>
<path d="M29 106C35 51 77 23 120 23s85 28 91 83c-3 23-179 23-182 0z" fill="#f1a9bf" stroke="#49356f" stroke-width="4"/>
<ellipse cx="85" cy="65" rx="15" ry="12" fill="#fff8e8"/><ellipse cx="139" cy="49" rx="18" ry="12" fill="#fff8e8"/>
<ellipse cx="177" cy="87" rx="13" ry="10" fill="#fff8e8"/><ellipse cx="59" cy="99" rx="11" ry="8" fill="#fff8e8"/>
<circle cx="104" cy="143" r="5" fill="#302447"/><circle cx="136" cy="143" r="5" fill="#302447"/>
<path d="M110 156q10 11 20 0" fill="none" stroke="#49356f" stroke-width="4" stroke-linecap="round"/>
<ellipse cx="91" cy="154" rx="7" ry="4" fill="#f1a9bf"/><ellipse cx="149" cy="154" rx="7" ry="4" fill="#f1a9bf"/>
<path d="M211 34l3 8 9 3-9 3-3 9-3-9-9-3 9-3z" fill="#e5b93d"/>
</svg>"""

page("monster-tricks", "Monster tricks and fair fights", "🌟",
"Give your creature a trick and make sure the party has a fair chance.",
"Choose one or two special tricks. For a first level 1 fight, use about as many easy monsters as there are heroes, or just one medium or hard monster.",
"""
<h2>Step 3: Add one or two special tricks</h2>
<p>A special trick makes your creature memorable, like a unique move in a board game. Write down <b>when</b> it works, <b>what</b> it does, and <b>how often</b> it can happen.</p>
<ul>
<li><b>Sparkle sneeze (action):</b> One hero within 10 feet makes a DC 10 Dexterity saving throw. On a failure, the hero's next attack before the end of their next turn has disadvantage. Use once per fight.</li>
<li><b>Soft bounce:</b> The creature can jump over a small obstacle when it moves.</li>
<li><b>Hide in the flowers (action):</b> While among flowers, the creature can try to hide.</li>
<li><b>Helpful glow:</b> The creature sheds light around itself. This is great for a friendly creature.</li>
<li><b>Seed snack (action):</b> Once per fight, the creature regains 1d4 HP, up to its maximum.</li>
</ul>
<p>Start with tricks that don't do extra damage. Avoid tricks that stop a player from playing for several turns.</p>

<h2>Meet Olli Puffcap</h2>
<section class="sheet monster-sample">
""" + OLLISVG + """
<h3>Olli Puffcap 🍄</h3>
<p>Olli is a small mushroom guardian who wears leaf mittens. Olli protects a moss garden and collects shiny buttons.</p>
<div class="stats three">
<div><b>8</b><span>HP</span></div><div><b>12</b><span>AC</span></div><div><b>30 ft</b><span>Speed</span></div>
</div>
<ul>
<li><b>Initiative:</b> d20 + 1.</li>
<li><b>Mitten bonk (action):</b> Close-up attack against a creature within 5 feet, d20 + 3. On a hit, 1d6 damage.</li>
<li><b>Sparkle sneeze (action, once per fight):</b> One hero within 10 feet makes a DC 10 Dexterity saving throw or has disadvantage on their next attack before the end of their next turn. This replaces Olli's attack that turn.</li>
<li><b>Make friends:</b> Offer a shiny button or help water the garden.</li>
<li><b>When things go wrong:</b> At 3 HP or fewer, Olli hides and asks to talk.</li>
</ul>
</section>

<h2>Step 4: Keep it fair for the party</h2>
<p>Think about how many heroes are playing and how hurt they already are, just as you'd choose a puzzle that fits the number of players.</p>
""" + table(["Heroes (level 1)", "Starter fight"], [
["1", "One easy monster"],
["2", "Two easy monsters, or one medium monster"],
["3", "Three easy monsters, or one medium monster"],
["4", "Four easy monsters, one medium monster with one easy monster, or one hard monster"],
]) + """
<p>This is a rule of thumb for heroes who are mostly healthy. Make it easier if the heroes are hurt or have used most of their magic. Don't stack several hard monsters into a first fight.</p>
<ul>
<li>One ordinary hit should not knock a healthy hero unconscious. Miso has only 8 HP, and the hardest starter attack above does at most 7 damage.</li>
<li>Spread attacks among different heroes instead of having every monster gang up on one.</li>
<li>Always offer a way out: talking, hiding, or escaping.</li>
<li>If the fight is too hard, have the monster run, surrender, or get distracted. If it's too easy, celebrate the win.</li>
</ul>
<p>For the official way to measure difficulty, read about <a href="expert-encounters.html">encounter building and Challenge Ratings</a> later.</p>
<p><a href="monster-card.html">Make a card for your own monster →</a></p>
""",
[
("You have two level 1 heroes. What's a good first fight?", "Two easy monsters or one medium monster."),
("Can Olli bonk a hero and use Sparkle sneeze on the same turn?", "No. Both take an action, and Olli has one action per turn."),
])

card = form("monster-card", 
'<div class="monster-card">' + field("name","Monster's name") +
'<div class="draw-label"><b>Draw your monster here</b></div>' +
'<div class="drawing-box"><canvas id="monster-drawing" width="900" height="420" aria-label="Drawing space for your monster"></canvas></div>' +
'<div class="draw-tools noprint"><label>Color <input id="draw-color" type="color" value="#49356f"></label>' +
'<button type="button" class="btn secondary" id="draw-undo">Undo</button><button type="button" class="btn secondary" id="draw-clear">Erase drawing</button></div>' +
'<p class="small noprint">Draw with a finger or mouse, or print the card and draw on paper.</p>' +
'<div class="form-grid monster-stats">' + ''.join(field(k,l) for k,l in [
("hp","HP"),("ac","Armor Class"),("speed","Speed"),("difficulty","Difficulty"),
("attack","Attack bonus"),("damage","Damage and range")]) + '</div>' +
field("about","What does it want? Where does it live?",True,2) +
field("tricks","One or two special tricks",True,2) +
field("friends","How can heroes make friends or escape?",True,2) +
'</div>')

page("monster-card","Monster card","🖍️",
"Fill in, draw, and print a card for your creature.",
"Fill in this card or print it blank. Your work is saved only in this browser.",
"""
<p class="noprint">These rules are for D&amp;D, but you can use the card for any game you're inventing. Use the boxes in whatever way fits your game.</p>
""" + card)
