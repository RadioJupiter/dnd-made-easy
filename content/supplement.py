from content.helpers import *

# Bring the original beginner lessons in line with the full learning path.
extras = {
"what-is-dnd": (
"<p>The DM says a kitten is stuck on a high roof. One player says their hero stacks up soft hay bales to climb. Another asks a neighbor for a ladder. The DM lets both ideas happen and describes what follows.</p>",
[("Who describes the world and plays the people the heroes meet?","The Dungeon Master."),("What is a one-shot?","An adventure finished in one session.")]),
"what-you-need": (
"<p>Two friends want to play at the kitchen table. One is the DM, and the other uses Pip's ready-made sheet. They share the dice roller on this site and don't need a map.</p>",
[("Do you need a game board to play?","No. A map is optional."),("What can a player say if the story makes them uncomfortable?","Pause. The DM then changes or skips that part.")]),
"dice": (
"<p>Clover rolls 2d4 + 1. The dice show 2 and 4. Add them together: 2 + 4 + 1 = 7.</p>",
[("Which die is used for most checks and attacks?","The d20."),("What does 3d6 mean?","Roll three six-sided dice and add them together.")]),
"making-a-character": (
"<p>You choose Tovi, an elf druid who loves collecting leaves. Before adventuring, Tovi cared for a village garden. Tovi's favorite thing is singing to birds.</p>",
[("What does a class tell you?","Your hero's adventure job and the abilities they use."),("What level do new heroes usually start at?","Level 1.")]),
"ability-scores": (
"<p>Tovi is a druid with Constitution 14, a +2 modifier. At level 1, Tovi has 8 + 2 = 10 HP. With Dexterity 12 and no armor, Tovi's AC is 11.</p>",
[("What modifier goes with a score of 16?","+3."),("What is the proficiency bonus at level 1?","+2.")]),
"sample-character": (
"<p>Pip meets a scared pony and offers it a piece of bread. The DM asks for an Animal Handling check. Pip rolls 7 and adds 4, totaling 11. Against DC 10, the pony calms down.</p>",
[("How does Pip get AC 18?","Chain mail gives 16, and a shield adds 2."),("What does Pip add to a longsword attack roll?","+5: Strength +3 and proficiency +2.")]),
"more-heroes": (
"<p>Miso uses one spell slot to cast Magic Missile. She has one slot left. She can still cast Fire Bolt as many times as she wants, because it's a cantrip.</p>",
[("Which starter hero can heal friends with spells?","Clover."),("Miso has used both spell slots. Can she cast Light?","Yes. Light is a cantrip.")]),
"your-turn-and-checks": (
"<p>Miso looks for a hidden button on a wall. The DM sets DC 15. She rolls 9 + 5 = 14 on Investigation, so she doesn't find it by feeling along the wall. Clover then notices dust moving around a loose brick.</p>",
[("You need 15 and roll 14. Do you succeed?","No. You need 15 or higher.")]),
"combat": (
"<p>Clover starts 15 feet from Olli. He moves 15 feet and attacks with his mace. He rolls 5 + 3 = 8. Olli's AC is 12, so the attack misses and Clover rolls no damage.</p>",
[("What do you roll for initiative?","d20 + your Dexterity modifier."),("Do you add proficiency to normal weapon damage?","No.")]),
"healing-and-rest": (
"<p>Miso has 2 HP. Her friends help her rest for an hour. She spends her d6 Hit Die, rolls 4, and adds 2, regaining 6 HP. She now has her maximum of 8 HP.</p>",
[("Which rest restores all HP?","A long rest."),("What check can stabilize a hero at 0 HP?","A DC 10 Wisdom (Medicine) check.")]),
"spells": (
"<p>The cave is dark. Miso casts Light on a pebble, turning it blue. She spends no spell slot. Later, she uses one slot to cast Magic Missile at a twig guard.</p>",
[("How many spell slots does a starting wizard have?","Two 1st-level spell slots."),("Can Mage Hand attack?","No.")]),
"first-adventure": (
"<p>The heroes tie a rope around a tree and help each other across the brook. The DM decides their careful plan works and lets them cross without rolling.</p>",
[("What happens if nobody finds the extra clues in the village square?","The heroes can still follow the purple scales."),("What happens if a hero fails to cross the brook?","They get wet but stay safe.")]),
"first-adventure-ending": (
"<p>There are two heroes, so the DM uses two twig guards. One hero offers the guards water, and the guards happily let the heroes into the cave.</p>",
[("Why did Noodle borrow the lantern?","Noodle was scared of the dark."),("What is the answer to the gate riddle?","A cloud.")]),
"character-sheet": (
"<p>Write Tovi in the name box. Choose elf and druid, then write level 1. If Tovi has Constitution +2, write 10 for maximum HP. You can print the sheet and track changes with a pencil during the game.</p>",
[("Where are your character sheet notes saved?","Only in this browser."),("Can you print the sheet blank and fill it in by hand?","Yes.")]),
"glossary": (
"<p>The DM says, \"Make a saving throw.\" Type <b>saving throw</b> into the search box to find its meaning and the lesson that explains it.</p>",
[("Which word means a character played by the DM?","Nonplayer character, or NPC."),("What does AC stand for?","Armor Class.")]),
}

for slug,(ex,qs) in extras.items():
 p=next(p for p in PAGES if p["slug"]==slug)
 original=p["body"]
 if slug=="your-turn-and-checks":
  original=original.replace("<details>\n<summary>Quick question:","<details>\n<summary>Quick question:")
 p["body"]=original+'<h2 class="noprint">Another example</h2><div class="noprint">'+example(ex)+'</div>'+quiz(*qs)

monster=next(p for p in PAGES if p["slug"]=="monster-card")
monster["body"]+='<div class="noprint"><h2>A worked example</h2>'+example(
"<p>To copy Olli Puffcap onto this card, write Olli's name, draw a smiling mushroom, and enter 8 HP, AC 12, and speed 30 feet. Add the mitten bonk attack and the sparkle sneeze trick.</p>")+'</div>'+quiz(
("What should you write for an attack?", "The attack bonus, the damage, and how far away the attack can reach."),
("Can you print this card and draw by hand?", "Yes."))

cheat=next(p for p in PAGES if p["slug"]=="dm-cheat-sheet")
cheat["body"]+='<div class="noprint"><h2>A worked example</h2>'+example(
"<p>A player asks whether their hero can leave an enemy safely. Look at Actions: Disengage lets the hero move without causing opportunity attacks that turn.</p>")+'</div>'+quiz(
("Which cheat sheet box tells you what happens when a hero reaches 0 HP?","Zero HP."),
("A hero has +3 to attack and rolls 10 against AC 13. Is it a hit?","Yes."))
