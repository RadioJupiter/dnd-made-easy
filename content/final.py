import html
from content.helpers import *

questions = [
("Pip rolls 11 + 4 against DC 15. What happens?", ["Success", "Failure", "Roll again automatically"], 0, "Meeting the DC is a success."),
("A hero has advantage and disadvantage. Which roll do they make?", ["Three d20s", "One d20", "Two d20s, keeping the higher"], 1, "Advantage and disadvantage cancel each other."),
("Which roll adds proficiency?", ["Every damage roll", "Every saving throw", "An attack with a weapon the hero is trained to use"], 2, "Training with a weapon adds proficiency to its attack rolls."),
("What does a fighter's critical longsword hit deal if normal damage is 1d8 + 3?", ["2d8 + 3", "2d8 + 6", "1d8 + 6"], 0, "Only damage dice are doubled."),
("A hero is at 0 HP and rolls a natural 20 on a death save. What happens?", ["They become stable at 0", "They regain 1 HP", "They regain all HP"], 1, "A natural 20 on a death saving throw restores 1 HP."),
("Which condition stops a creature from taking actions and reactions?", ["Deafened", "Charmed", "Incapacitated"], 2, "An incapacitated creature can't take actions or reactions."),
("How long is a short rest?", ["At least 1 hour", "8 hours", "10 minutes"], 0, "A short rest lasts at least one hour."),
("A caster casts Healing Word as a bonus action. What else can they cast that turn?", ["Any spell", "A cantrip that takes one action", "Two more leveled spells"], 1, "The bonus-action spell rule allows only a one-action cantrip as the other spell."),
("How much extra time does a ritual take?", ["1 minute", "1 hour", "10 minutes"], 2, "Rituals take ten minutes longer and use no spell slot."),
("What does three-quarters cover add to AC?", ["+2", "+5", "+10"], 1, "Three-quarters cover gives +5 to AC and Dexterity saving throws."),
("A hero falls 30 feet. How much damage do they take?", ["1d6", "3d6", "6d6"], 1, "Falling deals 1d6 per 10 feet."),
("A fighter 2 becomes a fighter 2 / wizard 3. What is the proficiency bonus?", ["+2", "+3", "+5"], 1, "Total level is 5, so proficiency is +3."),
("How many magic items can a hero normally attune to?", ["One", "Three", "Ten"], 1, "The normal limit is three."),
("A group of monsters is worth 200 XP, and the encounter multiplier doubles this to 400. How much XP is awarded?", ["200", "400", "600"], 0, "Award base XP only."),
("A hero teleports away from an enemy. Can that enemy make an opportunity attack?", ["Yes, always", "No", "Only if the enemy rolls initiative"], 1, "Teleporting doesn't provoke opportunity attacks."),
("A player says they want to pause because a scene feels uncomfortable. What should the DM do?", ["Ask them to explain in front of everyone", "Continue until the scene ends", "Pause and change or skip the scene"], 2, "Respect the pause immediately."),
("How much total XP is needed for level 2?", ["100", "300", "900"], 1, "Level 2 starts at 300 total XP."),
("A spell's specific rule conflicts with a general rule. Which wins?", ["The specific spell rule", "The general rule", "Whichever the player prefers each turn"], 0, "Specific rules override general ones."),
]

form_html = '<form id="final-quiz" class="final-quiz">'
for i,(q,opts,a,why) in enumerate(questions):
 form_html += f'<fieldset data-answer="{a}" data-why="{html.escape(why, quote=True)}"><legend>{i+1}. {q}</legend>'
 for j,o in enumerate(opts):
  form_html += f'<label><input type="radio" name="final-{i}" value="{j}"><span>{o}</span></label>'
 form_html += '<p class="feedback" hidden></p></fieldset>'
form_html += '<div class="button-row"><button class="btn" type="submit">Check my answers</button><button class="btn secondary" type="reset">Start again</button></div></form><p id="final-score" class="tip-result" role="status" tabindex="-1"></p>'

answers = '<details><summary>Show all answers</summary><ol>' + ''.join(f'<li><b>{opts[a]}.</b> {why}</li>' for q,opts,a,why in questions) + '</ol></details>'

page("final-quiz","Final expert quiz","🎓",
"Put everything you've learned into one friendly quiz.",
"Answer 18 questions covering the whole game. Take your time: you can look back at any lesson, and you can retry as often as you like.",
example("<p>Before starting, picture a simple situation: a hero rolls 15 against AC 15. Is it a hit? Yes, because meeting the target number succeeds. Use that same calm, step-by-step thinking for each question.</p>") + form_html + answers)
