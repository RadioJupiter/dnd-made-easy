from content.helpers import *

page("expert-classes","Every class and its role","🛡️",
"Meet all twelve classes and see how they help a party.",
"Every hero can help in more than one way. A class is a hero's adventure job; a subclass is a specialty within that job.",
"""
<p>Think of a class like a position on a team. Some protect friends, some heal, some deal damage, and some solve problems. These are only common roles: any class can try clever ideas.</p>
<p>This page covers all twelve classes in the 2014 SRD. The first number is the Hit Die; starting HP is the highest value of that die plus Constitution.</p>
""" + table(["Class and main ability","What they do"],[
["<b>Barbarian</b><br>d12 · Strength, Constitution","A tough front-line fighter. <b>Rage</b> adds melee damage with Strength and gives resistance to bludgeoning, piercing, and slashing damage. Without armor, AC is 10 + Dexterity + Constitution."],
["<b>Bard</b><br>d8 · Charisma","A magical performer and flexible helper. <b>Bardic Inspiration</b> gives a friend an extra die to add to a roll. Bards know many skills and cast spells."],
["<b>Cleric</b><br>d8 · Wisdom","A divine caster who heals, protects, and fights. A <b>domain</b> chosen at level 1 reflects the cleric's beliefs. Channel Divinity begins at level 2."],
["<b>Druid</b><br>d8 · Wisdom","A nature caster. Starting at level 2, <b>Wild Shape</b> lets the druid become an animal, usually twice per short or long rest, with limits on which animals."],
["<b>Fighter</b><br>d10 · Strength or Dexterity","A trained weapon user who protects the team. Gets a fighting style, Second Wind, and at level 2, Action Surge for an extra action."],
["<b>Monk</b><br>d8 · Dexterity, Wisdom","A fast unarmed fighter. Uses Dexterity and Wisdom for defense without armor. From level 2, spends <b>ki</b> points on special moves."],
["<b>Paladin</b><br>d10 · Strength, Charisma","A defender guided by a promise. <b>Lay on Hands</b> provides healing. From level 2, paladins cast spells and can spend slots on Divine Smite for extra melee damage."],
["<b>Ranger</b><br>d10 · Dexterity or Strength, Wisdom","A wilderness explorer and fighter, often using a bow or two weapons. Rangers begin casting spells at level 2."],
["<b>Rogue</b><br>d8 · Dexterity","A sneaky scout and problem solver. <b>Expertise</b> doubles proficiency for certain skills. <b>Sneak Attack</b> adds damage once per turn when its conditions are met."],
["<b>Sorcerer</b><br>d6 · Charisma","A caster with magic inside them. Chooses a magical origin at level 1. <b>Metamagic</b>, gained at level 3, changes how spells work."],
["<b>Warlock</b><br>d8 · Charisma","Gets magic from a powerful <b>patron</b>. Has few spell slots, but those slots return after a short or long rest."],
["<b>Wizard</b><br>d6 · Intelligence","A scholar who learns spells from a spellbook and prepares a selection each day. Has many useful spells but usually few HP."],
]) + """
<h2>A few details that come up often</h2>
<ul>
<li><b>Rage:</b> starts as a bonus action, lasts up to one minute, and prevents spellcasting and concentration while it lasts. A level 1 barbarian can rage twice per long rest.</li>
<li><b>Sneak Attack:</b> requires a finesse or ranged weapon. Once on each of the rogue's turns, add the extra damage if the attack has advantage, or if an ally is within 5 feet of the target, that ally isn't incapacitated, and the rogue doesn't have disadvantage. At rogue level 1, it's 1d6.</li>
<li><b>Subclasses:</b> Cleric, Sorcerer, and Warlock choose at 1; Druid and Wizard at 2; the other classes at 3, in the 2014 rules.</li>
<li><b>Prepared casters:</b> Clerics, druids, and paladins prepare spells from their class list. Wizards prepare from their spellbook. Bards, rangers, sorcerers, and warlocks learn a limited set of spells.</li>
</ul>
""" + example("""<p>Pip the fighter stands in front of a doorway to protect the party. Clover the cleric heals Pip. Miso the wizard makes a light so everyone can see. A rogue could sneak around the side, while a bard could inspire Pip to make a better attack. The party doesn't need one of every class.</p>""") + """
<p>A new hero's full class also includes starting proficiencies and equipment. For a custom hero, choose those from the class you're using; the starter heroes on this site remain simplified.</p>
""",
[
("Which class gets its spell slots back after a short rest as a normal part of its casting?", "Warlock, through Pact Magic. Wizards can also recover some slots once per day with Arcane Recovery."),
("What is a subclass?", "A specialty within a class that gives additional features."),
])

page("expert-races","Races and species","🧝",
"See all nine kinds of heroes in the SRD.",
"Your race adds special traits to any class. The 2014 rules call these races; the 2024 rules call them species.",
"""
<p>Choosing a race is like choosing which kind of character to draw before deciding on their job. Your hero's personality is still your choice.</p>
""" + table(["Race","Speed and score increases","Main traits"],[
["<b>Dwarf</b>","25 ft · Constitution +2; Hill dwarf Wisdom +1","Darkvision 60 feet, advantage on saves against poison, resistance to poison damage. Hill dwarves gain 1 extra HP per level."],
["<b>Elf</b>","30 ft · Dexterity +2; High elf Intelligence +1","Darkvision 60 feet, Perception training, advantage against being charmed, and magic can't put them to sleep. Meditate for four hours instead of sleeping. High elves learn one wizard cantrip."],
["<b>Halfling</b>","25 ft · Dexterity +2; Lightfoot Charisma +1","Small. Reroll a natural 1 on an attack, check, or save and use the new roll. Advantage against being frightened. Lightfoot halflings can hide behind larger creatures."],
["<b>Human</b>","30 ft · +1 to every score","Speaks Common and one extra language. The SRD human is the simple version used by our starter heroes."],
["<b>Dragonborn</b>","30 ft · Strength +2, Charisma +1","Choose a dragon ancestor. Gain a breath weapon and resistance to the matching damage type."],
["<b>Gnome</b>","25 ft · Intelligence +2; Rock gnome Constitution +1","Small. Darkvision 60 feet. Advantage on Intelligence, Wisdom, and Charisma saves against magic. Rock gnomes can build tiny clockwork devices."],
["<b>Half-elf</b>","30 ft · Charisma +2, and +1 to two other scores","Darkvision 60 feet, elf protection against charm and magical sleep, and training in two skills of your choice."],
["<b>Half-orc</b>","30 ft · Strength +2, Constitution +1","Darkvision 60 feet and training in Intimidation. Once per long rest, drop to 1 HP instead of 0 when not killed outright. Roll an extra weapon damage die on a melee critical hit."],
["<b>Tiefling</b>","30 ft · Charisma +2, Intelligence +1","Darkvision 60 feet, resistance to fire, the Thaumaturgy cantrip, and additional inherited spells at levels 3 and 5."],
]) + """
<p><b>Dragonborn breath:</b> using it takes an action and returns after a short or long rest. It deals 2d6 damage, or half on a successful save. The DC is 8 + Constitution modifier + proficiency bonus. Damage rises to 3d6 at level 6, 4d6 at level 11, and 5d6 at level 16.</p>
<p><b>Darkvision:</b> within its range, dim light looks bright, and darkness looks dim. In darkness, the creature sees only shades of gray.</p>
<p>The SRD includes only some subraces. A subrace adds traits to the main race. Small creatures have disadvantage when using weapons with the <b>Heavy</b> property.</p>
""" + example("""<p>A halfling rolls a natural 1 to climb a fence and rerolls a 12. They must use 12. A half-orc with 3 HP takes a hit that would reduce them to 0 without causing instant death. The half-orc can choose to stay up with 1 HP.</p>""") + """
""",
[
("Does darkvision let a dwarf see colors in complete darkness?", "No. In complete darkness, darkvision shows shades of gray."),
("Can a gnome be a barbarian?", "Yes. Every race can be combined with every class."),
])

page("expert-backgrounds","Backgrounds and inspiration","🎒",
"Give a hero a life before adventuring.",
"A background gives story details, skills, languages or tools, starting items, and a special feature. Inspiration rewards role-playing with a chance to gain advantage.",
"""
<p>A background is like the answer to "What did you do before this story started?" Two fighters can be very different if one was a temple helper and the other was a traveling performer.</p>
<h2>The Acolyte background</h2>
<p>The SRD 5.1 includes one complete background, <b>Acolyte</b>: someone who served in a temple.</p>
<ul>
<li><b>Skills:</b> Insight and Religion.</li>
<li><b>Languages:</b> any two.</li>
<li><b>Equipment:</b> a holy symbol, a prayer book or prayer wheel, five sticks of incense, vestments, common clothes, and 15 gold pieces.</li>
<li><b>Feature:</b> temples of the acolyte's faith can provide care and help to the acolyte and their companions.</li>
</ul>
<h2>Make a background with your DM</h2>
<p>For another past life, agree with your DM on a custom background. A balanced homemade version can give two skills and a total of two languages or tool proficiencies, matching the amount an Acolyte gets, plus a modest feature and a few starting items.</p>
""" + table(["Original idea","Two skills","Other training","Helpful feature"],[
["Bakery helper","Insight, Persuasion","Cook's utensils, one language","Friendly cooks will share news and a simple meal."],
["Traveling artist","Perception, Investigation","Painter's supplies, one language","Local artists offer a place to rest and introduce you to others."],
["Garden keeper","Nature, Animal Handling","Herbalism kit, one language","You can identify common plants in a village garden and find someone who tends them."],
]) + """
<p>The three ideas above are homemade examples, not official SRD backgrounds. A background feature should open doors in the story, not replace every die roll.</p>
<h2>Personality and inspiration</h2>
<p>Write a personality trait, an ideal your hero believes in, a bond to someone or something, and a small flaw. These are prompts for playing the character.</p>
<p>The DM can award <b>inspiration</b> when a player acts in character in a memorable way. A hero can have only one inspiration at a time. Spend it to gain advantage on an attack, check, or save, choosing to use it before rolling. You can also give your inspiration to another player.</p>
""" + example("""<p>Pip carries a wooden spoon from the family bakery. When the heroes meet a hungry guard, Pip shares bread instead of fighting. The DM gives Pip inspiration. Later, Pip spends it to roll with advantage when climbing a wall.</p>""") + """
<p>If two choices give the same proficiency, the SRD doesn't provide one universal replacement rule. Agree with the DM on a fair replacement, or choose a different option where allowed.</p>
""",
[
("Which skills does an Acolyte gain?", "Insight and Religion."),
("Can a hero save up three inspirations?", "No. A hero either has inspiration or doesn't."),
])

page("mid-equipment","Equipment and armor","🧭",
"Pack useful gear and choose the right armor.",
"Choose gear that helps your adventure, and use armor only if your hero is trained to wear it.",
"""
<p>Packing for an adventure is like packing for a school trip: bring a few useful things and remember what you carry.</p>
""" + table(["Armor","AC","Notes"],[
["Padded","11 + Dex","Light; disadvantage on Stealth."],
["Leather","11 + Dex","Light."],
["Studded leather","12 + Dex","Light."],
["Hide","12 + Dex (max 2)","Medium."],
["Chain shirt","13 + Dex (max 2)","Medium."],
["Scale mail","14 + Dex (max 2)","Medium; disadvantage on Stealth."],
["Breastplate","14 + Dex (max 2)","Medium."],
["Half plate","15 + Dex (max 2)","Medium; disadvantage on Stealth."],
["Ring mail","14","Heavy; disadvantage on Stealth."],
["Chain mail","16","Heavy; Strength 13; disadvantage on Stealth."],
["Splint","17","Heavy; Strength 15; disadvantage on Stealth."],
["Plate","18","Heavy; Strength 15; disadvantage on Stealth."],
["Shield","+2","Uses one hand or arm."],
]) + """
<p>If a heavy armor user doesn't meet its Strength requirement, speed drops by 10 feet. Wearing armor without the right proficiency gives disadvantage on Strength and Dexterity checks, saves, and attack rolls, and prevents spellcasting.</p>
<p>Putting on armor takes time: one minute for light armor, five for medium, and ten for heavy. Putting on or removing a shield takes an action.</p>
<h2>Useful adventuring gear</h2>
<ul>
<li><b>Rope:</b> climb, tie things, or help friends cross gaps.</li>
<li><b>Torch:</b> burns for one hour, lighting 20 feet brightly and another 20 feet dimly.</li>
<li><b>Rations and a waterskin:</b> keep the party fed and hydrated.</li>
<li><b>Thieves' tools:</b> open locks or disarm traps; add proficiency if trained with them.</li>
<li><b>Healer's kit:</b> has ten uses. Spend one use to stabilize a creature at 0 HP without a check.</li>
<li><b>Healing potion:</b> drink as an action to regain 2d4 + 2 HP.</li>
</ul>
<h2>Coins and carrying</h2>
<p>10 copper pieces make 1 silver piece, and 10 silver pieces make 1 gold piece. So 1 gold piece = 100 copper pieces. An electrum piece is worth 5 silver pieces, and a platinum piece is worth 10 gold pieces.</p>
<p>A character can normally carry 15 × their Strength score in pounds. They can push, drag, or lift up to twice that weight. Tiny creatures carry half as much; each size above Medium doubles carrying capacity.</p>
""" + example("""<p>Miso has no armor and Dexterity +2, so her AC is 12. She finds studded leather, but wizards aren't trained in light armor. If she wears it, she loses the ability to cast spells while wearing it. She gives it to a trained friend instead.</p>""") + """
""",
[
("A hero wears scale mail and has Dexterity +3. What is their AC with a shield?", "14 + 2 + 2 = 18. Scale mail allows at most +2 from Dexterity."),
("How many silver pieces equal 3 gold pieces?", "30 silver pieces."),
])

page("mid-weapons","Weapons and their properties","🏹",
"Understand what makes each weapon different.",
"Weapon properties change how a weapon is held, thrown, or used. Read the properties before choosing an attack.",
"""
<p>Weapons are split into <b>simple</b> and <b>martial</b>. Simple weapons are easier to learn; martial weapons need more training. They can also be melee or ranged.</p>
""" + table(["Property","Meaning"],[
["Ammunition","Needs arrows, bolts, or other ammunition. Drawing ammunition is part of the attack."],
["Finesse","Choose Strength or Dexterity for attack and damage."],
["Heavy","Small creatures have disadvantage when using it."],
["Light","Can be used for two-weapon fighting."],
["Loading","Fire only one piece of ammunition when you use an action, bonus action, or reaction to fire it, even if you could normally attack more times."],
["Range","The first number is normal range; the second is long range, where attacks have disadvantage."],
["Reach","Adds 5 feet to a melee attack."],
["Special","Has its own unusual rule."],
["Thrown","Can be thrown for a ranged attack. Use the same ability as for a melee attack with that weapon."],
["Two-handed","Needs two hands to attack with it."],
["Versatile","Can be used with one or two hands. The larger damage die applies when using two hands."],
]) + """
<h2>A few example weapons</h2>
""" + table(["Weapon","Damage","Properties"],[
["Dagger","1d4 piercing","Finesse, light, thrown 20/60"],
["Quarterstaff","1d6 bludgeoning","Versatile 1d8"],
["Handaxe","1d6 slashing","Light, thrown 20/60"],
["Shortbow","1d6 piercing","Ammunition, range 80/320, two-handed"],
["Rapier","1d8 piercing","Finesse"],
["Longsword","1d8 slashing","Versatile 1d10"],
["Greatsword","2d6 slashing","Heavy, two-handed"],
["Glaive","1d10 slashing","Heavy, reach, two-handed"],
]) + """
<p>An <b>unarmed strike</b> normally deals 1 + Strength modifier bludgeoning damage. An <b>improvised weapon</b>, such as a frying pan used as a weapon, normally deals 1d4 damage. The DM decides its type; a thrown improvised object usually has range 20/60. If it's very similar to a real weapon, the DM can treat it as that weapon.</p>
<h2>Two-weapon fighting</h2>
<p>When you take the Attack action and attack with a <b>Light melee weapon</b> held in one hand, you can use a bonus action to attack with a different Light melee weapon in the other hand. Don't add a positive ability modifier to the second attack's damage unless a feature allows it. Add a negative modifier as usual.</p>
""" + example("""<p>Pip holds a longsword and a shield, so the longsword deals 1d8 + 5. If Pip puts away the shield and uses two hands, the sword deals 1d10 + 3: the bigger die applies, but Dueling no longer adds 2. A hero can't put away a shield and switch everything without following the normal action rules.</p>""") + """
""",
[
("A handaxe is thrown using Strength. Which modifier applies if the thrower has Strength +3 and Dexterity +1?", "Strength +3, because a thrown melee weapon uses the same ability as its melee attack."),
("Which two weapon properties normally allow two-weapon fighting?", "Both weapons must be Light melee weapons."),
])

page("mid-exploration","Exploration and travel","🌲",
"Run journeys, supplies, and time between adventures.",
"Decide how fast the party travels, track time and supplies when they matter, and describe only the interesting parts in detail.",
"""
<p>Exploring is like a family hike through a new place. Most steps are ordinary, but sometimes you stop to look at a strange footprint.</p>
""" + table(["Travel pace","Per minute","Per hour","Per day","Effect"],[
["Fast","400 ft","4 miles","30 miles","−5 to passive Wisdom (Perception)"],
["Normal","300 ft","3 miles","24 miles","No penalty"],
["Slow","200 ft","2 miles","18 miles","Can use Stealth"],
]) + """
<p>These daily distances assume eight hours of travel. Difficult terrain doubles travel time. For each hour beyond eight, each character makes a Constitution save at the end of that hour. The DC is 10 + 1 for each extra hour. Failure causes one level of exhaustion.</p>
<h2>Food, water, and jumping</h2>
<ul>
<li>A character normally needs one pound of food and one gallon of water each day. Hot weather requires two gallons of water.</li>
<li>A character can go without food for 3 + Constitution modifier days, minimum one. At the end of each day beyond that, they gain a level of exhaustion.</li>
<li>A character who drinks only half the needed water must make a DC 15 Constitution save at the end of the day or gain one level of exhaustion. Anyone who drinks even less gains a level automatically.</li>
<li><b>Long jump:</b> with at least 10 feet of running, jump up to your Strength score in feet. <b>High jump:</b> with the same run-up, jump 3 + Strength modifier feet. Standing jumps cover half those distances.</li>
<li>Each foot jumped costs a foot of movement. Landing in difficult terrain after a long jump requires a DC 10 Dexterity (Acrobatics) check or the character lands prone.</li>
</ul>
<h2>Between adventures</h2>
<p><b>Downtime</b> is free time between adventures. Heroes can craft, practice a new skill or language, recover from injury, work for money, or research a mystery. Ask each player what they want to do and decide how much time it takes.</p>
""" + example("""<p>The party travels 48 miles at a normal pace. That's two days of eight-hour travel. If the whole route is thick forest and counts as difficult terrain, it takes four days. You skip the quiet parts and start the next scene when the party reaches a broken signpost.</p>""") + """
""",
[
("How far does a normal party travel in an eight-hour day?", "24 miles."),
("Pip has Strength 16. How far can Pip long jump with a running start?", "Up to 16 feet, if Pip has enough movement."),
])

page("mid-social","Social interaction","🗣️",
"Run conversations, persuasion, and friendships.",
"Give each NPC a desire, listen to the players' approach, and ask for a roll only when the NPC's response is uncertain.",
"""
<p>Talking to an NPC is like meeting someone at a new club. Being kind and understanding what they care about usually helps.</p>
<ul>
<li><b>Persuasion:</b> convince someone honestly or negotiate.</li>
<li><b>Deception:</b> mislead or lie.</li>
<li><b>Intimidation:</b> pressure someone through fear.</li>
<li><b>Insight:</b> work out someone's feelings or notice that they may be hiding something.</li>
<li><b>Animal Handling:</b> calm or influence an animal.</li>
</ul>
<p>Players can speak as their hero or describe what their hero says. Both are equally valid. Don't make a shy player perform to let their hero succeed.</p>
<p>A friendly NPC may agree without a roll. A reasonable request can be DC 10, a difficult one DC 15, and a very difficult one DC 20. Even a great roll won't make an NPC do something completely against their nature.</p>
<p><b>Alignment</b> is an optional way to describe a character's general outlook. It combines good, neutral, or evil with lawful, neutral, or chaotic. <b>Lawful</b> means following rules or order; <b>chaotic</b> means valuing freedom. Use it as a hint, not as a command.</p>
""" + example("""<p>A baker refuses to close her shop during a festival because she needs to sell bread. Clover offers to buy ten loaves if she helps the party find a missing child. The DM decides this is a good offer and asks for DC 10 Charisma (Persuasion). Clover rolls 9 + 0 = 9 and fails. The baker still gives them a quick pointer toward the market, but doesn't leave her shop.</p>""") + """
""",
[
("A player describes their hero's speech instead of acting it out. Should that work?", "Yes. Describing what the hero says is a valid way to role-play."),
("Does a successful Persuasion roll control an NPC completely?", "No. The NPC still has their own wishes and limits."),
])

SECTIONS = [
 ("Characters and equipment", ["expert-classes","expert-races","expert-backgrounds","mid-equipment","mid-weapons"]),
 ("Exploring and talking", ["mid-exploration","mid-social"]),
]
