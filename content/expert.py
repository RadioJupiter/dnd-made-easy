from content.helpers import *

page("expert-multiclass","Multiclassing and feats","🧩",
"Mix classes or choose a special talent as your hero grows.",
"Multiclassing and feats are optional rules. Ask your DM before using them. A hero who stays in one class is still a complete hero.",
"""
<p>Multiclassing is like adding a second subject to your studies. You learn a variety of things, but you reach the advanced lessons of each subject later.</p>
<h2>Multiclassing</h2>
<ol class="steps">
<li>When you gain a level, choose whether to put it in your current class or a new one.</li>
<li>You need at least 13 in the required abilities for <b>both</b> your current class and the new class.</li>
<li>Gain the new class's Hit Die and level features, but not its starting equipment.</li>
<li>Gain only the limited extra proficiencies listed for that new class. You don't gain its saving throw proficiencies.</li>
<li>Calculate proficiency from your <b>total</b> level. Get class features from your level in <b>that class</b>.</li>
</ol>
""" + table(["Class","Score of 13 or more needed"],[
["Barbarian","Strength"],["Bard, Sorcerer, Warlock","Charisma"],["Cleric, Druid","Wisdom"],
["Fighter","Strength or Dexterity"],["Monk, Ranger","Dexterity and Wisdom"],
["Paladin","Strength and Charisma"],["Rogue","Dexterity"],["Wizard","Intelligence"],
]) + """
<p>For example, a new level of fighter gives light armor, medium armor, shields, and all simple and martial weapons. A new level of rogue gives light armor, one rogue skill, and thieves' tools. Extra Attack features generally don't stack, so two classes that each give Extra Attack don't give three attacks together.</p>
<h2>Combining spell slots</h2>
<p>Add all levels in bard, cleric, druid, sorcerer, and wizard. For paladin and ranger, add half the levels in each of those classes, rounding down. Use that total with the full-caster slot table to find shared slots.</p>
<p>Knowing a spell is separate from having a slot. Prepare or learn spells separately for each class. You could have a higher-level slot before you know any spell of that level; you can use it to cast a lower spell more strongly.</p>
<p>Warlock Pact Magic slots are tracked separately. You may use Pact Magic slots for other spells you know, and other slots for warlock spells, following the normal slot rules.</p>
<h2>Feats</h2>
<p>A <b>feat</b> is a special talent. Most classes gain an <b>Ability Score Improvement</b> at levels 4, 8, 12, 16, and 19. Normally, increase one ability by 2 or two abilities by 1, up to 20. If your group uses feats, take a feat instead.</p>
<p>The SRD 5.1 includes one feat, <b>Grappler</b>. It requires Strength 13 or higher. It gives advantage on attacks against a creature you're grappling. It also lets you try to pin that creature with another grapple check; success restrains both of you until the grapple ends. You can take a feat only once unless it says otherwise.</p>
""" + example("""<p>Pip has Strength 16 and Wisdom 14. After fighter level 2, Pip takes one level of cleric. Pip is now a level 3 character with two fighter levels and one cleric level. Pip gains a d8 Hit Die, cleric spellcasting, and some cleric armor and shield training, which Pip already has. Pip won't choose a fighter subclass until fighter level 3.</p>""") + """
""",
[
("A fighter 3 / wizard 2 has what proficiency bonus?", "+3, because the character's total level is 5."),
("A wizard takes fighter as a second class. Do they get fighter starting equipment?", "No."),
])

page("expert-spells","Full spellcasting rules","🔮",
"Understand components, rituals, concentration, and spell areas.",
"Read the whole spell before casting it. If a specific spell rule disagrees with a general rule, follow the specific spell.",
"""
<p>A spell is like a recipe: check the ingredients, the time, and how far it reaches. Start with <a href="dm-rules-spells.html">spellcasting basics</a> if you need a reminder.</p>
<h2>Slots, preparing, and rituals</h2>
<ul>
<li>Spells go from cantrips (level 0) to level 9. A slot must be at least the spell's level. Using a higher slot changes the spell only as that spell explains.</li>
<li>Clerics and druids prepare a number of spells equal to their magic ability modifier + class level, minimum one, after a long rest. Wizards do the same using their spellbook.</li>
<li>Paladins and rangers begin preparing or learning spells at level 2. Paladins prepare half their paladin level + Charisma modifier; rangers know a set number listed by their class.</li>
<li>A <b>ritual</b> is a spell marked as a ritual that can be cast without using a slot. It takes <b>10 extra minutes</b>. The caster needs a feature allowing ritual casting.</li>
<li>A wizard can cast a ritual directly from their spellbook without preparing it. Clerics and druids normally need to prepare the ritual first.</li>
</ul>
<h2>Components</h2>
<ul>
<li><b>Verbal (V):</b> speak the words. A silenced or gagged caster can't provide these.</li>
<li><b>Somatic (S):</b> make gestures, requiring at least one free hand.</li>
<li><b>Material (M):</b> use the listed object. A component pouch or focus replaces materials unless they have a stated cost or are consumed. The same hand can handle materials and perform the gestures.</li>
</ul>
<h2>Time, range, and duration</h2>
<ul>
<li>A reaction spell happens in response to its stated trigger, using your one reaction.</li>
<li>A spell taking longer than one action requires concentration during the whole casting time and uses your action each turn. If concentration breaks, the spell fails but doesn't spend a slot.</li>
<li><b>Self</b> range affects the caster or starts from the caster. <b>Touch</b> requires touching the target.</li>
<li>Unless a spell says otherwise, it needs a clear path to its target.</li>
<li>Concentration ends when the caster starts concentrating on another spell, becomes incapacitated, dies, or fails a concentration save. Make a separate Constitution save for each source of damage. DC = 10 or half the damage, whichever is higher.</li>
</ul>
<h2>Areas of effect</h2>
""" + table(["Shape","How to picture it"],[
["Cone","Spreads outward from a starting point. Its width at any distance equals the distance from that point."],
["Cube","Choose a point on one face as its starting point. A cube has equal length, width, and height."],
["Cylinder","A circular area with a height, like a tall stack of coins."],
["Line","A straight path with a stated length and width."],
["Sphere","Spreads out equally in every direction from a center point."],
]) + """
<p>Many areas spread around corners, but total cover still blocks them unless the spell says otherwise. Check the individual spell. Different spells can affect the same creature together; two castings of the same spell don't stack.</p>
<h2>Eight schools of magic</h2>
<p>Abjuration protects, conjuration brings things forth or moves them, divination reveals information, enchantment affects minds, evocation creates energy, illusion creates false appearances, necromancy deals with life and death, and transmutation changes things.</p>
""" + example("""<p>Miso has no spell slots left, but the party has time. She has the ritual spell Detect Magic written in her spellbook. She spends 10 extra minutes casting it as a ritual and spends no slot. If she wanted to cast it in combat with an action, she would need to have prepared it and spend a slot.</p>""") + """
""",
[
("How much longer does a ritual take?", "Ten minutes longer than the spell's normal casting time."),
("A concentrating wizard takes damage from two separate attacks. How many concentration saves are needed?", "Two, one for each source of damage."),
])

page("expert-combat","Cover, light, and hiding","🔦",
"Use the environment to make fights more interesting.",
"Decide what each creature can see and what blocks attacks. Use cover for protection, and use Stealth when a creature tries to stay unnoticed.",
"""
<p>The place where a fight happens matters, just like trees and benches matter in a game of hide-and-seek.</p>
""" + table(["Situation","Rule"],[
["Half cover","+2 to AC and Dexterity saves. At least half the body is blocked."],
["Three-quarters cover","+5 to AC and Dexterity saves. About three-quarters of the body is blocked."],
["Total cover","Completely blocked. Can't be directly targeted by attacks or spells."],
["Bright light","Most creatures see normally."],
["Dim light or light obscurement","Disadvantage on sight-based Wisdom (Perception) checks."],
["Darkness or heavy obscurement","Creatures that can't see through it effectively count as blinded when trying to see there."],
]) + """
<ul>
<li><b>Darkvision:</b> see dim light as bright and darkness as dim, within a limited range. Darkness still appears gray.</li>
<li><b>Blindsight:</b> sense nearby surroundings without seeing, within a stated range.</li>
<li><b>Truesight:</b> see through normal and magical darkness, spot invisibility, and recognize illusions, within a stated range.</li>
</ul>
<h2>Hiding</h2>
<ol>
<li>In combat, take the Hide action. You need a place where you can't be clearly seen, unless a feature says otherwise.</li>
<li>Roll Dexterity (Stealth). Compare with the passive Perception of creatures who might notice you.</li>
<li>If someone actively searches, compare your Stealth with their Wisdom (Perception) check.</li>
<li>Attacking reveals your location. Making noise or stepping into view can also reveal you.</li>
</ol>
<p>You can't hide from a creature that can see you clearly. Invisible creatures still make sounds and leave tracks.</p>
<p><b>Unseen attackers:</b> if you can't see your target, you have disadvantage. If your target can't see you, you have advantage. If two creatures both can't see each other, advantage and disadvantage cancel.</p>
""" + example("""<p>A twig guard with AC 11 peeks over a low wall, giving it half cover and AC 13. Miso rolls 12 on her attack and misses. A rogue hiding in shadows rolls Stealth 16. The guard's passive Perception is 11, so the guard doesn't notice the rogue. The rogue's first attack from hiding has advantage.</p>""") + """
""",
[
("Does a hero behind both half cover and three-quarters cover add +7 to AC?", "No. Use only the best cover, so add 5."),
("Two creatures fight in darkness and neither can see the other. How do they attack?", "With normal rolls, because advantage and disadvantage cancel."),
])

page("expert-maneuvers","Grappling, shoving, and special combat","🤼",
"Grab, push, and handle less common fighting situations.",
"Grapples and shoves replace an attack and use a contest. Many special situations change movement or position without dealing damage.",
"""
<h2>Grappling and shoving</h2>
<p>Use one attack from your Attack action. The target must be within reach and no more than one size larger than you.</p>
<ul>
<li><b>Grapple:</b> you need a free hand. Roll Strength (Athletics) against the target's Strength (Athletics) or Dexterity (Acrobatics), whichever the target chooses. If you win, the target is grappled and its speed becomes 0.</li>
<li><b>Escape:</b> the grappled creature uses an action for a Strength (Athletics) or Dexterity (Acrobatics) contest against your Strength (Athletics). You can let go at any time without using an action.</li>
<li><b>Drag:</b> moving a grappled creature halves your speed unless it's at least two sizes smaller than you.</li>
<li><b>Shove:</b> use the same contest. If you win, either knock the target prone or push it 5 feet away.</li>
</ul>
<h2>Moving around creatures</h2>
<p>You can pass through a friendly creature's space, but normally can't pass through a hostile creature's space unless that creature is at least two sizes larger or smaller than you. Another creature's space is difficult terrain. You normally can't end your move in another creature's space.</p>
<p>Sizes from smallest to largest are Tiny, Small, Medium, Large, Huge, and Gargantuan. Squeezing through a space made for a creature one size smaller costs extra movement and gives disadvantage on attacks and Dexterity saves; attacks against the squeezing creature have advantage.</p>
<h2>Opportunity attacks</h2>
<p>You can make one melee attack as a reaction when a hostile creature you can see leaves your reach. The attack happens just before it leaves. Disengage, teleporting, and forced movement don't provoke this attack. A weapon with reach can still threaten a creature farther away.</p>
<h2>Flying, underwater, and mounted combat</h2>
<ul>
<li>If a flying creature is knocked prone or its speed becomes 0, it falls unless it can hover or is held up by magic.</li>
<li>Underwater melee attacks have disadvantage unless the attacker has a swimming speed or uses a suitable weapon such as a dagger, javelin, shortsword, spear, or trident.</li>
<li>Underwater ranged attacks automatically miss beyond normal range. Within normal range they have disadvantage, except for crossbows, nets, and thrown weapons such as javelins that work like spears.</li>
<li>Mounting or dismounting costs movement equal to half your speed. A controlled mount moves on your turn. An independent mount has its own initiative.</li>
</ul>
<p>A shove or grapple is a contest, not an attack roll, so a natural 20 doesn't automatically win it.</p>
""" + example("""<p>Pip tries to shove a medium twig guard. Pip rolls Athletics: 12 + 5 = 17. The guard chooses Acrobatics and rolls 14 + 1 = 15. Pip wins and knocks it prone. The guard is pushed? No: Pip chooses only one result, so the guard falls down in the same space.</p>""".replace(" The guard is pushed? No: Pip chooses only one result, so the guard falls down in the same space."," Pip can choose only one result, so the guard falls down where it stands.")) + """
""",
[
("Can Pip grapple a Huge creature without a special feature?", "No. Pip is Medium, so the largest normal target is Large."),
("A hero is pushed 10 feet away from an enemy by a spell. Does this cause an opportunity attack?", "No. Forced movement doesn't provoke an opportunity attack."),
])

page("expert-hazards","Falling, suffocation, and hazards","⛰️",
"Handle dangerous environments and broken objects.",
"Use fixed rules for falling and running out of breath. For traps and other hazards, tell players about clues and give them a fair chance to respond.",
"""
<h2>Falling</h2>
<p>A falling creature takes <b>1d6 bludgeoning damage per 10 feet</b>, up to <b>20d6</b>. It lands prone unless it avoids all the damage.</p>
<h2>Suffocating</h2>
<p>A creature can hold its breath for <b>1 + Constitution modifier minutes</b>, with a minimum of 30 seconds. When it runs out of breath or starts choking, it survives a number of rounds equal to its Constitution modifier, minimum one. Then, at the start of its next turn, it drops to 0 HP and is dying. It can't regain HP or become stable until it can breathe again.</p>
<h2>Traps</h2>
<p>A simple trap needs a <b>trigger</b>, a way to <b>notice</b> it, and an <b>effect</b>. You can use passive Perception to see whether heroes notice a hidden trap, or ask for an Investigation or Perception check when they search.</p>
<p>Let heroes disarm a trap with thieves' tools, avoid it, or trigger it safely from a distance. Set a DC based on difficulty. Show clues, such as a loose tile or a thin string, rather than relying only on hidden surprises.</p>
<h2>Other dangers</h2>
<ul>
<li><b>Poison:</b> often calls for a Constitution save and may cause the poisoned condition.</li>
<li><b>Disease:</b> can cause effects over hours or days. Explain symptoms and how heroes can recover.</li>
<li><b>Exhaustion:</b> comes from extreme conditions such as lack of food. Check <a href="dm-rules-conditions.html">Conditions</a>.</li>
<li><b>Objects:</b> the DM gives breakable objects an AC and HP. Objects automatically fail Strength and Dexterity saves and are immune to poison and psychic damage.</li>
</ul>
<p>For younger players, use gentler hazards: sticky foam that slows heroes down, or a harmless slide into a lower room.</p>
""" + example("""<p>Miso falls 20 feet from a tree. Roll 2d6 and get 3 and 2, totaling 5. Miso takes 5 damage and lands prone. Later, Pip, with Constitution +2, dives underwater. Pip can hold their breath for 3 minutes.</p>""") + """
""",
[
("What is the most falling damage dice a creature can take?", "20d6."),
("Which save usually resists poison?", "Constitution."),
])

page("expert-encounters","Encounter building and CR","⚖️",
"Estimate how difficult a fight will be before playing.",
"An encounter is a scene where the heroes face a challenge. Use Challenge Rating and XP as estimates, then adjust for your actual party.",
"""
<p><b>Challenge Rating (CR)</b> tells you roughly how dangerous a monster is. In the SRD, a well-rested party of four heroes should be able to defeat one monster whose CR equals their level without anyone dying.</p>
""" + table(["CR","XP","CR","XP"],[
["0","0 or 10","3","700"],["1/8","25","4","1,100"],["1/4","50","5","1,800"],
["1/2","100","6","2,300"],["1","200","7","2,900"],["2","450","8","3,900"],
]) + """
<h2>A more detailed estimate</h2>
<p>The following calculation is a standard method from the wider 2014 rules; the SRD itself lists monster XP but doesn't include these encounter-building tables. You can skip this method and use the <a href="monster-tricks.html">simple starter guide</a> for early games.</p>
<ol class="steps">
<li>For each hero, look up their thresholds below. Add the values for the whole party.</li>
<li>Add the XP of all monsters.</li>
<li>Multiply the monster total for a group, because many enemies get many turns.</li>
<li>Compare the adjusted number with the party's thresholds. Use the highest threshold it reaches.</li>
</ol>
""" + table(["Hero level","Easy","Medium","Hard","Deadly"],[
["1","25","50","75","100"],["2","50","100","150","200"],
["3","75","150","225","400"],["4","125","250","375","500"],
["5","250","500","750","1,100"],
]) + table(["Number of monsters","Multiplier"],[
["1","×1"],["2","×1½"],["3–6","×2"],["7–10","×2½"],["11–14","×3"],["15 or more","×4"],
]) + """
<p>For a party with fewer than three heroes, use the next higher multiplier. For six or more heroes, use the next lower one. For example, two monsters against two heroes use ×2 instead of ×1½.</p>
<p><b>Only award the original XP.</b> The multiplier is just for estimating difficulty.</p>
""" + example("""<p>Four level 1 heroes have thresholds of 100 easy, 200 medium, 300 hard, and 400 deadly. They meet three monsters worth 25 XP each: 75 XP. Three monsters multiply this by 2, giving 150. That's above 100 but below 200, so the fight is <b>easy</b>. The heroes share 75 XP afterward.</p><p>If they meet four monsters worth 50 XP each, the base total is 200 and the adjusted total is 400. That's <b>deadly</b>. This is why several enemies can be much more dangerous than they first appear.</p>""") + """
<h2>Adjust with good judgment</h2>
<ul>
<li>Make fights easier when heroes are low on HP or spells, especially at levels 1 and 2.</li>
<li>Terrain, surprise, flying enemies, and helpful NPCs all change difficulty.</li>
<li>Some powerful monsters have <b>legendary actions</b>: extra actions taken at the end of another creature's turn. They can take only one at a time.</li>
<li>Mix combat with puzzles, exploration, and conversations so the day doesn't become one long fight.</li>
</ul>
""",
[
("Three monsters are worth 50 XP each. What are the base and adjusted XP for a party of four?", "Base XP is 150. Adjusted XP is 150 × 2 = 300."),
("In that example, how much XP do the heroes receive?", "150 XP altogether, the base amount."),
])

page("expert-treasure","Treasure and magic items","💎",
"Reward heroes with useful and delightful finds.",
"Treasure can be money, keepsakes, or magic items. Give items that fit the party, and check whether a magic item needs attunement.",
"""
<p>Finding treasure is like opening a present. A small, funny item can be just as exciting as a powerful sword.</p>
<h2>Choosing treasure</h2>
<ul>
<li><b>Coins:</b> spend them on food, rooms, travel, and equipment.</li>
<li><b>Gems and art:</b> usually sell for their full value if the heroes find a buyer.</li>
<li><b>Ordinary equipment:</b> undamaged items usually sell for half their original price.</li>
<li><b>Magic items:</b> harder to buy or sell. Many ordinary shops won't have them.</li>
</ul>
<p>Let the players decide together who receives each item. Spread useful rewards around so every hero gets something.</p>
<h2>Magic item rarity</h2>
<p>From least to most rare: <b>common, uncommon, rare, very rare, legendary</b>. Artifacts are unique items at the heart of major stories. Start with common consumable items, such as healing potions, and introduce stronger items slowly.</p>
""" + table(["Example","What it does"],[
["Potion of Healing","Common. Drink as an action to regain 2d4 + 2 HP."],
["Potion of Greater Healing","Uncommon. Regain 4d4 + 4 HP."],
["+1 Weapon","Uncommon. Add 1 to attack rolls and damage rolls made with it."],
["Bag of Holding","Uncommon. Weighs 15 pounds and holds up to 500 pounds, within a space of 64 cubic feet. Taking something out uses an action."],
["Ring of Protection","Rare, requires attunement. Gain +1 to AC and saving throws."],
]) + """
<h2>Using magic items</h2>
<ul>
<li><b>Attunement</b> means spending time bonding with an item. It normally takes a short rest spent focusing on that item. A creature can be attuned to at most <b>three</b> magic items.</li>
<li>To attune, meet any requirements on the item, such as being a spellcaster.</li>
<li>Some items have <b>charges</b>. Track each use and when charges return, often at dawn.</li>
<li>A <b>spell scroll</b> usually works only if the spell is on the reader's class spell list.</li>
<li>A hero can discover an item's properties by focusing on it during a short rest, or by using the Identify spell. Cursed items may hide their curse.</li>
</ul>
""" + example("""<p>The party finds a Bottle of Moonlight: an original homemade item. Once per day, opening it fills the surrounding 20 feet with gentle light for one hour. It also helps the heroes find their way through a dark cave. The item doesn't need attunement because it's simple and doesn't make anyone much stronger.</p>""") + """
""",
[
("How many magic items can one hero normally be attuned to?", "Three."),
("A hero sells an undamaged ordinary sword that costs 15 gold pieces. About how much do they get?", "Half its price, or 7 gold pieces and 5 silver pieces."),
])

page("expert-conditions","Working with several conditions","🕸️",
"Handle overlapping conditions during a complicated turn.",
"Apply every condition a creature has, track when each one ends, and remember that advantage and disadvantage never stack.",
"""
<p>Keep the list of <a href="dm-rules-conditions.html">all fifteen conditions</a> nearby. This lesson shows how to combine them in play.</p>
<ol class="steps">
<li>Read the effect that caused each condition.</li>
<li>Write both the condition and its ending time next to the creature's name.</li>
<li>Check for included conditions. Paralyzed, petrified, stunned, and unconscious all include incapacitated.</li>
<li>Before each roll, collect every reason for advantage or disadvantage. Then roll only once in the appropriate way.</li>
<li>At the stated time, remove ended conditions or roll the allowed saving throw.</li>
</ol>
<h2>Similar conditions, different effects</h2>
<ul>
<li><b>Grappled</b> stops movement but doesn't itself make attacks harder.</li>
<li><b>Restrained</b> stops movement and makes the creature easier to hit.</li>
<li><b>Stunned</b> also stops actions and reactions.</li>
<li><b>Paralyzed</b> is like stunned, and an attack that hits from within 5 feet is a critical hit.</li>
</ul>
<p>Some creatures are <b>immune</b> to a condition. If a monster is immune to being charmed, a spell that charms it doesn't apply that condition.</p>
<p>If an effect says "until the end of your next turn," be careful about whose turn <b>your</b> refers to. Read it from the point of view used by that spell or feature.</p>
""" + example("""<p>Pip is poisoned and prone. Pip attacks Olli, who is lying down too. Pip's own poisoned and prone conditions give disadvantage. Pip is within 5 feet of Olli, so Olli being prone gives advantage. The result is one normal attack roll. Pip needs half of their speed, 15 feet, to stand up and end prone.</p>""") + """
""",
[
("A restrained creature makes a Dexterity save. What happens?", "The save has disadvantage."),
("Which also makes a creature incapacitated: grappled or stunned?", "Stunned."),
])

page("expert-tiers","Tiers of play","🏰",
"See how adventures change from level 1 to level 20.",
"Heroes grow from local helpers into legendary champions. Match the size of the story and the dangers to what the heroes can do.",
"""
<p>A <b>tier of play</b> is a range of levels, like moving from picture books to chapter books and then to long novels. These four stages are a common way to organize the wider 2014 game.</p>
""" + table(["Levels","What adventures feel like","Example"],[
["1–4","Local heroes. Small dangers can be serious, and heroes are learning what they can do.","Save a village festival."],
["5–10","Experienced heroes. Many gain Extra Attack or level 3 spells at level 5.","Protect a whole region from a magical storm."],
["11–16","Heroes tackle threats that affect kingdoms or entire worlds.","Stop a portal from swallowing several cities."],
["17–20","Legendary heroes face the greatest dangers and can change reality with powerful magic.","Restore balance between magical worlds."],
]) + """
<h2>Planning across tiers</h2>
<ul>
<li>At low levels, give clear goals and safe places to rest.</li>
<li>At middle levels, remember that heroes can solve travel and obstacles with magic, such as flight or teleportation.</li>
<li>At high levels, use several kinds of challenges and let heroes' choices affect many people.</li>
<li>Before each session, check for new abilities. You don't need to memorize every feature in advance.</li>
</ul>
<p>Proficiency increases every four levels: +2, +3, +4, +5, and +6. Many damaging cantrips also become stronger at character levels 5, 11, and 17.</p>
""" + example("""<p>At level 1, the heroes saved Moonberry's lantern. At level 5, they discover that other villages are losing their moonlight. At level 11, they travel to a magical sky kingdom to learn why. At level 17, they help repair the magic that keeps the moon shining. You can also end a happy campaign after any tier.</p>""") + """
""",
[
("At what level do many martial classes gain Extra Attack and many full casters gain level 3 spells?", "Level 5."),
("Do you have to play all the way to level 20?", "No. A campaign can finish whenever the group reaches a satisfying ending."),
])

page("expert-edge-cases","Common mix-ups and edge cases","🔎",
"Avoid frequent mistakes and make consistent decisions.",
"Use specific rules over general rules. When two effects still leave a question, make a fair ruling, explain it, and stay consistent.",
"""
""" + table(["Common mix-up","Correct rule"],[
["A natural 20 succeeds at anything.","Only attack rolls automatically hit on a natural 20. Death saves have a separate natural 20 effect."],
["Everyone gets a bonus action.","You need a feature or spell that gives you one."],
["You can move only before your action.","You can split movement before and after actions."],
["Critical hits double all damage.","Double the damage dice, not fixed bonuses."],
["Two advantages mean three dice.","Multiple advantages still use two dice."],
["Healing can raise HP above maximum.","Healing stops at maximum HP."],
["Every spell needs an attack roll.","Some spells require saving throws, and some work automatically."],
["Disengage lets you leave without any consequences forever.","It protects only your movement for the rest of that turn."],
["A monster and a hero always use the same rules at 0 HP.","Most monsters are defeated immediately; player heroes usually make death saves."],
["You can concentrate on two spells if they're different.","A creature can concentrate on only one spell at a time."],
]) + """
<h2>Resolve an unusual situation</h2>
<ol class="steps">
<li><b>Clarify the goal.</b> Ask what the player wants their hero to accomplish.</li>
<li><b>Look for a specific rule.</b> Check the spell, feature, item, or condition involved.</li>
<li><b>Apply general rules</b> for anything the specific rule doesn't change.</li>
<li><b>If there's still no rule,</b> choose the closest fair comparison, often a check with advantage or disadvantage.</li>
<li><b>Explain before rolling.</b> Tell the player the likely outcomes.</li>
<li><b>Record your decision</b> and revisit it after the game if needed.</li>
</ol>
<p>Round down whenever you divide, unless a specific rule tells you to round up or handle it differently.</p>
""" + example("""<p>Miso wants to use Mage Hand to pull a lever while Pip holds a door shut. You check the spell: the hand can manipulate objects weighing up to 10 pounds. Pulling a small lever fits, so you allow Miso to use her action to do it. If she wanted the hand to attack a guard, you would say no, because the spell specifically says it can't attack.</p>""") + """
""",
[
("A general rule and a specific spell disagree. Which do you use?", "The specific spell."),
("What is 7 divided by 2 under the normal rounding rule?", "3, rounding down."),
])

SECTIONS = [
 ("Advanced characters and magic", ["expert-multiclass","expert-spells"]),
 ("Advanced combat and the environment", ["expert-combat","expert-maneuvers","expert-hazards","expert-conditions"]),
 ("Advanced Dungeon Master skills", ["expert-encounters","expert-treasure","expert-tiers","expert-edge-cases"]),
]
