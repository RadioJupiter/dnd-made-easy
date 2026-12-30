from content.helpers import *

rule("dm-rules-checks","DM rules: Ability checks and DCs","🌳",
"Decide when to roll and how hard a task is.",
"If a hero tries something uncertain and failure matters, choose an ability and a DC. The hero succeeds if d20 plus the right modifiers equals or beats the DC.",
"""
<ol class="steps">
<li>Ask the player what their hero does and how.</li>
<li>If it's easy and safe, let it happen. If it's impossible, say so and suggest another approach.</li>
<li>Otherwise, choose the <b>ability</b> that fits: Strength, Dexterity, Constitution, Intelligence, Wisdom, or Charisma.</li>
<li>Choose a <b>skill</b> if one applies. You may tell the player the <b>Difficulty Class (DC)</b>, the target number.</li>
<li>The player rolls d20 and adds that ability modifier. Add the proficiency bonus once if the hero is trained in the chosen skill.</li>
<li>Compare the total with the DC and describe the result.</li>
</ol>
""" + table(["DC","Difficulty"],[["5","Very easy"],["10","Easy"],["15","Medium"],["20","Hard"],["25","Very hard"],["30","Nearly impossible"]]) +
"""
<h2>Which skill goes with which ability?</h2>
""" + table(["Ability","Skills"],[
["Strength","Athletics"],
["Dexterity","Acrobatics, Sleight of Hand, Stealth"],
["Constitution","No skills normally"],
["Intelligence","Arcana, History, Investigation, Nature, Religion"],
["Wisdom","Animal Handling, Insight, Medicine, Perception, Survival"],
["Charisma","Deception, Intimidation, Performance, Persuasion"],
]) + """
<p><b>Contests:</b> When two creatures compete, both roll and the higher total wins. If they tie, nothing changes from the situation before the contest.</p>
<p><b>Passive checks:</b> A passive check is used when nobody is actively rolling. It's usually 10 + the normal modifier. Pip's Perception is +2 Wisdom, so Pip's passive Perception is 12. Add 5 if the hero has advantage, or subtract 5 for disadvantage.</p>
<p><b>Group checks:</b> If at least half the group succeeds, the group succeeds.</p>
""",
"""<p>Pip tries to climb a mossy wall. You choose Strength (Athletics), DC 15. Pip rolls 10 and adds 3 for Strength and 2 for Athletics, totaling 15. Pip reaches the top. Miso rolls 7 and subtracts 1 for Strength, totaling 6. Miso slips down safely into soft moss.</p>""",
[
("...the player rolls a natural 20 on a check?","Add modifiers as usual. Natural 20s and natural 1s are automatic successes and failures only on attack rolls. Death saving throws have their own special rules."),
("...everyone wants to try the same thing?","Usually let the most suitable hero try, with one friend helping. Repeated attempts are fine only if the situation changes or failing has a new cost."),
("...the party misses an important clue?","Give them another way to find it. A failure can cost time or cause trouble without ending the adventure."),
("...two heroes compete and tie?","Keep the situation as it was before the contest."),
],
[
("A hero has Wisdom +2 and is trained in Perception at level 1. They roll 8. What is the total?", "8 + 2 + 2 = 12."),
("Does a level 1 fighter add proficiency to every check?", "No. Only to checks using skills or tools they're trained in, or when another feature allows it."),
])

rule("dm-rules-advantage","DM rules: Advantage and disadvantage","🍀",
"Make a roll easier or harder without changing the DC.",
"Advantage means roll two d20s and keep the higher. Disadvantage means roll two d20s and keep the lower. Choose the die first, then add modifiers.",
"""
<p>Advantage and disadvantage apply to ability checks, saving throws, and attack rolls. They don't change damage rolls.</p>
<ul>
<li>Use them when a rule, spell, or condition says to, or when the situation clearly helps or hinders.</li>
<li>Several sources of advantage still mean only two dice. The same goes for disadvantage.</li>
<li>If a roll has both, roll one normal d20.</li>
<li>A friend can take the Help action to give advantage on a check, if that friend can actually help.</li>
<li>In combat, Help gives a friend advantage on its next attack against one enemy within 5 feet of the helper. This lasts until the start of the helper's next turn.</li>
</ul>
""",
"""<p>Miso searches a desk while Clover helps. Miso rolls 4 and 17 with advantage, keeps 17, and adds 5 for Investigation. The total is 22. If the desk were also in thick smoke, you could give disadvantage; the two would cancel, and Miso would roll one d20.</p>""",
[
("...a hero has two reasons for advantage?","Roll only two d20s."),
("...the attacker rolls two dice with advantage?","Use the chosen die to decide whether it's a natural 20 or natural 1."),
("...a hero asks for advantage on damage?","Don't use advantage for damage. Roll damage normally."),
("...you're unsure whether the situation deserves advantage?","Decide before the roll. If neither side clearly has an edge, use a normal roll."),
],
[
("With disadvantage, you roll 3 and 18 and add +4. What is your total?","3 + 4 = 7."),
("A hero has three advantages and one disadvantage. How do they roll?","One normal d20, because advantage and disadvantage cancel."),
])

rule("dm-rules-saves","DM rules: Saving throws","🛡️",
"Decide how creatures avoid traps, spells, and danger.",
"When danger happens to a creature, ask for a saving throw if the danger calls for one. Roll d20 + the listed ability modifier, plus proficiency if trained in that save.",
"""
<p>A check is something a hero chooses to try. A <b>saving throw</b> happens when something threatens the hero, like jumping aside when a bucket of water tips over.</p>
""" + table(["Save","Common use"],[
["Strength","Resist being pushed or held by force"],
["Dexterity","Dodge a burst of fire or a falling net"],
["Constitution","Resist poison, or keep concentrating after damage"],
["Intelligence","Resist magic that attacks the mind"],
["Wisdom","Resist fear or charm"],
["Charisma","Resist magic that tries to banish or possess you"],
]) + """
<p>Use the <b>DC</b> and results written in the spell or trap. Some effects deal half damage on a successful save. When halving, round down unless a rule says otherwise. For your own traps, use the normal DC table.</p>
""" + table(["Class","Trained saving throws"],[
["Barbarian","Strength, Constitution"],["Bard","Dexterity, Charisma"],
["Cleric","Wisdom, Charisma"],["Druid","Intelligence, Wisdom"],
["Fighter","Strength, Constitution"],["Monk","Strength, Dexterity"],
["Paladin","Wisdom, Charisma"],["Ranger","Strength, Dexterity"],
["Rogue","Dexterity, Intelligence"],["Sorcerer","Constitution, Charisma"],
["Warlock","Wisdom, Charisma"],["Wizard","Intelligence, Wisdom"],
]) + """
<p>Monsters add the ability modifier. If their stat block lists a saving throw bonus, use that listed bonus instead.</p>
""",
"""<p>A bubble trap bursts for 5 damage. Each hero must make a DC 12 Dexterity save or take 5 damage; on a success, take half. Pip rolls 11 + 1 = 12 and takes 2 damage because 5 ÷ 2 rounds down to 2. Miso rolls 6 + 2 = 8 and takes 5.</p>""",
[
("...a spell affects several heroes?","Have each affected hero roll separately."),
("...a hero has a high skill in a related ability?","A skill doesn't add proficiency to a saving throw. Use the saving throw's own proficiency."),
("...the hero rolls a natural 1?","Add modifiers normally. In ordinary saving throws, a natural 1 isn't an automatic failure."),
("...the effect lasts and allows another save?","Check exactly when the next save happens, such as the end of the creature's turn."),
],
[
("Miso, a level 1 wizard, has Intelligence +3. What is her Intelligence saving throw modifier?", "+3 + 2 = +5."),
("A trap deals 7 damage, or half on a successful save. How much damage does a successful hero take?", "3 damage."),
])

rule("dm-rules-initiative","DM rules: Initiative and turn order","⏱️",
"Start a fight and keep every turn in order.",
"Everyone rolls d20 + Dexterity. Start with the highest total and work down. When everyone has gone, begin a new round in the same order.",
"""
<ol class="steps">
<li>Decide whether anyone is <b>surprised</b>.</li>
<li>Have every player roll initiative. Roll for the monsters. You can make one roll for a group of identical monsters.</li>
<li>Write the names from highest to lowest.</li>
<li>Resolve ties: players choose the order among tied heroes; you choose the order for your own creatures and for ties between heroes and your creatures. Tied creatures can also roll a d20.</li>
<li>Run each turn. A <b>round</b> represents about six seconds.</li>
<li>Keep the same order until combat ends.</li>
</ol>
<p><b>Surprise:</b> If one side sneaks up, compare their Dexterity (Stealth) checks with the passive Perception of those who might notice them. A creature that doesn't notice the threat is surprised and can't move or take actions on its first turn. It can't take reactions until that first turn ends. Surprised creatures still roll initiative.</p>
""",
"""<p>Miso rolls 15 + 2 = 17. Olli rolls 10 + 1 = 11. Pip rolls 8 + 1 = 9. Clover rolls 4 + 2 = 6. The order is Miso, Olli, Pip, Clover. After Clover, round 2 starts with Miso.</p>""",
[
("...two players tie?","Let those players decide who goes first."),
("...nobody is hiding?","Nobody is surprised. Start with normal initiative."),
("...another creature joins later?","Roll initiative for it and insert it into the order."),
("...a player wants to switch turns?","Keep the initiative order. The player can use the Ready action to wait for something, if appropriate."),
],
[
("Clover rolls 12 and has Dexterity +2. Pip rolls 13 and has Dexterity +1. Who goes first?", "They tie at 14, so the two players decide."),
("Does a surprised creature skip rolling initiative?", "No. It rolls, but it can't move or act on its first turn."),
])

rule("dm-rules-actions","DM rules: Actions and movement","👟",
"Tell players exactly what they can do on a turn.",
"On a turn, a creature can move up to its speed and take one action. It gets a bonus action or reaction only when a specific rule allows one.",
"""
""" + table(["Action","What it does"],[
["Attack","Make one attack, or more if a feature such as Extra Attack allows it."],
["Cast a Spell","Cast a spell whose casting time is one action."],
["Dash","Gain extra movement equal to your speed for this turn."],
["Disengage","Your movement doesn't cause opportunity attacks for the rest of this turn."],
["Dodge","Until your next turn starts, attacks against you have disadvantage if you can see the attacker, and you have advantage on Dexterity saves. This ends if you're incapacitated or your speed becomes 0."],
["Help","Give a friend advantage on a check or on an attack, as described in the advantage lesson."],
["Hide","Make a Dexterity (Stealth) check to avoid being noticed."],
["Ready","Choose a trigger and an action or movement to take later as a reaction. A readied spell needs concentration and is cast when readied."],
["Search","Look for something, usually with Perception or Investigation."],
["Use an Object","Use an object that requires an action."],
]) + """
<h2>Other things on a turn</h2>
<ul>
<li><b>Bonus action:</b> Only if a feature or spell gives one. At most one per turn. You can't turn an unused action into a bonus action.</li>
<li><b>Reaction:</b> One response to a specific trigger. It returns at the start of your next turn.</li>
<li><b>Free object interaction:</b> Once during your move or action, interact with one object, such as opening a door or drawing a sword. Another interaction usually takes the Use an Object action.</li>
<li><b>Talking:</b> You can say a short sentence or two.</li>
</ul>
<h2>Movement</h2>
<p>Split movement before and after your action. One square on a standard map is 5 feet. Each foot through <b>difficult terrain</b>, such as mud, costs 2 feet of movement. Climbing, swimming, and crawling normally cost 2 feet too.</p>
<p>Dropping down to lie on the ground costs nothing. Standing up costs movement equal to half your speed.</p>
<p><b>Opportunity attack:</b> When a creature leaves the reach of a hostile creature using its movement, the hostile creature can use its reaction to make one melee attack. This doesn't happen if the mover Disengages, teleports, or is moved without using its own movement or action.</p>
""",
"""<p>Pip has speed 30. Pip moves 10 feet, uses an action to attack Olli, then moves 20 feet away. Olli can use a reaction to bonk Pip as Pip leaves. If Pip had taken Disengage instead of attacking, Pip could leave without that opportunity attack. Pip could also use Second Wind as a bonus action because that feature allows it.</p>""",
[
("...a player wants two attacks at level 1?","A normal Attack action at level 1 gives one attack. Some features allow another; check the feature."),
("...a player wants a bonus action but has none?","They don't get one."),
("...a hero drinks a healing potion?","Drinking or giving a potion takes an action in the 2014 rules."),
("...a hero moves around an enemy but stays within reach?","No opportunity attack happens unless the hero leaves that enemy's reach."),
("...a hero wants to save unused movement?","Unused movement doesn't carry over to the next turn."),
],
[
("Pip is lying down and has speed 30. How much movement does standing up cost?", "15 feet."),
("Which action lets a hero leave an enemy's reach without causing an opportunity attack?", "Disengage."),
])

rule("dm-rules-attacks","DM rules: Attack rolls and AC","🎯",
"Check whether a weapon or spell attack hits.",
"Make sure the target is in reach or range. Roll d20 + ability modifier + proficiency if trained. The attack hits if the total equals or beats the target's AC.",
"""
<ol class="steps">
<li>Choose the target and check that the attacker can reach it.</li>
<li>Most close-up attacks use Strength. Most ranged attacks use Dexterity. <b>Finesse</b> weapons, such as daggers and rapiers, allow either.</li>
<li>Spell attacks use the caster's magic ability plus proficiency.</li>
<li>Apply advantage, disadvantage, and cover.</li>
<li>Roll and compare. On a hit, roll damage. On a miss, usually nothing else happens.</li>
</ol>
<p><b>Natural 20:</b> an attack hits automatically and is a critical hit. <b>Natural 1:</b> an attack misses automatically.</p>
<h2>Common AC calculations</h2>
<ul>
<li>No armor: 10 + Dexterity modifier.</li>
<li>Light armor: armor value + full Dexterity modifier. Leather is 11 + Dexterity.</li>
<li>Medium armor: armor value + Dexterity, usually up to +2. Scale mail is 14 + Dexterity (maximum 2).</li>
<li>Heavy armor: fixed armor value. Chain mail is 16.</li>
<li>Shield: +2, if using one.</li>
</ul>
<p><b>Cover:</b> Half cover gives +2 AC and +2 to Dexterity saves. Three-quarters cover gives +5 to both. A target behind total cover can't be directly targeted by an attack or spell. Use only the best cover.</p>
<p><b>Ranged attacks:</b> A weapon such as a handaxe has range 20/60. Within 20 feet is normal. From 21 to 60 feet, the attack has disadvantage. Beyond 60 feet, it can't reach. A ranged attack also has disadvantage if a hostile creature that can see the attacker and isn't incapacitated is within 5 feet of the attacker.</p>
""",
"""<p>Olli attacks Pip with +3 and rolls 14, totaling 17. Pip has AC 18, so Olli misses. Pip then throws a handaxe at a twig guard 30 feet away. That's within the handaxe's long range, so Pip rolls with disadvantage: 6 and 15. Pip keeps 6, adds 5, and gets 11. The guard has AC 11, so the attack still hits.</p>""",
[
("...the hero isn't trained with the weapon?","Don't add the proficiency bonus to the attack roll."),
("...the attacker can't see the target?","The attacker has disadvantage. An attacker hidden from the target normally has advantage, unless another rule changes this."),
("...the target is behind another creature?","The other creature usually gives half cover."),
("...a spell doesn't say to make an attack roll?","Follow the spell. It may require a saving throw or work automatically."),
],
[
("An attack total is 13 and the target's AC is 13. Is it a hit?", "Yes."),
("Does a shield add to AC?", "Yes, a shield adds 2."),
])
