from content.helpers import *

rule("dm-rules-spells","DM rules: Spellcasting basics","🪄",
"Check every spell with the same simple steps.",
"Check that the caster knows the spell, has the time and a spell slot if needed, and can reach the target. Then follow the spell's effects.",
"""
<ol class="steps">
<li><b>Does the caster have the spell?</b> It must be a known cantrip, a known spell, or a prepared spell. A <b>prepared spell</b> is one the caster chose to have ready.</li>
<li><b>Can the caster pay for it?</b> Cantrips cost no slot. A level 1 or higher spell uses a slot of its level or higher. A higher slot makes some spells stronger; the spell says how.</li>
<li><b>When can they cast it?</b> Check the casting time: action, bonus action, reaction, or a longer time.</li>
<li><b>Can they do the components?</b> Components are what a spell needs: spoken words (V), hand gestures (S), or materials (M).</li>
<li><b>Is the target allowed?</b> Check range and whether there is a clear path. Most spells can't go through a solid wall.</li>
<li><b>Mark the slot as used</b> and resolve the spell: automatic effect, spell attack, or saving throw.</li>
<li><b>Track the duration.</b> Some spells happen instantly; others last for a stated time.</li>
</ol>
""" + table(["Magic ability","Classes"],[
["Intelligence","Wizard"],
["Wisdom","Cleric, Druid, Ranger"],
["Charisma","Bard, Paladin, Sorcerer, Warlock"],
]) + """
<p><b>Spell attack modifier</b> = proficiency bonus + magic ability modifier.<br>
<b>Spell save DC</b> = 8 + proficiency bonus + magic ability modifier.</p>
""" + table(["Caster level","Spell slots for bards, clerics, druids, sorcerers, and wizards"],[
["1","Two 1st-level slots"],
["2","Three 1st-level slots"],
["3","Four 1st-level slots and two 2nd-level slots"],
["4","Four 1st-level slots and three 2nd-level slots"],
["5","Four 1st-level slots, three 2nd-level slots, and two 3rd-level slots"],
]) + """
<h2>Concentration and bonus-action spells</h2>
<p><b>Concentration</b> means keeping focus on a spell. A caster can concentrate on only one spell at a time. Starting another concentration spell ends the first. Taking damage requires a Constitution save: the DC is 10 or half the damage, whichever is higher. The caster also loses concentration if incapacitated or killed.</p>
<p>If a caster casts <b>any spell as a bonus action</b> on their turn, the only other spell they can cast that turn is a cantrip with a casting time of one action.</p>
<h2>The starter casters</h2>
<p>Use the simplified spell lists on the <a href="more-heroes.html">starter heroes page</a> for your first games. A caster must still use their own action or bonus action and track their own slots.</p>
<p><b>Arcane Recovery:</b> Once per day after a short rest, a wizard can recover spent slots whose combined levels are no more than half the wizard level, rounded up. None can be 6th level or higher. A level 1 wizard recovers one 1st-level slot. The starter heroes leave this extra feature out for simplicity, but you can add it by telling Miso's player.</p>
""",
"""<p>Clover is 40 feet from Miso, who has 0 HP. Clover uses a bonus action to cast Healing Word and marks off one of two slots. He rolls 3 on a d4 and adds 3, so Miso regains 6 HP. Clover then uses his action to cast Sacred Flame, a cantrip. Olli must make a DC 13 Dexterity saving throw.</p>""",
[
("...the caster has no spell slots left?","They can still cast cantrips or take other actions."),
("...the spell asks for a material component?","A spellcasting focus or component pouch can replace ordinary materials. If the spell lists a material with a cost, or one the spell consumes, the caster needs that specific material."),
("...a concentrating caster takes 24 damage?","They roll a Constitution save against DC 12."),
("...two casters cast the same spell on one target?","Effects of the same spell don't stack. The strongest applies while they overlap."),
],
[
("Clover has Wisdom +3 and proficiency +2. What are his spell attack modifier and spell save DC?", "Spell attack +5; spell save DC 13."),
("Miso casts a bonus-action spell. Can she also cast Magic Missile on that turn?", "No. She could cast a cantrip that takes one action, but Magic Missile is a level 1 spell."),
])

xp = [
["0","1","+2"],["300","2","+2"],["900","3","+2"],["2,700","4","+2"],
["6,500","5","+3"],["14,000","6","+3"],["23,000","7","+3"],["34,000","8","+3"],
["48,000","9","+4"],["64,000","10","+4"],["85,000","11","+4"],["100,000","12","+4"],
["120,000","13","+5"],["140,000","14","+5"],["165,000","15","+5"],["195,000","16","+5"],
["225,000","17","+6"],["265,000","18","+6"],["305,000","19","+6"],["355,000","20","+6"],
]

rule("dm-rules-leveling","DM rules: XP and leveling","🏆",
"Reward heroes and walk them through a level-up.",
"Choose either experience points or milestone leveling. When a hero gains a level, add HP and Hit Dice, then add the new features for that class level.",
"""
<p><b>Experience points (XP)</b> are points heroes earn by overcoming challenges. Add up the XP for the challenge and usually divide it equally among the heroes. Give the same XP if the heroes solve a challenge peacefully.</p>
""" + table(["Challenge Rating","XP"],[
["0","10"],["1/8","25"],["1/4","50"],["1/2","100"],["1","200"],["2","450"],["3","700"],["4","1,100"],["5","1,800"],
]) + """
<p><b>Challenge Rating (CR)</b> is a measure of how dangerous a monster is. A CR 0 monster can be worth 0 or 10 XP. For your homemade monsters, you can award 10 XP for easy, 25 for medium, and 50 for hard as a simple house rule.</p>
<p><b>Milestone leveling</b> means the whole party gains a level when they finish an important part of the story. It's easy for families. Use one method at a time and tell the players which.</p>
<h2>When to level up</h2>
<details><summary>Show the full XP table, levels 1–20</summary>
""" + table(["Total XP","Level","Proficiency"],xp) + """
</details>

<ol class="steps">
<li>Increase the hero's level by one and add one class Hit Die.</li>
<li>Roll that Hit Die or use its fixed value, add the Constitution modifier, and add the result to maximum HP. The minimum gain is 1 HP. Add the same gain to current HP.</li>
<li>Update proficiency and all numbers that use it, if proficiency changed.</li>
<li>Add new class features, spells, and spell slots.</li>
<li>If an ability score changed, update every attack, save, skill, and other number that depends on it.</li>
</ol>
<h2>Level 2 for the three starter heroes</h2>
<ul>
<li><b>Pip:</b> Fixed HP becomes 12 + 6 + 2 = <b>20</b>. Second Wind now heals 1d10 + 2. <b>Action Surge:</b> once per short or long rest, Pip can take one extra action on their turn.</li>
<li><b>Miso:</b> Fixed HP becomes 8 + 4 + 2 = <b>14</b>. She gains a third 1st-level spell slot. To keep this starter version simple, she keeps her current spells.</li>
<li><b>Clover:</b> Fixed HP becomes 10 + 5 + 2 = <b>17</b>. He gains a third 1st-level spell slot.</li>
</ul>
<p>Full character classes gain subclasses: a wizard at level 2, a cleric at level 1, and a fighter at level 3 in the 2014 rules. The starter heroes simplify these, just as they leave out some starting features. If players want every class feature, use the <a href="expert-classes.html">class guide</a> and the character's class rules. Proficiency stays +2 for all three.</p>
""",
"""<p>Three heroes defeat creatures worth a total of 300 XP. They divide it equally, getting 100 XP each. They then solve two more challenges by making friends, earning another 600 XP for the group, or 200 each. Each hero now has 300 XP and reaches level 2. With milestone leveling, you could instead level everyone up when they save the village.</p>""",
[
("...heroes avoid a fight by making friends?","Award the same XP you would have given for overcoming that challenge."),
("...a hero reaches the next XP total during a fight?","Let the fight finish, then update the character during a break."),
("...the XP doesn't divide evenly?","Round down and give each hero the same share, or give a simple rounded amount to everyone."),
("...a player wants to take a level in a different class?","That's multiclassing. It's an optional rule explained in the Expert section."),
],
[
("How much total XP does a hero need to reach level 3?", "900 XP."),
("Pip reaches level 2 using fixed HP. How many HP does Pip gain?", "6 + 2 = 8 HP."),
])

page("dm-cheat-sheet","DM rules cheat sheet","📋",
"Print one page with the rules you'll use most.",
"Print this sheet and keep it beside you. It's a quick reminder; follow the detailed lessons when you need more.",
"""
<div class="button-row noprint"><button class="btn" type="button" data-print>Print cheat sheet</button></div>
<div class="cheat">
<div><h2>Every scene</h2><p>Describe → ask "What do you do?" → decide if a roll is needed → give the result. No roll needed for easy, safe actions.</p></div>
<div><h2>Checks and saves</h2><p>d20 + ability + proficiency if trained. Meet or beat DC. DCs: 5 very easy, 10 easy, 15 medium, 20 hard, 25 very hard, 30 nearly impossible. Natural 20/1: only attacks automatically hit/miss.</p></div>
<div><h2>Advantage</h2><p>Advantage: 2d20, keep higher. Disadvantage: keep lower. Both together cancel. One helper can Help.</p></div>
<div><h2>Start combat</h2><p>Decide surprise. Initiative = d20 + Dexterity. Highest first. Repeat each round (about 6 seconds).</p></div>
<div><h2>Each turn</h2><p>Move up to speed + 1 action. Bonus action only if a feature allows. 1 reaction until next turn. 1 free object interaction. Split movement as wanted.</p></div>
<div><h2>Actions</h2><p>Attack, Cast a Spell, Dash (extra movement = speed), Disengage (no opportunity attacks), Dodge, Help, Hide, Ready, Search, Use an Object.</p></div>
<div><h2>Movement and cover</h2><p>Difficult terrain: 2 feet per foot. Stand up: half speed. Leaving an enemy's reach: opportunity attack. Cover: half +2 AC/Dex save; three-quarters +5; total cover blocks direct targeting.</p></div>
<div><h2>Attacks and damage</h2><p>d20 + ability + proficiency if trained ≥ AC hits. Natural 20: critical, double damage dice only. Natural 1: miss. Weapon damage adds ability, not proficiency. Resistance halves; vulnerability doubles. Round down.</p></div>
<div><h2>Zero HP</h2><p>Unconscious. Start of turn: d20. 10–19 success; 2–9 failure; 20 → 1 HP; 1 → 2 failures. 3 successes stable; 3 failures death. DC 10 Medicine stabilizes. Instant death if leftover damage ≥ max HP.</p></div>
<div><h2>Spells</h2><p>Check known spell, slot, casting time, components, range, and clear path. Attack = proficiency + magic ability. Save DC = 8 + proficiency + magic ability. Cantrips cost no slots.</p></div>
<div><h2>Concentration</h2><p>One concentration spell at a time. After damage: Constitution save, DC 10 or half damage, whichever is higher. Bonus-action spell → only other spell that turn is a 1-action cantrip.</p></div>
<div><h2>Conditions</h2><p>Prone: attacks within 5 ft advantaged; farther attacks disadvantaged. Poisoned: disadvantage on attacks and checks. Restrained: speed 0, attacks against it advantaged. Incapacitated: no actions or reactions.</p></div>
<div><h2>Resting</h2><p>Short: 1+ hour; spend Hit Dice, add Constitution. Long: 8+ hours; restore all HP and slots; recover up to half total Hit Dice (minimum 1). One long rest per 24 hours.</p></div>
<div><h2>XP and levels</h2><p>Total XP: level 2 = 300, 3 = 900, 4 = 2,700, 5 = 6,500. Proficiency +2 at levels 1–4, +3 at 5–8. Or level up at story milestones.</p></div>
</div>
""",
[])
