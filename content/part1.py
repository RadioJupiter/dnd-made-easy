PAGES = []

def add(slug, title, icon, blurb, summary, body, group="Learn"):
    PAGES.append(dict(slug=slug, title=title, icon=icon, blurb=blurb, summary=summary, body=body, group=group))

add("what-is-dnd", "What is D&D?", "🐉",
"A game where you make up a story together.",
"Dungeons &amp; Dragons (D&amp;D) is a pretend-play game. You play a hero, one person tells the story, and dice decide what happens when something is uncertain.",
"""
<p>Imagine playing pretend at recess. One friend says, "Let's save the puppy stuck in the castle!" Everyone decides who they are and what they do. D&amp;D is like that, but with a few rules that make it fair and exciting.</p>
<p>No one has to win or lose. The goal is to have fun and see how your story turns out.</p>

<h2>Who plays?</h2>
<ul>
<li><strong>Players</strong> each control one <strong>character</strong>, which is their pretend hero. A group of heroes working together is called a <strong>party</strong>.</li>
<li>One person is the <strong>Dungeon Master</strong>, or <strong>DM</strong>. The DM is both the storyteller and the referee. Like a storyteller, the DM describes the world and speaks for everyone you meet. Like a referee, the DM decides which rules to use.</li>
</ul>

<h2>How the game goes</h2>
<div class="dialogue">
<p><b>DM:</b> You reach a little bridge. A giant duck is sitting in the middle, guarding a basket.</p>
<p><b>Player:</b> I wave and ask the duck if it wants some bread.</p>
<p><b>DM:</b> The duck perks up. Roll a die to see how friendly your approach is!</p>
</div>
<p>That's the whole game in a circle: the DM describes a scene, you say what your character does, and the DM tells you what happens. You only roll dice when the result could go either way. Walking down a safe road doesn't need a roll.</p>
<p>Speaking or acting as your character would is called <strong>role-playing</strong>. It's like being in a play, except you get to invent your lines.</p>

<h2>How long does a story last?</h2>
<p>One time sitting down to play is a <strong>session</strong>. A story you finish in one session is a <strong>one-shot</strong>. A longer story that continues over many sessions is a <strong>campaign</strong>, like seasons of a TV show.</p>
<p>This guide teaches the basics of the original fifth edition of D&amp;D, often called <strong>5e</strong>, from 2014. A newer 2024 version changed some rules and words, but most of these ideas still apply.</p>
""")

add("what-you-need", "What you need", "🎒",
"The few things to gather before you play.",
"You need two or more people, some dice, and a pencil and paper for each player. You don't need to buy a game board.",
"""
<ul class="checklist">
<li><strong>People.</strong> One DM and one or more players. Three to five people is a nice size, but two people can play too.</li>
<li><strong>Dice.</strong> D&amp;D uses dice with different numbers of sides. You can share one set or use the <a href="dice.html#roller">dice roller on this site</a>.</li>
<li><strong>A pencil with an eraser.</strong> You'll change numbers as you play.</li>
<li><strong>A character sheet.</strong> This is a page where a player writes down who their hero is, what their hero is good at, and what their hero carries. It's like a sports team card you fill in yourself. You can use our <a href="character-sheet.html">printable character sheet</a>.</li>
</ul>

<h2>Nice to have, but not needed</h2>
<ul>
<li>Coins, buttons, or small toys to show where each hero is standing.</li>
<li>A sheet of paper for the DM to sketch a simple map.</li>
<li>Snacks! A good adventure needs fuel.</li>
</ul>

<h2>Before you start, agree on a few things</h2>
<p>Talk about what everyone wants: funny, exciting, or a little spooky. Anyone can say "pause" if something in the story makes them uncomfortable. The DM will then change the story or skip that part.</p>

<div class="tip"><b>Try this:</b> Want to play right now? Use the ready-made heroes on the <a href="sample-character.html">sample character page</a>, then jump to <a href="first-adventure.html">your first adventure</a>.</div>
""")

add("dice", "Dice", "🎲",
"What all those funny-shaped dice are for.",
"A die is like a coin flip with more sides. The number after the letter d tells you how many sides the die has. You'll roll the 20-sided die, the d20, most of all.",
"""
<p>Die means one; dice means more than one. Flipping a coin gives you 1 of 2 results. Rolling a die gives you 1 of many. Each number has an equal chance of landing on top.</p>

<div class="dice-grid">
<div><span class="die">d4</span><p>4 sides: 1 to 4</p></div>
<div><span class="die">d6</span><p>6 sides: 1 to 6, like a regular board-game die</p></div>
<div><span class="die">d8</span><p>8 sides: 1 to 8</p></div>
<div><span class="die">d10</span><p>10 sides: 1 to 10 (the 0 usually means 10)</p></div>
<div><span class="die">d12</span><p>12 sides: 1 to 12</p></div>
<div><span class="die">d20</span><p>20 sides: 1 to 20. Use it to see if you succeed.</p></div>
</div>
<p>A full set also includes a second ten-sided die marked 00 to 90. Together, the two ten-sided dice can roll a number from 1 to 100, called a <strong>d100</strong>. You won't need it for your first game.</p>

<h2>Reading dice codes</h2>
<p>Sometimes the game writes a roll as a short code, like <strong>2d6 + 3</strong>.</p>
<ul>
<li>The first number, <strong>2</strong>, says how many dice to roll.</li>
<li><strong>d6</strong> says which kind of die.</li>
<li><strong>+ 3</strong> says to add 3 to the answer.</li>
</ul>
<p>If you roll a 4 and a 2, then 4 + 2 + 3 = <strong>9</strong>. If there's no first number, like in <strong>d20</strong>, roll just one die.</p>
<p>A number you add to or subtract from a roll is called a <strong>modifier</strong>. If your modifier is −1, take away 1. For example, rolling 7 with a −1 modifier gives you 6.</p>
<p>The number that actually lands on the die, before adding anything, is your <strong>natural roll</strong>. A "natural 20" means the d20 itself showed 20.</p>

<section class="roller" id="roller" aria-labelledby="roller-title">
<h2 id="roller-title">Roll some dice</h2>
<noscript><p>The dice roller needs JavaScript turned on. You can also roll real dice.</p></noscript>
<form id="dice-form">
<fieldset>
<legend>Pick a die</legend>
<div class="die-choices">
<label><input type="radio" name="sides" value="4"><span>d4</span></label>
<label><input type="radio" name="sides" value="6"><span>d6</span></label>
<label><input type="radio" name="sides" value="8"><span>d8</span></label>
<label><input type="radio" name="sides" value="10"><span>d10</span></label>
<label><input type="radio" name="sides" value="12"><span>d12</span></label>
<label><input type="radio" name="sides" value="20" checked><span>d20</span></label>
<label><input type="radio" name="sides" value="100"><span>d100</span></label>
</div>
</fieldset>
<div class="fields">
<label>How many dice?
<input id="count" type="number" min="1" max="10" step="1" value="1" required>
</label>
<label>Add or subtract
<input id="modifier" type="number" min="-20" max="20" step="1" value="0" required>
</label>
<label>Kind of d20 roll
<select id="mode">
<option value="normal">Normal</option>
<option value="advantage">Advantage: keep the higher</option>
<option value="disadvantage">Disadvantage: keep the lower</option>
</select>
</label>
</div>
<p id="mode-help" class="small">Advantage and disadvantage are explained in <a href="your-turn-and-checks.html#advantage">Your turn and checks</a>.</p>
<button class="btn" type="submit">Roll!</button>
</form>
<div id="roll-result" class="roll-result" aria-live="polite" aria-atomic="true">
<p class="small">Pick your dice and press Roll.</p>
</div>
<div id="history-wrap" hidden>
<h3>Earlier rolls</h3>
<ol id="history"></ol>
<button class="btn secondary" id="clear-history" type="button">Clear earlier rolls</button>
</div>
</section>
""")

add("making-a-character", "Making a character", "🧙",
"Decide who your hero is, step by step.",
"Pick a name, choose what kind of being your hero is, and choose their adventure job. Then add their numbers and pack their backpack.",
"""
<p>Start every new hero at <strong>level</strong> 1. A level shows how experienced your hero is, like grades in school. After enough adventures, your hero <strong>levels up</strong> and gets stronger or learns something new.</p>

<ol class="steps">
<li><strong>Think of an idea and a name.</strong><br>What sounds fun? A brave baker? A shy wizard who loves stars? Our example is Pip Maple, a cheerful helper at their family's bakery. Pip wants to see the world and meet new animals.</li>
<li><strong>Choose their kind of being.</strong><br>In this edition, that's called a <strong>race</strong>. The 2024 version calls it a <strong>species</strong>. Choose one from the list below.</li>
<li><strong>Choose their class.</strong><br>A <strong>class</strong> is your hero's adventure job, like being the goalie or the striker on a soccer team. It decides what your hero can do.</li>
<li><strong>Choose their background.</strong><br>A <strong>background</strong> tells what your hero did before adventuring, such as helping at a temple or working at a farm.</li>
<li><strong>Add their numbers and gear.</strong><br>These show what your hero is good at, how tough they are, and what they carry. The next page, <a href="ability-scores.html">Ability scores and hero numbers</a>, walks you through it.</li>
<li><strong>Give them a personality.</strong><br>Pick one thing they love, one thing that worries them a little, and why they help others. Pip loves warm bread, worries about getting muddy, and helps anyone who is hungry.</li>
</ol>

<h2>A few kinds of heroes</h2>
<ul>
<li><strong>Human:</strong> people like us. In the 2014 rules, a human gets a small boost to every ability score (the numbers on the next page).</li>
<li><strong>Elf:</strong> a magical being with pointed ears. Elves can see in dim light and in darkness better than humans can.</li>
<li><strong>Dwarf:</strong> a shorter, sturdy being, often raised in mountain homes.</li>
<li><strong>Halfling:</strong> a small, quick, lucky being, about three feet tall.</li>
</ul>
<p>Each kind has its own special abilities. For a first game, you can pick the one you like and ask the DM to help with the special rules.</p>

<h2>A few easy classes</h2>
<div class="table-wrap"><table>
<thead><tr><th>Class</th><th>What they do</th></tr></thead>
<tbody>
<tr><td><b>Fighter</b></td><td>Protects friends and is great with weapons and armor.</td></tr>
<tr><td><b>Rogue</b></td><td>Sneaks quietly, opens locks, and solves tricky problems.</td></tr>
<tr><td><b>Cleric</b></td><td>Uses magic from a god to heal and protect others.</td></tr>
<tr><td><b>Wizard</b></td><td>Learns magic from books and practices many kinds of spells.</td></tr>
<tr><td><b>Druid</b></td><td>Uses nature magic and cares about animals and plants.</td></tr>
<tr><td><b>Bard</b></td><td>Makes music or tells stories to inspire friends, and uses magic too.</td></tr>
</tbody></table></div>
<p>A <strong>spell</strong> is a magical trick with a specific effect, like making a rock glow or healing a hurt friend.</p>
<div class="tip"><b>Tip:</b> Any kind of hero can have any class. Choose what sounds fun!</div>
""")

add("ability-scores", "Ability scores and hero numbers", "⭐",
"Work out what your hero is good at.",
"Give your hero six ability scores. Then use those numbers to find their hit points, which show how much they can take, and their Armor Class, which shows how hard they are to hit.",
"""
<p><strong>Ability scores</strong> describe what your hero is good at. They're like the difference between being great at math, fast at running, or good at making friends. Every hero has the same six kinds:</p>
<div class="table-wrap"><table>
<thead><tr><th>Ability</th><th>What it's for</th><th>Pip, a fighter, picks…</th></tr></thead>
<tbody>
<tr><td><b>Strength</b> (STR)</td><td>Lifting, pushing, climbing</td><td>15</td></tr>
<tr><td><b>Dexterity</b> (DEX)</td><td>Balance, sneaking, quick hands</td><td>12</td></tr>
<tr><td><b>Constitution</b> (CON)</td><td>Toughness and endurance</td><td>14</td></tr>
<tr><td><b>Intelligence</b> (INT)</td><td>Learning, remembering facts, puzzles</td><td>8</td></tr>
<tr><td><b>Wisdom</b> (WIS)</td><td>Noticing things, listening, using good sense</td><td>13</td></tr>
<tr><td><b>Charisma</b> (CHA)</td><td>Talking with people, performing, leading</td><td>10</td></tr>
</tbody></table></div>
<p>The three letters in parentheses are short ways to write each ability.</p>

<h2>Step 1: Hand out six numbers</h2>
<p>Use these six numbers once each: <strong>15, 14, 13, 12, 10, 8</strong>. This set is called the <strong>standard array</strong>. Put your biggest number in the ability your class uses most. A fighter likes Strength, a rogue likes Dexterity, a wizard likes Intelligence, and a cleric or druid likes Wisdom. A bard likes Charisma.</p>
<p>Next, add any increases from your hero's race. Pip is human, so each of Pip's scores goes up by 1. Pip's Strength becomes 16.</p>

<h2>Step 2: Find the modifier</h2>
<p>When you roll, you don't add the whole ability score. You add a smaller modifier:</p>
<div class="table-wrap"><table class="center">
<thead><tr><th>Score</th><th>8–9</th><th>10–11</th><th>12–13</th><th>14–15</th><th>16–17</th><th>18–19</th><th>20</th></tr></thead>
<tbody><tr><th>Modifier</th><td>−1</td><td>0</td><td>+1</td><td>+2</td><td>+3</td><td>+4</td><td>+5</td></tr></tbody>
</table></div>
<p>Pip's Strength of 16 gives a modifier of +3.</p>

<h2>Step 3: Choose what you've practiced</h2>
<p><strong>Skills</strong> are particular things your hero can try, like Athletics (climbing and swimming) or Perception (noticing things). Each skill belongs to one ability.</p>
<p>If your hero has trained in a skill, they are <strong>proficient</strong> in it. Add a <strong>proficiency bonus</strong>, which is <strong>+2</strong> for levels 1 through 4. It's like the extra help you get from practicing the piano. Fighters choose two skills. Pip chooses Athletics and Animal Handling.</p>
<p>Pip's Athletics modifier is +3 (Strength) + 2 (training) = <strong>+5</strong>.</p>

<h2>Step 4: Find hit points</h2>
<p><strong>Hit points</strong>, or <strong>HP</strong>, are like the hearts in a video game. When your hero gets hurt, HP goes down. When your hero heals, HP goes up.</p>
<p>At level 1, start with your class's number and add your Constitution modifier:</p>
<ul>
<li>Fighter: 10</li>
<li>Cleric, druid, rogue, or bard: 8</li>
<li>Wizard: 6</li>
</ul>
<p>Pip's Constitution is 15, a +2 modifier. So Pip has 10 + 2 = <strong>12 HP</strong>.</p>

<h2>Step 5: Find Armor Class and speed</h2>
<p><strong>Armor Class</strong>, or <strong>AC</strong>, is how hard your hero is to hit. With no armor, AC is 10 + your Dexterity modifier. <strong>Armor</strong> is protective clothing, like a suit made of metal rings. A <strong>shield</strong> adds 2 to AC.</p>
<p>Pip wears chain mail (AC 16) and carries a shield (+2), so Pip's AC is <strong>18</strong>.</p>
<p><strong>Speed</strong> is how far your hero can move in one turn of a fight. Humans and elves usually have a speed of 30 feet. Dwarves and halflings have 25 feet. Thirty feet is about the length of two cars.</p>

<h2>Step 6: Pack a backpack</h2>
<p>Your <strong>equipment</strong>, or gear, is everything your hero carries. Each class starts with its own equipment. Pip gets armor, a sword, a shield, and a backpack with rope, food, and other travel supplies.</p>
<p>Write everything down, or <a href="character-sheet.html">print a blank character sheet</a>.</p>
""")

add("sample-character", "Meet Pip, a sample hero", "🍞",
"A ready-to-play hero you can use or change.",
"Pip Maple is a level 1 human fighter who helps at a bakery. You can copy Pip's sheet and play with it right away.",
"""
<section class="sheet" aria-label="Pip Maple's character sheet">
<div class="sheet-head"><span aria-hidden="true">🛡️</span><div><h2>Pip Maple</h2><p>Human fighter, level 1. Pip uses they/them.</p></div></div>
<div class="stats">
<div><b>12</b><span>Hit points</span></div>
<div><b>18</b><span>Armor Class</span></div>
<div><b>30 ft</b><span>Speed</span></div>
<div><b>+2</b><span>Proficiency bonus</span></div>
</div>
<div class="stats six">
<div><b>16</b><span>Strength<br>+3</span></div>
<div><b>13</b><span>Dexterity<br>+1</span></div>
<div><b>15</b><span>Constitution<br>+2</span></div>
<div><b>9</b><span>Intelligence<br>−1</span></div>
<div><b>14</b><span>Wisdom<br>+2</span></div>
<div><b>11</b><span>Charisma<br>0</span></div>
</div>
<h3>Practiced skills</h3>
<ul>
<li><b>Athletics +5:</b> climbing, jumping, swimming, lifting.</li>
<li><b>Animal Handling +4:</b> calming animals (+2 Wisdom + 2 proficiency).</li>
</ul>
<h3>In a fight</h3>
<ul>
<li><b>Longsword:</b> roll d20 + 5 to hit (+3 Strength + 2 proficiency). If it hits, roll 1d8 + 5 for <strong>damage</strong>, the number of HP the other side loses.</li>
<li><b>Handaxes:</b> Pip has two. Pip can throw one up to 20 feet normally and roll d20 + 5 to hit. A hit does 1d6 + 3 damage.</li>
<li><b>Second Wind:</b> once between rests, Pip can catch their breath and get back 1d10 + 1 HP. This uses a quick extra move called a <strong>bonus action</strong>, which you'll learn about on the <a href="combat.html">combat page</a>.</li>
</ul>
<h3>Backpack</h3>
<p>Chain mail, shield, longsword, two handaxes, backpack, 50 feet of rope, bedroll, ten torches, a tinderbox for starting fires, ten days of food, a water bottle, and a mess kit for eating. Pip also carries their grandmother's wooden spoon, which doesn't add any game bonuses.</p>
<h3>About Pip</h3>
<p>Pip grew up helping at the Maple family bakery. Pip is kind, loves stars, and gives every animal a nickname. Pip wants to bring fresh bread to everyone they meet.</p>
</section>

<details>
<summary>Where do Pip's numbers come from?</summary>
<p>Pip uses the scores from the previous page, with +1 to each for being human. Their AC is 16 from chain mail + 2 from the shield.</p>
<p>At level 1, fighters choose a <strong>fighting style</strong>, a favorite way to fight. Pip chose Dueling: when using one close-up weapon in one hand and no other weapon, Pip adds 2 to damage. That's why the longsword does 1d8 + 3 + 2. The handaxes are thrown, so they don't get that extra 2.</p>
<p>The full game gives every background its own bonuses. To keep things simple, Pip's bakery-helper background only adds story details and the wooden spoon. You can add a full background later.</p>
</details>

<h2>Change Pip to make them yours</h2>
<p>Give Pip a new name, a new favorite food, or a different dream. It's okay to keep all the numbers the same.</p>
<button class="btn secondary noprint" type="button" data-print>Print this page</button>
<h2>Need more heroes?</h2>
<p>Two magic-using friends are ready on the <a href="more-heroes.html">more starter heroes</a> page. If you haven't played before, learn about <a href="your-turn-and-checks.html">your turn and checks</a> first.</p>
""")

add("more-heroes", "More starter heroes", "✨",
"Two extra ready-made heroes for friends or siblings.",
"Miso and Clover are two more level 1 heroes. Miso knows wizard magic, and Clover is a healer. Use them alongside Pip.",
"""
<p>These are simplified starter heroes. They leave out some bonus features so there's less to remember. Spell names are explained on the <a href="spells.html">spells page</a>. A <strong>spell slot</strong> is like a ticket: use one to cast a bigger spell, and get your tickets back after a long night's rest.</p>

<section class="sheet">
<h2>Miso, the stargazing wizard 🔭</h2>
<p>Miso is a human who builds little telescopes out of cardboard tubes. Miso uses she/her.</p>
<div class="stats">
<div><b>8</b><span>Hit points</span></div>
<div><b>12</b><span>Armor Class</span></div>
<div><b>30 ft</b><span>Speed</span></div>
<div><b>+2</b><span>Proficiency bonus</span></div>
</div>
<p><b>Ability modifiers:</b> Strength −1, Dexterity +2, Constitution +2, Intelligence +3, Wisdom +1, Charisma 0.</p>
<p><b>Practiced skills:</b> Investigation +5 (searching carefully) and Arcana +5 (knowing about magic).</p>
<ul>
<li><b>Spells Miso can cast anytime:</b> Light, Mage Hand, and Fire Bolt. Fire Bolt hits with d20 + 5 and does 1d10 fire damage.</li>
<li><b>Spell slots:</b> two. Miso can use them for Magic Missile.</li>
<li><b>Close-up weapon:</b> quarterstaff (a long wooden staff), d20 + 1 to hit, 1d6 − 1 damage when held in one hand.</li>
<li><b>Backpack:</b> spellbook, a pouch of magic ingredients, scholar's pack, and a cardboard telescope.</li>
</ul>
</section>

<section class="sheet">
<h2>Clover, the friendly cleric 🍀</h2>
<p>Clover is a human who sings to the garden plants at a small temple. Clover uses he/him.</p>
<div class="stats">
<div><b>10</b><span>Hit points</span></div>
<div><b>18</b><span>Armor Class</span></div>
<div><b>30 ft</b><span>Speed</span></div>
<div><b>+2</b><span>Proficiency bonus</span></div>
</div>
<p><b>Ability modifiers:</b> Strength +1, Dexterity +2, Constitution +2, Intelligence 0, Wisdom +3, Charisma −1.</p>
<p><b>Practiced skills:</b> Insight +5 (telling how someone feels) and Medicine +5 (caring for hurt people).</p>
<ul>
<li><b>Spells Clover can cast anytime:</b> Light and Sacred Flame. With Sacred Flame, the other creature rolls d20 + its Dexterity modifier. If it gets less than 13, it takes 1d8 damage from bright magic.</li>
<li><b>Spell slots:</b> two. Clover can use them for Cure Wounds or Healing Word, healing 1d8 + 3 or 1d4 + 3 HP.</li>
<li><b>Close-up weapon:</b> mace (a heavy club), d20 + 3 to hit, 1d6 + 1 damage.</li>
<li><b>Gear:</b> scale mail (AC 14, plus 2 for Dexterity), shield (+2), mace, explorer's pack, and a small leaf-shaped holy symbol.</li>
</ul>
</section>
<p>All three heroes start from the same standard array, with +1 to every score because they are human. If you only have one or two players, they can still play the first adventure.</p>
<button class="btn secondary noprint" type="button" data-print>Print this page</button>
""", "Play")
