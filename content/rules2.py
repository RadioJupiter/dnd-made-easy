from content.helpers import *

rule("dm-rules-damage","DM rules: Damage and HP","💥",
"Work out injuries, protection, and healing.",
"After a hit, roll the damage dice once, add the correct modifier, and subtract the result from the target's current HP.",
"""
<ul>
<li>A weapon attack normally adds the same ability modifier used for its attack roll. Don't add proficiency to damage.</li>
<li>Spell damage usually doesn't add an ability modifier unless the spell or a feature says so.</li>
<li>A monster's stat block may list a fixed damage number and dice, such as "5 (1d8 + 1)". Use the fixed number or roll the dice.</li>
<li><b>Critical hit:</b> Roll all of the attack's damage dice twice and add fixed modifiers once.</li>
<li><b>Damage types</b> describe kinds of harm: acid, bludgeoning, cold, fire, force, lightning, necrotic, piercing, poison, psychic, radiant, slashing, and thunder.</li>
<li><b>Resistance</b> halves damage of a type, rounding down. <b>Vulnerability</b> doubles it. <b>Immunity</b> means no damage of that type.</li>
<li><b>Healing</b> adds HP, but never above maximum HP.</li>
<li><b>Temporary HP</b> are extra protective points. Remove them before normal HP. They don't add together: if a creature gains another set, the player chooses which set to keep.</li>
</ul>
""",
"""<p>Pip rolls a natural 20 with a longsword. Pip rolls 2d8 and gets 4 and 6, then adds 5 for Strength and Dueling. That's 15 damage. A creature resistant to slashing damage takes 7, because 15 ÷ 2 rounds down to 7.</p>""",
[
("...damage would take a creature below 0 HP?","Set current HP to 0, then check the rules for dropping to 0 HP."),
("...one effect damages several creatures?","Roll damage once for the effect and apply it to each target, adjusting for their saves and resistances."),
("...healing is more than the missing HP?","Ignore the extra healing and set HP to the maximum."),
("...a hero with 3 temporary HP takes 5 damage?","Remove the 3 temporary HP and subtract the remaining 2 from normal HP."),
],
[
("An attack deals 1d6 + 2 damage. What do you roll on a critical hit?", "2d6 + 2."),
("A hero has 9 HP out of 12 and heals 6. What is their HP now?", "12."),
])

rule("dm-rules-zero","DM rules: Zero HP and death saves","🕯️",
"Handle exactly what happens when a hero falls.",
"At 0 HP, a hero usually falls unconscious. At the start of each of their turns, they roll a death saving throw until they stabilize, die, or regain HP.",
"""
<ol class="steps">
<li><b>Check for instant death.</b> Subtract the HP the hero had left from the damage. If the leftover damage equals or exceeds the hero's maximum HP, the hero dies instantly.</li>
<li><b>Otherwise, the hero falls unconscious.</b> They drop what they're holding and fall <b>prone</b>, meaning lying down.</li>
<li><b>At the start of the hero's next turn,</b> roll d20 with no modifiers. A 10–19 is a success. A 2–9 is a failure.</li>
<li><b>A natural 20</b> gives the hero 1 HP. <b>A natural 1</b> counts as two failures.</li>
<li><b>Three successes:</b> the hero is stable. <b>Three failures:</b> the hero dies. Count successes and failures separately.</li>
</ol>
<p>A friend can use an action to make a DC 10 Wisdom (Medicine) check to stabilize the hero. A <b>stable</b> hero stops rolling death saves and remains unconscious. Without healing, a stable hero regains 1 HP after 1d4 hours.</p>
<p>Any healing that restores at least 1 HP wakes the hero. Reset death save counts when the hero regains HP or becomes stable.</p>
<p>If a hero at 0 HP takes damage, they get one death save failure, or two if the damage came from a critical hit. Damage equal to or greater than their maximum HP still causes instant death.</p>
<p>Most ordinary monsters are defeated at 0 HP. A melee attacker who reduces a creature to 0 HP may choose to knock it unconscious instead; the creature is then stable.</p>
<div class="tip"><b>Family option:</b> If everyone agreed before playing, a hero at 0 HP can simply faint and wake with 1 HP after the scene. Tell players beforehand which version you're using.</div>
""",
"""<p>Miso has 3 HP and a maximum of 8. She takes 5 damage, leaving 2 extra damage, so she falls unconscious. On her next turn she rolls 7: one failure. Clover reaches her and casts Cure Wounds, restoring 6 HP. Miso wakes up with 6 HP, still lying down. She can use half her movement to stand on her turn.</p>""",
[
("...the hero is stable and another enemy hits them?","They are no longer stable and suffer a death save failure, or two for a critical hit."),
("...the hero only receives temporary HP?","Temporary HP don't wake or stabilize a hero at 0 HP."),
("...an awake hero wants to heal a fallen friend from far away?","Healing Word reaches up to 60 feet. Cure Wounds and a potion require the helper to reach the fallen hero."),
("...the whole party falls?","Decide using the story and your group's agreements. A friendly creature might rescue them, or the enemies might capture them. Don't hide this possibility if your group chose harsher rules."),
],
[
("A hero has maximum 12 HP and currently 2 HP. They take 14 damage. What happens?", "The leftover damage is 12, equal to maximum HP, so the full rules say the hero dies instantly."),
("How many successes make a dying hero stable?", "Three."),
])

conditions = [
("Blinded","Can't see; automatically fails checks that need sight. Attacks against it have advantage; its attacks have disadvantage."),
("Charmed","Can't attack the charmer or target the charmer with harmful effects. The charmer has advantage on social checks with it."),
("Deafened","Can't hear; automatically fails checks that need hearing."),
("Exhaustion","Builds up in six levels. See below."),
("Frightened","Has disadvantage on checks and attacks while it can see the source of fear. Can't willingly move closer to that source."),
("Grappled","Speed becomes 0 and can't increase. Ends if the grappler is incapacitated or something moves the creature out of reach."),
("Incapacitated","Can't take actions or reactions."),
("Invisible","Can't be seen without magic or a special sense, but may still be heard or tracked. Its attacks have advantage; attacks against it have disadvantage."),
("Paralyzed","Incapacitated; can't move or speak. Fails Strength and Dexterity saves. Attacks against it have advantage, and hits from within 5 feet are critical."),
("Petrified","Turned into a solid material such as stone. Incapacitated; can't move, speak, or notice surroundings. Fails Strength and Dexterity saves; attacks against it have advantage. Resists all damage and is immune to poison and disease."),
("Poisoned","Has disadvantage on attack rolls and ability checks."),
("Prone","Lying down. Can only crawl or stand up. Its attacks have disadvantage. Attacks within 5 feet have advantage; attacks from farther away have disadvantage."),
("Restrained","Speed becomes 0 and can't increase. Its attacks and Dexterity saves have disadvantage. Attacks against it have advantage."),
("Stunned","Incapacitated; can't move; speaks with difficulty. Fails Strength and Dexterity saves. Attacks against it have advantage."),
("Unconscious","Incapacitated; can't move, speak, or notice surroundings. Drops held items and falls prone. Fails Strength and Dexterity saves. Attacks against it have advantage, and hits from within 5 feet are critical."),
]

rule("dm-rules-conditions","DM rules: Conditions","💫",
"Look up all fifteen conditions and apply them.",
"A condition changes what a creature can do. Write down who has it and when it ends, then check this page when that creature acts or is attacked.",
"<p>Conditions are like status stickers in a video game. The same condition applied twice doesn't double its effects, except for exhaustion, which builds up. Each application keeps its own duration.</p>" +
table(["Condition","What happens"],conditions) + """
<h2>Exhaustion levels</h2>
<p>Each level includes all the effects of the levels below it:</p>
<ol>
<li>Disadvantage on ability checks.</li>
<li>Speed is halved.</li>
<li>Disadvantage on attack rolls and saving throws.</li>
<li>Maximum HP is halved.</li>
<li>Speed becomes 0.</li>
<li>The creature dies.</li>
</ol>
<p>A long rest removes one exhaustion level if the creature has had food and drink.</p>
""",
"""<p>Pip slips in mud and becomes prone. Olli is 5 feet away and attacks Pip with advantage. Miso casts Fire Bolt from 30 feet away with disadvantage. On Pip's turn, Pip spends 15 feet of movement to stand up, ending the prone condition.</p>""",
[
("...you're unsure when a condition ends?","Read the spell or effect that caused it. It may end after a time, after a successful save, or when the creature does something."),
("...a creature is unconscious and gets healed?","Healing ends unconsciousness caused by 0 HP. The creature is still prone until it stands up."),
("...a grappled hero wants to escape?","The hero can use an action to make a Strength (Athletics) or Dexterity (Acrobatics) check against the grappler's Strength (Athletics), unless the effect gives a different escape method."),
("...a creature has two different conditions?","Apply both sets of effects."),
],
[
("Which condition gives disadvantage on ability checks and attack rolls after eating a bad berry?", "Poisoned."),
("Does being charmed mean the charmer controls every action?", "No. It prevents attacks against the charmer and gives the charmer an advantage in social checks."),
])

rule("dm-rules-rest","DM rules: Resting","🌙",
"Run short breaks and overnight rests correctly.",
"A short rest lasts at least one hour and lets heroes spend Hit Dice to heal. A long rest lasts at least eight hours and restores all HP and spell slots.",
"""
<h2>Short rest</h2>
<ol>
<li>Make sure the heroes rest for at least one hour, doing only easy things like eating or treating wounds.</li>
<li>Each player chooses how many <b>Hit Dice</b> to spend. A hero has one Hit Die per level.</li>
<li>For each Hit Die spent, roll it and add the Constitution modifier. Add that many HP, up to the maximum.</li>
<li>The player may decide after each die whether to spend another. Record spent dice.</li>
<li>Restore features that return after a short rest, such as a fighter's Second Wind.</li>
</ol>
""" + table(["Hit Die","Fixed HP after level 1","Classes"],[
["d6","4","Sorcerer, Wizard"],
["d8","5","Bard, Cleric, Druid, Monk, Rogue, Warlock"],
["d10","6","Fighter, Paladin, Ranger"],
["d12","7","Barbarian"],
]) + """
<h2>Long rest</h2>
<ol>
<li>The heroes need at least eight hours of sleeping or light activity, such as reading or keeping watch. Light activity can take no more than two hours.</li>
<li>A hero needs at least 1 HP at the start to benefit.</li>
<li>At the end, restore all HP and all spell slots.</li>
<li>Return spent Hit Dice up to half the hero's total number of Hit Dice, rounding down, with a minimum of one.</li>
<li>Restore abilities that return after a long rest. Remove one level of exhaustion if the hero ate and drank.</li>
</ol>
<p>A hero can benefit from only one long rest every 24 hours. An interruption of at least one hour of walking, fighting, casting spells, or similar effort means the hero must restart the long rest to gain its benefits.</p>
""",
"""<p>Pip has 4 of 12 HP. During a one-hour rest, Pip spends one d10 Hit Die and rolls 5. Add Pip's Constitution modifier of 2: Pip regains 7 HP and now has 11. Pip also gets Second Wind back. That night, a long rest brings Pip to 12 HP and returns one spent Hit Die.</p>""",
[
("...the party wants to rest somewhere dangerous?","Tell them it's dangerous. Decide whether enemies interrupt them based on the situation."),
("...one hero is at 0 HP when the party rests?","Heal that hero to at least 1 HP before starting their long rest."),
("...the party wants a second long rest in the same day?","They can't gain its benefits until 24 hours have passed since the previous long rest ended."),
("...a wizard takes a short rest?","Once per day, a wizard can use Arcane Recovery during a short rest to recover some spent spell slots. See the spellcasting lesson for details."),
],
[
("A level 1 hero spent their only Hit Die. How many can they recover after a long rest?", "One, because the minimum is one."),
("Does a short rest automatically restore every spell slot?", "No. Long rests restore all spell slots. Some features recover a few slots during a short rest."),
])
