from content.part1 import add

fields = [
("Hero basics", [("name","Hero's name"),("race","Race or species"),("class","Class"),("level","Level")]),
("Hero numbers", [("hp","Maximum HP"),("ac","Armor Class"),("speed","Speed")]),
("Abilities: write the score and modifier", [("str","Strength"),("dex","Dexterity"),("con","Constitution"),("int","Intelligence"),("wis","Wisdom"),("cha","Charisma")]),
]
form = '<form id="character-form" class="character-form" autocomplete="off">'
for title, group in fields:
    form += f'<h2>{title}</h2><div class="form-grid">'
    for key, label in group:
        form += f'<label>{label}<input name="{key}" type="text" maxlength="80"></label>'
    form += "</div>"
form += '<h2>Skills, gear, and story</h2>'
for key, label in [("skills","Practiced skills"),("attacks","Attacks and special abilities"),("spells","Spells and spell slots"),("equipment","Equipment"),("about","Background, personality, and favorite things")]:
    form += f'<label>{label}<textarea name="{key}" rows="2"></textarea></label>'
form += "</form>"

add("character-sheet", "Make your own character sheet", "📝",
"Fill in a simple hero sheet or print a blank one.",
"Write your hero's details here, or print a blank sheet and use a pencil. Check the character pages if you need help with any number.",
'<p class="noprint">Anything you type is saved only in this browser. Nothing is sent anywhere. You will need to work out the numbers yourself.</p>'
+ form +
'<div class="button-row noprint"><button class="btn" type="button" data-print>Print this sheet</button><button class="btn secondary" type="button" id="clear-sheet">Clear sheet</button></div><p id="sheet-status" class="small noprint" role="status"></p>',
"Play")

add("glossary", "Glossary", "📚",
"Look up any D&D word.",
"Forgot what a word means? Find it below in alphabetical order. Follow its link to read the lesson that explains it.",
"""
<div class="search noprint">
<label for="glossary-search">Find a word</label>
<input id="glossary-search" type="search" placeholder="Try dice, HP, or magic…" autocomplete="off">
<p id="glossary-status" class="small" role="status"></p>
</div>
<dl class="glossary">
<div class="term" id="ability-check"><dt>Ability check</dt><dd>A d20 roll, plus a modifier, to see if your hero manages something tricky. <a href="your-turn-and-checks.html" aria-label="Learn more about Ability check">Learn more</a></dd></div>
<div class="term" id="ability-score"><dt>Ability score</dt><dd>One of six numbers describing your hero: Strength, Dexterity, Constitution, Intelligence, Wisdom, or Charisma. <a href="ability-scores.html" aria-label="Learn more about Ability score">Learn more</a></dd></div>
<div class="term" id="action"><dt>Action</dt><dd>The main thing your hero does on a combat turn, such as attacking or casting a spell. <a href="combat.html" aria-label="Learn more about Action">Learn more</a></dd></div>
<div class="term" id="advantage"><dt>Advantage</dt><dd>Roll two d20s and use the higher result. <a href="your-turn-and-checks.html" aria-label="Learn more about Advantage">Learn more</a></dd></div>
<div class="term" id="armor"><dt>Armor</dt><dd>Protective clothing that makes a hero harder to hit. <a href="ability-scores.html" aria-label="Learn more about Armor">Learn more</a></dd></div>
<div class="term" id="armor-class-ac"><dt>Armor Class (AC)</dt><dd>The number an attack roll must meet or beat to hit. <a href="ability-scores.html" aria-label="Learn more about Armor Class (AC)">Learn more</a></dd></div>
<div class="term" id="attack-roll"><dt>Attack roll</dt><dd>A d20 roll to see whether an attack hits. <a href="combat.html" aria-label="Learn more about Attack roll">Learn more</a></dd></div>
<div class="term" id="background"><dt>Background</dt><dd>What your hero did before becoming an adventurer. <a href="making-a-character.html" aria-label="Learn more about Background">Learn more</a></dd></div>
<div class="term" id="bonus-action"><dt>Bonus action</dt><dd>An extra action available only when a spell or ability allows it. You can take one per turn. <a href="combat.html" aria-label="Learn more about Bonus action">Learn more</a></dd></div>
<div class="term" id="campaign"><dt>Campaign</dt><dd>A long story played over many sessions. <a href="what-is-dnd.html" aria-label="Learn more about Campaign">Learn more</a></dd></div>
<div class="term" id="cantrip"><dt>Cantrip</dt><dd>A simple spell you can cast without using a spell slot. <a href="spells.html" aria-label="Learn more about Cantrip">Learn more</a></dd></div>
<div class="term" id="cast"><dt>Cast</dt><dd>To use a spell. <a href="spells.html" aria-label="Learn more about Cast">Learn more</a></dd></div>
<div class="term" id="character"><dt>Character</dt><dd>The pretend hero a player controls. <a href="what-is-dnd.html" aria-label="Learn more about Character">Learn more</a></dd></div>
<div class="term" id="character-sheet"><dt>Character sheet</dt><dd>The page that records a character's details and numbers. <a href="character-sheet.html" aria-label="Learn more about Character sheet">Learn more</a></dd></div>
<div class="term" id="charisma-cha"><dt>Charisma (CHA)</dt><dd>The ability for talking with people, performing, and leading. <a href="ability-scores.html" aria-label="Learn more about Charisma (CHA)">Learn more</a></dd></div>
<div class="term" id="class"><dt>Class</dt><dd>A hero's adventure job, such as fighter, cleric, or wizard. <a href="making-a-character.html" aria-label="Learn more about Class">Learn more</a></dd></div>
<div class="term" id="combat"><dt>Combat</dt><dd>A pretend fight in which everyone takes turns in order. <a href="combat.html" aria-label="Learn more about Combat">Learn more</a></dd></div>
<div class="term" id="concentration"><dt>Concentration</dt><dd>Keeping your focus on a spell. You can concentrate on only one spell at a time. <a href="spells.html" aria-label="Learn more about Concentration">Learn more</a></dd></div>
<div class="term" id="constitution-con"><dt>Constitution (CON)</dt><dd>The ability for toughness and endurance. It helps determine hit points. <a href="ability-scores.html" aria-label="Learn more about Constitution (CON)">Learn more</a></dd></div>
<div class="term" id="critical-hit"><dt>Critical hit</dt><dd>An attack that automatically hits because the d20 shows 20. Roll twice as many damage dice. <a href="combat.html" aria-label="Learn more about Critical hit">Learn more</a></dd></div>
<div class="term" id="damage"><dt>Damage</dt><dd>The amount subtracted from a creature's hit points when it gets hurt. <a href="combat.html" aria-label="Learn more about Damage">Learn more</a></dd></div>
<div class="term" id="dash"><dt>Dash</dt><dd>An action that lets you move extra distance equal to your speed. <a href="combat.html" aria-label="Learn more about Dash">Learn more</a></dd></div>
<div class="term" id="death-saving-throw"><dt>Death saving throw</dt><dd>A roll made at the start of your turn when you have 0 hit points. <a href="healing-and-rest.html" aria-label="Learn more about Death saving throw">Learn more</a></dd></div>
<div class="term" id="dexterity-dex"><dt>Dexterity (DEX)</dt><dd>The ability for balance, sneaking, and quick movements. <a href="ability-scores.html" aria-label="Learn more about Dexterity (DEX)">Learn more</a></dd></div>
<div class="term" id="difficulty-class-dc"><dt>Difficulty Class (DC)</dt><dd>The target number for a check or saving throw. Meet it or beat it to succeed. <a href="your-turn-and-checks.html" aria-label="Learn more about Difficulty Class (DC)">Learn more</a></dd></div>
<div class="term" id="disadvantage"><dt>Disadvantage</dt><dd>Roll two d20s and use the lower result. <a href="your-turn-and-checks.html" aria-label="Learn more about Disadvantage">Learn more</a></dd></div>
<div class="term" id="disengage"><dt>Disengage</dt><dd>An action that lets you move away without giving enemies opportunity attacks that turn. <a href="combat.html" aria-label="Learn more about Disengage">Learn more</a></dd></div>
<div class="term" id="dungeon-master-dm"><dt>Dungeon Master (DM)</dt><dd>The storyteller and referee who describes the world and plays everyone the players meet. <a href="being-the-dm.html" aria-label="Learn more about Dungeon Master (DM)">Learn more</a></dd></div>
<div class="term" id="equipment"><dt>Equipment</dt><dd>The things a hero carries, also called gear. <a href="ability-scores.html" aria-label="Learn more about Equipment">Learn more</a></dd></div>
<div class="term" id="gold-pieces"><dt>Gold pieces</dt><dd>Gold coins used for money in many D&amp;D worlds. <a href="first-adventure-ending.html" aria-label="Learn more about Gold pieces">Learn more</a></dd></div>
<div class="term" id="help"><dt>Help</dt><dd>Assisting a friend, usually giving that friend advantage. <a href="your-turn-and-checks.html" aria-label="Learn more about Help">Learn more</a></dd></div>
<div class="term" id="hit-die"><dt>Hit Die</dt><dd>A die you can use during a short rest to regain hit points. <a href="healing-and-rest.html" aria-label="Learn more about Hit Die">Learn more</a></dd></div>
<div class="term" id="hit-points-hp"><dt>Hit points (HP)</dt><dd>A measure of how much hurt a hero can take, like hearts in a video game. <a href="ability-scores.html" aria-label="Learn more about Hit points (HP)">Learn more</a></dd></div>
<div class="term" id="house-rule"><dt>House rule</dt><dd>A rule change that a group agrees to use. <a href="healing-and-rest.html" aria-label="Learn more about House rule">Learn more</a></dd></div>
<div class="term" id="initiative"><dt>Initiative</dt><dd>The d20 roll, plus Dexterity modifier, that decides the order of turns in combat. <a href="combat.html" aria-label="Learn more about Initiative">Learn more</a></dd></div>
<div class="term" id="intelligence-int"><dt>Intelligence (INT)</dt><dd>The ability for learning, remembering facts, and solving puzzles. <a href="ability-scores.html" aria-label="Learn more about Intelligence (INT)">Learn more</a></dd></div>
<div class="term" id="level"><dt>Level</dt><dd>A number showing how experienced a hero is. New heroes usually start at level 1. <a href="making-a-character.html" aria-label="Learn more about Level">Learn more</a></dd></div>
<div class="term" id="long-rest"><dt>Long rest</dt><dd>At least eight hours of rest that restores all hit points and spell slots. <a href="healing-and-rest.html" aria-label="Learn more about Long rest">Learn more</a></dd></div>
<div class="term" id="melee"><dt>Melee</dt><dd>Close-up, such as an attack with a sword. <a href="combat.html" aria-label="Learn more about Melee">Learn more</a></dd></div>
<div class="term" id="modifier"><dt>Modifier</dt><dd>A number added to or subtracted from a dice roll. <a href="dice.html" aria-label="Learn more about Modifier">Learn more</a></dd></div>
<div class="term" id="natural-roll"><dt>Natural roll</dt><dd>The number shown on the die before any modifier is added. <a href="dice.html" aria-label="Learn more about Natural roll">Learn more</a></dd></div>
<div class="term" id="nonplayer-character-npc"><dt>Nonplayer character (NPC)</dt><dd>A person or creature in the story played by the DM. <a href="being-the-dm.html" aria-label="Learn more about Nonplayer character (NPC)">Learn more</a></dd></div>
<div class="term" id="one-shot"><dt>One-shot</dt><dd>An adventure meant to be finished in one session. <a href="what-is-dnd.html" aria-label="Learn more about One-shot">Learn more</a></dd></div>
<div class="term" id="opportunity-attack"><dt>Opportunity attack</dt><dd>A melee attack an enemy can make when you leave its reach. <a href="combat.html" aria-label="Learn more about Opportunity attack">Learn more</a></dd></div>
<div class="term" id="party"><dt>Party</dt><dd>The group of heroes who adventure together. <a href="what-is-dnd.html" aria-label="Learn more about Party">Learn more</a></dd></div>
<div class="term" id="proficiency-bonus"><dt>Proficiency bonus</dt><dd>An extra bonus for things your hero has trained in. It is +2 at levels 1–4. <a href="ability-scores.html" aria-label="Learn more about Proficiency bonus">Learn more</a></dd></div>
<div class="term" id="race"><dt>Race</dt><dd>The kind of being your hero is, such as human or elf. The 2024 rules call this species. <a href="making-a-character.html" aria-label="Learn more about Race">Learn more</a></dd></div>
<div class="term" id="range"><dt>Range</dt><dd>How far away a spell or attack can reach. <a href="spells.html" aria-label="Learn more about Range">Learn more</a></dd></div>
<div class="term" id="ranged"><dt>Ranged</dt><dd>Done from a distance, such as shooting a bow or throwing an axe. <a href="combat.html" aria-label="Learn more about Ranged">Learn more</a></dd></div>
<div class="term" id="reaction"><dt>Reaction</dt><dd>A quick response to something that happens. It returns at the start of your turn. <a href="combat.html" aria-label="Learn more about Reaction">Learn more</a></dd></div>
<div class="term" id="role-playing"><dt>Role-playing</dt><dd>Speaking and acting as your pretend character would. <a href="what-is-dnd.html" aria-label="Learn more about Role-playing">Learn more</a></dd></div>
<div class="term" id="round"><dt>Round</dt><dd>One set of combat turns in which everyone goes once, lasting about six seconds in the story. <a href="combat.html" aria-label="Learn more about Round">Learn more</a></dd></div>
<div class="term" id="saving-throw"><dt>Saving throw</dt><dd>A d20 roll to avoid or reduce danger. <a href="your-turn-and-checks.html" aria-label="Learn more about Saving throw">Learn more</a></dd></div>
<div class="term" id="session"><dt>Session</dt><dd>One time when a group sits down to play. <a href="what-is-dnd.html" aria-label="Learn more about Session">Learn more</a></dd></div>
<div class="term" id="short-rest"><dt>Short rest</dt><dd>At least one hour of rest during which heroes can use Hit Dice to heal. <a href="healing-and-rest.html" aria-label="Learn more about Short rest">Learn more</a></dd></div>
<div class="term" id="skill"><dt>Skill</dt><dd>A specific talent, such as Athletics or Perception, connected to an ability. <a href="ability-scores.html" aria-label="Learn more about Skill">Learn more</a></dd></div>
<div class="term" id="speed"><dt>Speed</dt><dd>How far a creature can move on its turn. <a href="ability-scores.html" aria-label="Learn more about Speed">Learn more</a></dd></div>
<div class="term" id="spell"><dt>Spell</dt><dd>A magical effect, such as creating light or healing someone. <a href="spells.html" aria-label="Learn more about Spell">Learn more</a></dd></div>
<div class="term" id="spell-level"><dt>Spell level</dt><dd>How powerful a spell is. This is separate from a hero's level. <a href="spells.html" aria-label="Learn more about Spell level">Learn more</a></dd></div>
<div class="term" id="spell-save-dc"><dt>Spell save DC</dt><dd>The number a target needs to roll to resist a spell. <a href="spells.html" aria-label="Learn more about Spell save DC">Learn more</a></dd></div>
<div class="term" id="spell-slot"><dt>Spell slot</dt><dd>A limited use of magic, like a ticket for casting a leveled spell. <a href="spells.html" aria-label="Learn more about Spell slot">Learn more</a></dd></div>
<div class="term" id="stable"><dt>Stable</dt><dd>At 0 hit points and unconscious, but no longer making death saving throws. <a href="healing-and-rest.html" aria-label="Learn more about Stable">Learn more</a></dd></div>
<div class="term" id="standard-array"><dt>Standard array</dt><dd>The set of ability scores 15, 14, 13, 12, 10, and 8, each assigned once. <a href="ability-scores.html" aria-label="Learn more about Standard array">Learn more</a></dd></div>
<div class="term" id="strength-str"><dt>Strength (STR)</dt><dd>The ability for lifting, pushing, and climbing. <a href="ability-scores.html" aria-label="Learn more about Strength (STR)">Learn more</a></dd></div>
<div class="term" id="wisdom-wis"><dt>Wisdom (WIS)</dt><dd>The ability for noticing things and using good sense. <a href="ability-scores.html" aria-label="Learn more about Wisdom (WIS)">Learn more</a></dd></div>
</dl>
""", "Play")
