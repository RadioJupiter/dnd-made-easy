from content.helpers import *

RULES = [
("dm-rules-checks","Ability checks and DCs"),
("dm-rules-advantage","Advantage and disadvantage"),
("dm-rules-saves","Saving throws"),
("dm-rules-initiative","Initiative and turn order"),
("dm-rules-actions","Actions and movement"),
("dm-rules-attacks","Attack rolls and AC"),
("dm-rules-damage","Damage and HP"),
("dm-rules-zero","Dropping to 0 HP and death saves"),
("dm-rules-conditions","Conditions"),
("dm-rules-rest","Resting"),
("dm-rules-spells","Spellcasting basics"),
("dm-rules-leveling","XP and leveling"),
]
RUN = [
("dm-preparing","Preparing a session"),
("dm-running","Running the table"),
("dm-combat","Handling combat and pacing"),
("dm-fair-play","Keeping it fun and fair"),
("dm-improvising","Improvising"),
("dm-adventure","Building your own adventure"),
("dm-checklist","Beginner DM checklist"),
]

def links(items):
 return '<ol>' + ''.join(f'<li><a href="{a}.html">{b}</a></li>' for a,b in items) + '</ol>'

old = next(p for p in PAGES if p["slug"] == "being-the-dm")
old.update(
title="What a Dungeon Master does",
blurb="Start here to lead your own adventures.",
summary="The Dungeon Master (DM) describes the world, plays its other characters, and makes fair decisions. Help everyone tell an adventure together.",
body="""
<p>Being the DM is a bit like organizing a playground game. You set up the game, explain the rules, and make sure everyone has fun. The DM isn't trying to defeat the players.</p>
<h2>What you do at the table</h2>
<ol class="steps">
<li><b>Describe the scene.</b> Tell the players where their heroes are and what they can notice.</li>
<li><b>Ask what they do.</b> Let each player choose for their own hero.</li>
<li><b>Decide whether a roll is needed.</b> If success is certain and there's no danger, just say what happens. If the outcome is uncertain and failure matters, ask for the right roll.</li>
<li><b>Tell everyone the result.</b> Then describe the new situation and repeat.</li>
<li><b>Play everyone else.</b> You control every <b>nonplayer character (NPC)</b>, meaning a character the players don't control. You also control monsters.</li>
</ol>
""" + example("""<div class="dialogue"><p><b>DM:</b> A sleepy goat stands on a narrow bridge. Behind it, a tiny bell is ringing.</p><p><b>Pip's player:</b> I offer the goat an apple.</p><p><b>DM:</b> The goat loves apples! It munches happily and steps aside. What do you all do next?</p></div>""") + """
<h2>Learn the rules first</h2>
<p>Read these short lessons in order. Each one has an example, advice for common situations, and a quick quiz. This guide uses the 2014 fifth edition rules. Keep the <a href="dm-cheat-sheet.html">one-page DM cheat sheet</a> beside you while playing.</p>
""" + links(RULES) + """
<h2>Then learn to run your games</h2>
""" + links(RUN) + """
<div class="tip"><b>First time?</b> You can run the <a href="first-adventure.html">ready-made first adventure</a> after learning the rules. This path gives you everything needed for a complete first adventure. As your heroes grow, the Intermediate and Expert lessons add more options.</div>
""" + quiz(
("Is the DM trying to beat the players?", "No. The DM runs the world fairly and helps everyone have fun."),
("Who decides what a player's hero does?", "That player decides. The DM describes the results.")
))

prep = form("dm-prep", 
'<div class="prep-grid">' + ''.join([
field("start","Opening scene or recap",True,2),
field("goal","The heroes' goal",True,2),
field("place1","Place 1: three details and a clue",True,2),
field("place2","Place 2: three details and a clue",True,2),
field("place3","Place 3: three details and a clue",True,2),
field("npcs","NPCs: names, voices, and what they want",True,2),
field("challenges","Challenges: checks, DCs, and monster numbers",True,3),
field("rewards","Rewards and a backup clue",True,2),
]) + '</div>')

page("dm-preparing","Preparing a session","📝",
"Get ready for a game with one page of notes.",
"Write down a starting scene, a problem, a few places, a few characters, and a reward. Plan situations, not the exact things players must do.",
"""
<p>Preparing is like packing for a picnic. Bring what you might need, but don't decide every bite everyone will take.</p>
<ol class="steps">
<li><b>Check the heroes.</b> How many are playing? What level are they? What abilities and spells do they have?</li>
<li><b>Write the opening.</b> For a continuing game, remind everyone what happened last time.</li>
<li><b>Choose a goal.</b> Give the heroes a clear reason to act.</li>
<li><b>Sketch two or three places.</b> Add details, clues, and an NPC or two. Put important clues in more than one place.</li>
<li><b>Write down challenge numbers.</b> Record DCs, monster HP, AC, attacks, and damage before the game.</li>
<li><b>Choose a reward.</b> It can be treasure, a new friend, or a happy ending.</li>
</ol>
""" + example("""<p>Your goal: find the village's missing songbirds. Place 1 is a bakery that smells like cinnamon; yellow feathers lie by the door. Place 2 is a greenhouse, where a friendly snail remembers hearing tiny bells. Place 3 is a windmill, where the birds are building a nest. The reward is a birdseed cake and a silver whistle.</p>""") + """
<h2>One-page session prep</h2>
<p class="noprint">Type your notes here and print them, or print a blank copy. Notes save only in this browser.</p>
""" + prep,
[
("Should you write down exactly how the heroes solve every problem?", "No. Prepare the situation and let the players choose their own solutions."),
("Why put an important clue in two places?", "So the heroes can still move forward if they miss one clue."),
])

page("dm-running","Running the table","💬",
"Describe scenes, welcome ideas, and keep the story moving.",
"Describe a scene, ask what the players do, and respond to their ideas. Use the written rule when you know it; otherwise make a fair decision and check later.",
"""
<h2>Describe scenes</h2>
<p>Give two or three details: something to see, something to hear, and maybe a smell. Mention doors, exits, and anything the heroes obviously need to notice. A player can't choose to open a door they don't know exists.</p>
<h2>Ask what they do</h2>
<p>End your description with <b>"What do you do?"</b> If someone is unsure, offer a couple of possibilities and remind them they can invent another idea. Go around the table so everyone gets a turn.</p>
<h2>Say "yes, and"</h2>
<p>In improv games, <b>"yes, and"</b> means accepting a good idea and adding to it. If Pip swings from a curtain to reach a high shelf, say, "Yes, you grab the curtain. As you swing, you spot a little door behind the shelf!" Ask for a check if the swing is risky.</p>
<p>You can also say <b>"yes, but"</b>: the idea works, with a small cost. If something is impossible, explain kindly and offer another option.</p>
<h2>Use rules, then make rulings</h2>
<p>A <b>ruling</b> is a decision the DM makes when a rule doesn't cover a situation or nobody remembers it.</p>
<ol>
<li>Listen to exactly what the player wants to do.</li>
<li>Check whether a known rule applies. Use it if one does.</li>
<li>If you're unsure, use <a href="dm-cheat-sheet.html">the cheat sheet</a>.</li>
<li>If you're still unsure, choose a fair ruling. Tell the players before they roll what success and failure will mean.</li>
<li>Write the question down and look it up after the session. Use the same decision in similar situations until then.</li>
</ol>
""" + example("""<p><b>DM:</b> Rain taps on the glass roof of a flower shop. A purple vine curls around the counter, and you hear a muffled sneeze underneath it.</p><p><b>Miso's player:</b> I use Mage Hand to lift the vine.</p><p><b>DM:</b> Yes, and underneath is a tiny bunny covered in pollen! What do you do?</p>""") + """
<p>Only call for a roll when the result is uncertain and failure would matter. Tell players whether they succeed or fail after they give you the total.</p>
""",
[
("A player wants to fly, but their hero has no way to fly. What do you say?", "Explain that their hero can't fly, and suggest another way to get up high, such as climbing or asking a friend for help."),
("Nobody remembers a rule in the middle of a scene. What now?", "Check the cheat sheet quickly. If needed, make a fair ruling, tell everyone, and look up the rule afterward."),
])

page("dm-combat","Handling combat and pacing","⏳",
"Run a fight smoothly and decide when to move on.",
"Follow the same combat steps every round. Keep turns short, describe what changes, and end the fight when the danger is over.",
"""
<ol class="steps">
<li><b>Announce the start.</b> Show where everyone is on a map or with coins. Decide if anyone is surprised.</li>
<li><b>Write the initiative order.</b> Highest total goes first.</li>
<li><b>At the start of each turn,</b> apply anything that happens then, such as a death saving throw. The creature gets its reaction back.</li>
<li><b>Remind the player</b> that they can move and take an action. Track movement and actions used.</li>
<li><b>Resolve rolls</b> using the cheat sheet, and write down changes to HP and conditions.</li>
<li><b>At the end of the turn,</b> apply any effects that end then. Announce who is next and warn the following player to get ready.</li>
<li><b>After everyone acts,</b> start a new round in the same order.</li>
<li><b>End combat</b> when enemies are defeated, surrender, or run away, or when the heroes escape.</li>
</ol>
""" + example("""<p><b>DM:</b> Miso, it's your turn. Pip is next, so get ready! Olli is 20 feet away.</p><p><b>Miso:</b> I cast Fire Bolt. That's 16 to hit.</p><p><b>DM:</b> Olli has AC 12, so you hit. Roll your damage.</p><p><b>Miso:</b> Five.</p><p><b>DM:</b> Olli's leaf mittens puff up, and Olli looks worried. Pip, what do you do?</p>""") + """
<h2>Keep the story moving</h2>
<p><b>Pacing</b> means how quickly the story moves, like choosing when a movie skips a long car ride.</p>
<ul>
<li>Skip quiet travel with one sentence: "After two uneventful hours, you reach the tower."</li>
<li>Slow down for exciting choices, funny conversations, and tense puzzles.</li>
<li>If a player is stuck on their turn, offer a simple option, such as Dodge, or ask if they want to talk.</li>
<li>If a puzzle takes too long, give a hint through something the heroes notice.</li>
<li>After about an hour, or whenever people need it, take a short break.</li>
<li>Stop at a fun or exciting moment and write down where everyone is.</li>
</ul>
<p>Monsters have their own reasons. A hungry monster may want food; a frightened one may run. Not every monster fights until 0 HP.</p>
""",
[
("When does a fight end?", "When the danger is over: enemies are defeated, surrender, or flee, or the heroes escape or make peace."),
("The heroes spend a long time stuck on a puzzle. What can you do?", "Give them a gentle hint or let something in the scene point them toward a solution."),
])

page("dm-fair-play","Keeping it fun and fair","💗",
"Plan together with a session zero and look after every player.",
"Talk before the first adventure about what everyone wants. During play, give everyone a turn, use the same rules fairly, and stop if anyone feels uncomfortable.",
"""
<h2>Hold a session zero</h2>
<p>A <b>session zero</b> is a short planning chat before the adventure begins. It can be ten minutes before your first game.</p>
<ul>
<li>Ask what kind of story people want: silly, exciting, mysterious, or a little spooky.</li>
<li>Decide how long you'll play and when to take breaks.</li>
<li>Make or choose heroes, and decide why they work together.</li>
<li>Agree on house rules, such as whether heroes faint or use death saving throws at 0 HP.</li>
<li>Ask what topics to leave out, such as hurting animals, serious injuries, or separating heroes.</li>
<li>Explain that anyone can pause the game.</li>
</ul>
<h2>Safety basics</h2>
<p>Agree on a simple signal, such as saying <b>"pause"</b> or raising a hand. Nobody has to explain why. Skip or change the scene right away. A player can also speak to the DM privately after the game.</p>
<p>Keep game disagreements separate from real-life feelings. No one should be teased for a bad roll. In online games, don't share real addresses, school names, or other private details.</p>
<h2>Play with kids</h2>
<ul>
<li>Keep sessions short, around 30 to 60 minutes, with movement and snack breaks.</li>
<li>Read aloud and help with math without taking over a child's choices.</li>
<li>Match the scariness to the youngest or most sensitive player.</li>
<li>It's fine for a child to pass on a turn or act by describing what their hero does.</li>
<li>With younger kids, have a grown-up nearby to help if needed.</li>
</ul>
<h2>Be fair</h2>
<p>Tell the players a DC or the consequences before they roll when that helps them make a choice. Don't change a result just to punish someone. Give different heroes chances to use their strengths. If a rule was applied incorrectly, fix it if you can; if the game has moved on, use the correct rule from now on.</p>
""" + example("""<p>Before the game, one player says they don't want to see animals get hurt. Later, the heroes meet an angry wolf. You describe the wolf as confused by a magic spell, and the heroes can calm it. When the player seems worried, you offer a pause anyway.</p>""") + """
""",
[
("Does a player need to explain why they asked to pause?", "No. Pause and change or skip the scene without asking them to justify it."),
("One player answers every question. What can the DM do?", "Kindly invite the others to speak: 'Thanks! Let's hear what Clover wants to do.'"),
])

page("dm-improvising","Improvising","🎲",
"Make up the next part of the story when plans change.",
"When players surprise you, pause for a moment and use something simple: an NPC, a place, or a clue you already have.",
"""
<p><b>Improvising</b> means inventing part of the story while you play. It's like continuing a drawing when a friend adds a new shape.</p>
<ul>
<li><b>Ask a question.</b> "What made you choose that path?" gives you time and tells you what the player cares about.</li>
<li><b>Reuse your plans.</b> If the heroes go to the lake instead of the forest, the friendly snail can appear by the lake.</li>
<li><b>Invent a quick NPC.</b> Choose a job, one noticeable detail, and one thing they want.</li>
<li><b>Roll when you can't decide.</b> Even means one outcome; odd means another.</li>
<li><b>Write down new names</b> so you remember them later.</li>
</ul>
<h2>A quick d6 idea table</h2>
""" + table(["d6","Something happens"],[
["1","A tiny messenger drops a letter at the heroes' feet."],
["2","A sudden shower of harmless pink bubbles fills the air."],
["3","A traveler offers to trade a snack for directions."],
["4","The heroes hear music coming from an unexpected place."],
["5","A locked box sits on a stump, with a key tied to the handle."],
["6","A friendly animal leads the heroes toward a clue."],
]) + example("""<p>The heroes ignore the bridge and visit a bakery you haven't planned. You invent Tansy, a baker with flour on her eyebrows who wants help catching her runaway bread rolls. One runaway roll has rolled past the clue the heroes need.</p>""") + """
<p>A failed roll shouldn't stop the whole adventure. Let the heroes continue, but add a cost: they lose time, make noise, drop an item, or meet a new problem.</p>
""",
[
("The players skip the place where you put an important NPC. What can you do?", "Move that NPC to a place the players do visit, or leave a clue that leads to them."),
("You need a quick NPC. What three things can you invent?", "A job, one noticeable detail, and something the NPC wants."),
])

page("dm-adventure","Building your own adventure","🗺️",
"Create a whole short adventure, one step at a time.",
"Build three connected scenes: discover a problem, overcome an obstacle, and face a final challenge. Include more than one way to succeed.",
"""
<ol class="steps">
<li><b>Choose the problem.</b> Who needs help, and what happens if nobody helps?</li>
<li><b>Invite the heroes in.</b> Use a friendly NPC, a notice, or something the heroes see themselves.</li>
<li><b>Plan the first scene.</b> Give the heroes their first clue without requiring a roll.</li>
<li><b>Plan the middle scene.</b> Add an obstacle, puzzle, or conversation. Write down possible checks and DCs.</li>
<li><b>Plan the final scene.</b> Choose a creature or challenge. Give it a goal and a peaceful solution as well as a fighting option.</li>
<li><b>Add clues and choices.</b> Give at least two clues for each important discovery.</li>
<li><b>Plan the ending.</b> Decide on rewards, XP, or a level-up. Let the heroes' choices change the ending.</li>
</ol>
""" + example("""<p><b>Problem:</b> A town's fountain has stopped flowing. <b>Start:</b> The mayor finds blue scales beside the dry fountain. <b>Middle:</b> The heroes follow the scales through a muddy garden to Olli Puffcap, who is protecting the water. <b>End:</b> They discover Olli blocked the stream to save a baby fish. The heroes build a small pond for the fish and restore the fountain. Everyone earns 300 XP, enough to reach level 2 from level 1.</p>""") + """
<h2>Make puzzles fair</h2>
<p>Use simple clues and accept any answer that makes sense. Give hints if needed. For a locked door, include a key, another entrance, or a way to break or open it.</p>
<h2>Connect adventures</h2>
<p>If you want another session, leave one small mystery, such as a letter with no signature. Use <a href="make-your-own-monster.html">Make your own monster</a> to create a creature for your next story.</p>
""",
[
("Why give the first clue without requiring a roll?", "The heroes need that clue to begin the adventure."),
("What are the three main scenes in this simple adventure plan?", "Discover the problem, overcome an obstacle, and face a final challenge."),
])

checks = [
("Before the game",[
"Choose an adventure and read it from start to finish.",
"Read the rules lessons or review the DM cheat sheet.",
"Hold a session zero, or review agreements from last time.",
"Check every hero's level, HP, AC, attacks, and spells.",
"Prepare dice, character sheets, pencils, and monster numbers.",
]),
("During the game",[
"Describe the opening scene and ask what the heroes do.",
"Call for rolls only when the outcome is uncertain and matters.",
"Track initiative, HP, spell slots, and conditions.",
"Give every player a chance to act.",
"Listen for anyone asking to pause, and take breaks.",
]),
("After the game",[
"Award XP or a milestone level and any treasure.",
"Ask each player what they enjoyed.",
"Write down where the heroes are and any new NPC names.",
"Look up any rules you were unsure about.",
]),
]
checklist = '<div class="check-sheet">' + ''.join(
f'<section><h2>{title}</h2><ul class="dm-checklist">' + ''.join(
f'<li><label><input type="checkbox" data-check="check-{i}-{j}"><span>{item}</span></label></li>'
for j,item in enumerate(items)) + '</ul></section>'
for i,(title,items) in enumerate(checks)) + '</div>'

page("dm-checklist","Beginner DM checklist","✅",
"A printable checklist for before, during, and after your game.",
"You don't have to run a perfect game. Use this list to remember the important steps.",
checklist + '<div class="button-row noprint"><button class="btn" type="button" data-print>Print checklist</button></div>' +
example("""<p>After your first game, you write, "The heroes are sleeping in Tansy's bakery. They promised to find her missing cat." Next time, read that sentence aloud to begin.</p>"""),
[
("What should you write down at the end of a session?", "Where the heroes stopped, what changed, new names, and any promises or mysteries for next time."),
("You used a rule incorrectly. When should you check it?", "After the game, or during a break, then use the correct rule next time."),
])
