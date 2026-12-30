from content.part1 import add

add("spells", "Spells basics", "🪄",
"A few simple spells and how to use them.",
"Cantrips are small spells you can cast as often as you like. Bigger spells usually use up a spell slot. Starting wizards and clerics have two spell slots.",
"""
<p>To <strong>cast</strong> a spell means to use it. Most spells take your action. Some take a bonus action instead.</p>

<h2>Two kinds of spells</h2>
<ul>
<li><strong>Cantrips</strong> are easy spells you can use again and again, like singing a song you know by heart.</li>
<li><strong>Leveled spells</strong> are stronger. Each has a <strong>spell level</strong>, starting at 1. A spell level is different from your hero's level: a level 1 wizard can cast level 1 spells.</li>
</ul>
<p>Spell slots work like tickets at a fair. Each leveled spell usually uses one ticket. You can cast the same spell again if you have another ticket. After a long rest, your slots come back. Using a higher-level slot often makes a spell stronger.</p>

<h2>Every spell has a reach</h2>
<p><strong>Range</strong> is how far away a spell can reach. "Touch" means you have to touch the target. Some spells need spoken words, hand movements, or a special object, like a wand. When you're starting out, your DM can help with those details.</p>

<h2>Cantrips to try</h2>
<div class="cards single">
<div class="card"><h3>Light 💡</h3><p>Touch an object, like a pebble, to make it glow in a color you choose for one hour. It's as handy as a flashlight.</p></div>
<div class="card"><h3>Mage Hand ✋</h3><p>Make a floating magic hand appear up to 30 feet away for up to one minute. Use your action to control it. It can open an unlocked door or carry up to 10 pounds. It can't attack.</p></div>
<div class="card"><h3>Fire Bolt 🔥</h3><p>A wizard sends a little flame up to 120 feet away. Make a ranged spell attack. A hit does 1d10 fire damage at levels 1–4.</p></div>
<div class="card"><h3>Sacred Flame 🌟</h3><p>A cleric calls bright magic down on a creature up to 60 feet away. The target makes a Dexterity saving throw or takes 1d8 damage at levels 1–4.</p></div>
</div>

<h2>Level 1 spells to try</h2>
<div class="cards single">
<div class="card"><h3>Magic Missile ✨</h3><p>A wizard creates three magic darts that hit automatically, up to 120 feet away. Each dart does 1d4 + 1 damage. Send them all at one creature or split them among several.</p></div>
<div class="card"><h3>Cure Wounds 💚</h3><p>A cleric touches a creature and heals it for 1d8 + the cleric's Wisdom modifier. This takes an action.</p></div>
<div class="card"><h3>Healing Word 🎵</h3><p>A cleric heals a creature they can see up to 60 feet away for 1d4 + the cleric's Wisdom modifier. This takes a bonus action.</p></div>
</div>
<p>Damaging cantrips get stronger when the caster reaches levels 5, 11, and 17. Wizards and clerics learn different sets of spells.</p>

<h2>How magic finds its target</h2>
<p>Some spells use a <strong>spell attack</strong>: d20 + your magic ability modifier + your proficiency bonus. Wizards use Intelligence for magic, clerics and druids use Wisdom, and bards use Charisma.</p>
<p>Other spells make the target roll a saving throw. Your <strong>spell save DC</strong> is the number the target needs: <strong>8 + your proficiency bonus + your magic ability modifier</strong>. For Clover, the cleric on the starter heroes page, that's 8 + 2 + 3 = 13.</p>

<details>
<summary>Two extra rules to save for later</summary>
<p><strong>Concentration:</strong> Some spells need you to keep focusing, like carefully carrying a full bowl of soup. You can concentrate on only one spell at a time. If you take damage, make a Constitution saving throw to keep it going. None of the example spells above needs concentration.</p>
<p><strong>Bonus-action spells:</strong> In the 2014 rules, if you cast a spell as a bonus action, the only other spell you can cast on that same turn is a cantrip that takes one action.</p>
</details>
""")

add("being-the-dm", "Being the DM", "🗺️",
"Run a fun game without planning everything.",
"As the DM, describe what's around the heroes, ask what they do, and decide what happens next. You don't need to know every rule. Keep the game friendly and fair.",
"""
<p>You describe the places and play every <strong>nonplayer character</strong>, or <strong>NPC</strong>. An NPC is anyone in the story who isn't controlled by a player.</p>

<h2>Plan only a little</h2>
<p>For a first session, write down:</p>
<ul>
<li><strong>A problem:</strong> a baby dragon is missing.</li>
<li><strong>Two or three places:</strong> a village, a forest path, and a cave.</li>
<li><strong>One or two NPCs:</strong> a worried shopkeeper and a chatty squirrel.</li>
<li><strong>A reward:</strong> a celebration, a new friend, or a small treasure.</li>
</ul>
<p>That's enough! You can also use the <a href="first-adventure.html">ready-made first adventure</a>.</p>

<h2>Lead the conversation</h2>
<p>Describe two or three details that people can see, hear, or smell. Then ask, <strong>"What do you want to do?"</strong></p>
<p>Players will think of things you didn't expect. That's a good sign. If their idea could work, let them try. When you're unsure about a rule, make a fair choice, keep playing, and look it up later.</p>

<h2>Decide when to roll</h2>
<p>Only ask for a roll when failing would change the story. If Pip wants to tie a shoe, Pip just does it. If Pip wants to jump over a rushing stream, ask for a check.</p>
<p>Don't hide your only important clue behind one roll. If everyone fails to find it, give them another way forward, maybe after they lose a little time.</p>

<h2>Make sure everyone gets a turn</h2>
<p>Ask quieter players, "What is your hero doing?" Include different kinds of challenges so the strong hero, the clever hero, and the friendly hero each get a moment to shine.</p>

<h2>Keep fights fun</h2>
<p>Start with a few weak opponents. If a fight gets too hard, an opponent can run away, ask to make friends, or get distracted. If it's too easy, that's fine too. Let the heroes enjoy their win.</p>
<p>Before you play, remind everyone that they can say "pause." At the end, ask each player what their favorite part was.</p>
<div class="tip"><b>For grown-ups:</b> Read aloud for younger kids, help with adding dice, and offer two or three choices if a child feels stuck. Kids can take turns being the DM, too.</div>
""")

add("first-adventure", "Your first adventure: The lost lantern", "🏮",
"A gentle one-shot for the DM to run.",
"Help the heroes find a missing lantern before the village star festival. This adventure takes about 30 to 45 minutes and works for one to four players. Only the DM should read ahead!",
"""
<p>This original one-shot is for level 1 heroes. Use Pip, Miso, and Clover, or your own heroes. Use this house rule: a hero who reaches 0 HP faints and wakes up with 1 HP when the scene ends safely.</p>

<h2>DM notes</h2>
<p>The village of Moonberry is getting ready for its star festival. Its big silver lantern is missing. A tiny dragon named <strong>Noodle</strong> borrowed it because Noodle was scared of the dark. Noodle is hiding in a cave with some creatures made of twigs.</p>
<p>Keep track of damage on scrap paper. At the start, give each hero a <strong>healing potion</strong>, a magic drink. Drinking it takes an action and restores 2d4 + 2 HP in the 2014 rules.</p>

<h2>Scene 1: The village square</h2>
<blockquote>Lanterns hang all around Moonberry's village square, but the biggest hook is empty. Mayor June waves you over. "Our silver star lantern is gone, and the festival starts tonight! Will you help?"</blockquote>
<p>Mayor June gives the heroes the healing potions. The heroes find glittery purple scales leading toward the forest. A hero who succeeds on a DC 10 Wisdom (Perception) check also notices tiny footprints and half a blueberry muffin. If nobody succeeds, the heroes can still follow the scales.</p>
<p>Let the players ask Mayor June questions. She remembers seeing a small purple tail near the lantern this morning.</p>

<h2>Scene 2: The babbling brook</h2>
<blockquote>The trail reaches a wide, shallow stream. A broken footbridge lies across it. On the other side, smoke curls out of a little cave in a hill.</blockquote>
<p>Ask the players how they want to cross. Allow any reasonable idea, such as:</p>
<ul>
<li>Jump across on stepping stones: DC 10 Dexterity check.</li>
<li>Lift the broken bridge back into place: DC 15 Strength check. A friend can Help.</li>
<li>Use rope to make a safer crossing: give advantage on the check, or let a careful plan succeed without a roll.</li>
</ul>
<p>If a hero fails, they splash into the water and get wet, but they're safe. A frog wearing a leaf hat giggles and points toward the cave.</p>
""")

add("first-adventure-ending", "Your first adventure: The cave", "🌟",
"Finish the adventure by helping a tiny dragon.",
"The heroes can calm the twig creatures or fight them. Inside the cave, a shy little dragon has the lantern. Find out why, and bring the lantern home.",
"""
<div class="tip"><b>DM only:</b> This page finishes <a href="first-adventure.html">The lost lantern</a>.</div>

<h2>Scene 3: The twig guards</h2>
<blockquote>Outside the cave stand some creatures made of twigs and moss. They wave their branches and squeak, "No visitors! Our friend needs quiet!"</blockquote>
<p>Use <strong>one twig guard per hero</strong>. These guards are original, simplified creatures made for this adventure.</p>
<div class="stats three">
<div><b>4</b><span>Hit points</span></div>
<div><b>11</b><span>Armor Class</span></div>
<div><b>+1</b><span>Initiative</span></div>
</div>
<p>Each guard has a speed of 30 feet and a Dexterity modifier of +1. On its turn, a guard can make a soft twig tap: d20 + 2 to hit, doing 2 damage if it hits. A guard that reaches 0 HP tumbles into a pile and can be put back together later.</p>

<h3>Peaceful ways through</h3>
<ul>
<li>Explain that the heroes only want to help: DC 10 Charisma check. Add the proficiency bonus if the hero is trained in Persuasion, the skill for convincing others.</li>
<li>Offer water or seeds for their moss: success without a roll if the guards believe the hero means well.</li>
<li>Sneak past: each sneaking hero makes a DC 10 Dexterity check, adding proficiency if trained in Stealth, the skill for moving unnoticed. If anyone fails, the guards notice and start talking, rather than fighting.</li>
</ul>
<p>If a fight starts, roll initiative. After two rounds, the guards offer to stop. They also offer to stop if the heroes say something kind. During a fight, trying an ability check like this takes an action.</p>
<p>If the heroes need to rest afterward, friendly guards will watch the entrance.</p>

<h2>Scene 4: Noodle's cave</h2>
<blockquote>Inside the cave, the silver lantern glows beside a nest of blankets. A tiny purple dragon peeks out. A low gate stands between you and the lantern. On the gate are three painted pictures: a sun, a cloud, and a moon.</blockquote>
<p>A stone beside the gate has a riddle:</p>
<blockquote>I can float across the sky,<br>and rain can fall from me.<br>What am I?</blockquote>
<p>The answer is <strong>a cloud</strong>. Pressing the cloud picture opens the gate. If the heroes get stuck, Noodle can sneeze toward the cloud as a hint. Miso's Mage Hand can also reach through the bars and lift the lantern, which weighs 5 pounds. Or a hero can lift the loose gate with a DC 15 Strength check.</p>

<h3>Talk to Noodle</h3>
<p>Noodle isn't mean. The little dragon is afraid of sleeping in the dark. The heroes can offer a solution, such as one of Pip's torches, a glowing pebble from Miso or Clover, or an invitation to the festival. A kind, sensible plan needs no roll. If a player wants to make a check to calm Noodle, use DC 10 and the modifier for Charisma or Wisdom (Animal Handling).</p>

<h2>The ending</h2>
<blockquote>That evening, Moonberry's silver lantern shines over the festival. Noodle dances under the stars with new friends. Mayor June gives each hero a star-shaped badge and a whole box of blueberry muffins.</blockquote>
<p>Give each hero 10 <strong>gold pieces</strong>: gold coins used for money in many D&amp;D worlds. The badge is a keepsake with no magic powers, unless your DM invents some for another adventure!</p>
<p>Ask everyone, "What was the funniest thing that happened?" If you want to continue, the DM can help the heroes level up to 2, and Noodle can invite them to meet the rest of Noodle's family.</p>
""")
