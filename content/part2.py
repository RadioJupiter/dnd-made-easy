from content.part1 import add

add("your-turn-and-checks", "Your turn and checks", "🌳",
"Say what you want to do, then roll if you need to.",
"Tell the DM what your hero tries. If the DM asks for a roll, roll a d20 and add your modifier. If your total is equal to or higher than the target number, you succeed.",
"""
<p>When you're exploring, you don't always need strict turns. Take turns talking, like in a friendly conversation, and tell the DM your ideas.</p>

<h2>What is a check?</h2>
<p>An <strong>ability check</strong>, or just a <strong>check</strong>, is a roll to see whether your hero manages something tricky. It's like trying to shoot a basketball: some days you make it, and some days the ball bounces off the rim.</p>
<div class="formula">d20 + ability modifier <span>(+ proficiency bonus, if trained) = total</span></div>
<p>The target number is called the <strong>Difficulty Class</strong>, or <strong>DC</strong>. The DM picks it based on how hard the task is.</p>
<div class="table-wrap"><table>
<thead><tr><th>DC</th><th>How hard</th><th>Example</th></tr></thead>
<tbody>
<tr><td>10</td><td>Easy</td><td>Climb a tree with lots of low branches</td></tr>
<tr><td>15</td><td>Medium</td><td>Quietly sneak past a sleepy guard</td></tr>
<tr><td>20</td><td>Hard</td><td>Jump across a wide gap between rocks</td></tr>
</tbody></table></div>
<p>Other DCs are 5 (very easy), 25 (very hard), and 30 (nearly impossible).</p>

<div class="dialogue">
<p><b>Player:</b> Pip climbs the tall tree to look for the lost dragon.</p>
<p><b>DM:</b> That's a Strength (Athletics) check, DC 10.</p>
<p><b>Player:</b> I rolled 8 on the d20. Pip's Athletics is +5, so my total is 13.</p>
<p><b>DM:</b> 13 is more than 10. Pip reaches the top and spots a trail of sparkly footprints!</p>
</div>
<p>If the DM names a skill in parentheses, use that skill's modifier. If the DM only names an ability, like "Wisdom check," use the plain ability modifier.</p>

<h2 id="advantage">Advantage and disadvantage</h2>
<p><strong>Advantage</strong> means something makes a task easier. Roll two d20s and keep the higher one.</p>
<p><strong>Disadvantage</strong> means something makes a task harder. Roll two d20s and keep the lower one. Trying to read a map in heavy rain could give you disadvantage.</p>
<p>You only ever roll two dice for this, even if several things help. If you have both advantage and disadvantage on the same roll, they cancel out, and you roll one die.</p>
<p>A friend can also <strong>Help</strong> you. Usually, that gives you advantage on your check.</p>

<h2>Saving throws</h2>
<p>Sometimes trouble comes to you, like a slippery floor or a splash of magic bubbles. A <strong>saving throw</strong> is a d20 roll to avoid or reduce that trouble. Add the matching ability modifier. If your class trained you in that saving throw, add your proficiency bonus too. Fighters are trained in Strength and Constitution saving throws.</p>

<h2>Missing a roll is okay</h2>
<p>A failed roll usually means the story takes a new turn. Maybe Pip falls into a pile of leaves and finds a clue there. In the 2014 rules, a natural 20 or natural 1 doesn't automatically succeed or fail on a check or an ordinary saving throw. Those special results matter for attacks, which you'll see next.</p>

<details>
<summary>Quick question: You need a 12 and roll a total of 12. Did you succeed?</summary>
<p>Yes! Matching the DC counts as a success.</p>
</details>
""")

add("combat", "Combat made simple", "⚔️",
"How everyone takes turns in a pretend fight.",
"Roll to see who goes first. On your turn, move and do one main action. To attack, roll a d20 and add your attack modifier. If you match or beat the other creature's Armor Class, roll for damage.",
"""
<p><strong>Combat</strong> means a pretend fight. Fighting is only one choice. Heroes can also talk, run away, or solve the problem with a clever trick.</p>

<h2>Who goes first?</h2>
<p>At the start of a fight, everyone rolls for <strong>initiative</strong>: d20 + Dexterity modifier. It's like deciding who goes first in a board game. The highest total goes first, then the next highest. The DM rolls for the other creatures and settles ties between players and those creatures.</p>
<p>Once everyone has had one turn, a <strong>round</strong> is over and the next round begins. Each round is about six seconds in the story.</p>

<h2>Your combat turn</h2>
<ul>
<li><strong>Move:</strong> go up to your speed. Pip can move 30 feet. One square on a typical game map is 5 feet, so 30 feet is 6 squares. You can split your move, moving a little before and a little after your action.</li>
<li><strong>Action:</strong> do one main thing, such as attack, cast a spell, Help a friend, Hide, or Dodge (make yourself harder to hit). You can <strong>Dash</strong> to move extra distance equal to your speed.</li>
<li><strong>Bonus action:</strong> a small extra action you only get when a spell or ability specifically says you can use one. Pip's Second Wind is a bonus action. You can take only one bonus action per turn.</li>
</ul>
<p>You can also do one small thing without using your action, like opening a door or drawing your sword. You can talk briefly for free, too.</p>

<h2>How to attack</h2>
<ol class="steps">
<li><strong>Choose a target.</strong> A sword usually needs you to be within 5 feet of the target. This is a <strong>melee</strong> attack, meaning close-up. A bow or thrown weapon makes a <strong>ranged</strong> attack, meaning from farther away.</li>
<li><strong>Make an attack roll.</strong> Roll d20 + your ability modifier + your proficiency bonus if you're trained with that weapon. Close-up attacks usually use Strength. Most ranged attacks use Dexterity. Some light, precise weapons can use either.</li>
<li><strong>Compare with AC.</strong> If your total matches or beats the target's Armor Class, you hit.</li>
<li><strong>Roll damage.</strong> Only if you hit, roll the damage dice and add the same ability modifier you used for the attack. Don't add your proficiency bonus to damage. Subtract the damage from the target's HP.</li>
</ol>

<div class="dialogue">
<p><b>DM:</b> A grumpy creature made of sticks blocks the path. It has AC 11 and 8 HP.</p>
<p><b>Player:</b> Pip steps closer and swings the longsword. I rolled 9 + 5 = 14.</p>
<p><b>DM:</b> That's a hit!</p>
<p><b>Player:</b> Damage is 3 on the d8, plus 5, so 8.</p>
<p><b>DM:</b> The creature falls apart into a harmless pile of twigs.</p>
</div>
<p>Pip adds 2 extra damage because of the Dueling fighting style. Most attacks don't add that extra amount.</p>

<h2>Natural 20 and natural 1</h2>
<p>If your attack roll shows a natural 20, it's a <strong>critical hit</strong>. It hits automatically, and you roll twice as many damage dice. Pip rolls 2d8 for a critical longsword hit, then adds 5 only once.</p>
<p>If your attack roll shows a natural 1, it misses automatically.</p>

<details>
<summary>One more thing: leaving a fight</summary>
<p>A <strong>reaction</strong> is one quick response you can make when something happens, often on someone else's turn. If you walk away from an enemy standing right next to you, that enemy can use its reaction to make one melee attack, called an <strong>opportunity attack</strong>. To leave safely, take the <strong>Disengage</strong> action before moving away. You get your reaction back at the start of your turn.</p>
</details>
""")

add("healing-and-rest", "Healing and resting", "🌙",
"What happens when a hero gets hurt or tired.",
"When your hero reaches 0 hit points, they usually fall unconscious. A friend can help them. Resting lets heroes recover and get ready for more adventure.",
"""
<p>Getting hurt in D&amp;D is part of the pretend story. Healing never raises your HP above your maximum. If Pip has a maximum of 12 HP and now has 10, a big healing spell still only brings Pip back to 12.</p>

<h2>At 0 hit points</h2>
<p>A hero who drops to 0 HP usually becomes <strong>unconscious</strong>, like fainting in a cartoon. They can't move or take actions.</p>
<p>In the full rules, a player at 0 HP rolls a <strong>death saving throw</strong> at the start of each of their turns. Roll a d20 with no modifier. A 10 or higher is a success; 9 or lower is a failure. Three successes means the hero is <strong>stable</strong>: still unconscious, but no longer getting worse. Three failures means the hero dies. A natural 20 gives the hero 1 HP right away, and a natural 1 counts as two failures.</p>
<p>Another hero can use an action to try a DC 10 Wisdom (Medicine) check to make the fallen hero stable. Any healing that gives at least 1 HP wakes the hero up.</p>
<div class="tip"><b>A gentle option for families:</b> Instead of death saving throws, the DM can say a hero at 0 HP just faints and wakes up with 1 HP when the trouble ends. This is a <strong>house rule</strong>: a change your group agrees to make, like using your own rules in a board game. The first adventure on this site uses this gentle rule.</div>

<h2>Two kinds of rest</h2>
<p><strong>Short rest:</strong> at least one hour of relaxing, eating, or sitting by a stream. It's like a snack break. A hero can use a <strong>Hit Die</strong>, a special die for healing during rest. Each hero has one Hit Die per level. A fighter's Hit Die is a d10; a cleric, druid, rogue, or bard uses a d8; a wizard uses a d6. Roll it and add your Constitution modifier to find how many HP you regain.</p>
<p><strong>Long rest:</strong> at least eight hours, mostly sleeping. Like going to bed after a big day, a long rest brings back all your HP and all your <strong>spell slots</strong> (the limited chances to cast stronger spells, explained on the <a href="spells.html">spells page</a>). It also brings back some used Hit Dice. You can benefit from only one long rest in 24 hours.</p>
<p>Some abilities say they return after a short or long rest. Pip's Second Wind is one of those.</p>
""")
