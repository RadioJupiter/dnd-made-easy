from content.part1 import add
from content.indexes import ATTRIBUTION, templates
from design import DRAGON, OWL

assumptions = """
<details class="arena-assumptions" id="arena-assumptions"><summary>Rules and simplifying assumptions</summary>
<p>The Arena uses SRD 5.1 for single-class characters, equipment, spells, and monsters. It simplifies a real game so battles stay quick and easy to follow.</p>
<ul>
<li><b>Heroes:</b> HP uses the maximum Hit Die at level 1 and the fixed average afterward. You choose base scores; the Arena adds your species bonuses. Higher-level ability improvements are yours to assign. Versatile weapons are used one-handed.</li>
<li><b>Class features:</b> The Arena includes Extra Attack, martial arts, Rage, Sneak Attack, fighter Second Wind, Champion improved critical hits, and several species traits. Most other class, subclass, and feat features are left out. There is no multiclassing.</li>
<li><b>Spells:</b> You can select any eligible SRD spell for your class and level. To keep choices flexible, the Arena shows recommended spell counts but lets you experiment. Only combat spells marked as simulated affect battles; other selected spells are listed as not simulated. Casters use their best expected damage spell, or heal when an ally is at 35% HP or less or down. Selected control and support spells are also used when useful. Spellcasters usually use support spells near the start of a battle. Temporary hit points absorb damage before regular hit points do. Mage Armor is treated as cast before battle and uses a spell slot.</li>
<li><b>Monsters:</b> Choose whether monsters target the <b>nearest</b> or <b>weakest</b> hero. Weakest means the fewest current HP. Monster spellcasters choose spells by expected damage and heal low allies. Heroes attack nearby enemies and choose the best attack they can make.</li>
<li><b>Battlefield:</b> The Arena is a flat, bright field. All creatures take up the same space, and diagonal movement counts as 5 feet. Flying creatures use their flying speed but still stand on the same field. There is no cover, surprise, terrain, or opportunity attacks.</li>
<li><b>Monster abilities:</b> The Arena uses regular attacks, Multiattack, damaging and simple condition abilities, defenses, and supported spells. Area shapes are approximated. Legendaries... </li>
<li><b>Conditions:</b> Prone, paralyzed, restrained, poisoned, frightened, blinded, stunned, unconscious, and incapacitated affect play. Monster conditions end when repeated saves succeed or, in simplified cases, after a few rounds.</li>
<li><b>Down and out:</b> Monsters are defeated at 0 HP. Heroes at 0 HP make death saving throws unless a friend heals them. Neither side deliberately attacks a fallen hero.</li>
<li><b>Ending:</b> A side wins when every opponent is down. After 30 rounds, the battle is a draw. Each simulated battle starts with everyone fully rested.</li>
<li><b>Difficulty:</b> Monster CR and XP come from SRD 5.1. The difficulty calculation uses the wider 2014 encounter thresholds and group multipliers, which are not part of SRD 5.1.</li>
</ul>
</details>
"""
assumptions=assumptions.replace("Legendaries... ","Legendary Resistance is included, but legendary actions, lair actions, and most other special traits are left out.")

tabs=[
("heroes","🦄","1. Heroes"),
("encounter","🐾","2. Encounter"),
("battle","⚔️","3. Watch battle"),
("simulate","🎲","4. 1,000 battles"),
("compare","🔄","5. What if?"),
("checks","🎯","Checks & saves"),
]
nav='<div class="arena-tabs" role="tablist" aria-label="Practice Arena sections">'+''.join(
 f'<button type="button" role="tab" id="tab-{k}" aria-controls="panel-{k}" aria-selected="{"true" if i==0 else "false"}" data-tab="{k}"><span aria-hidden="true">{icon}</span> {label}</button>'
 for i,(k,icon,label) in enumerate(tabs))+'</div>'

panels={
"heroes":"""
<div class="arena-party" id="a-party"></div>
<div class="arena-actions"><button type="button" class="btn secondary" id="a-add-hero">+ Add hero</button><button type="button" class="btn secondary" id="a-copy-hero">Copy this hero</button><button type="button" class="btn secondary" id="a-remove-hero">Remove this hero</button></div>
<div class="arena-builder">
<section class="arena-panel" id="a-builder" aria-label="Build your hero"></section>
<section class="arena-panel arena-sheet" id="a-stats" aria-label="Calculated hero stats"></section>
</div>
<div class="arena-actions"><button type="button" class="btn" data-go="encounter">Next: build an encounter →</button></div>
""",
"encounter":"""
<div class="arena-two">
<section class="arena-panel">
<h2>Choose SRD monsters</h2>
<label>Search monsters<input type="search" id="a-monster-search" placeholder="Try goblin, wolf, or dragon" autocomplete="off"></label>
<label>Monster<select id="a-monster-select" size="6"></select></label>
<div id="a-monster-preview"></div>
<div class="arena-inline"><label>How many?<input type="number" id="a-monster-count" min="1" max="12" value="1"></label><button type="button" class="btn" id="a-add-monster">+ Add monster</button></div>
</section>
<section class="arena-panel">
<h2>Bring a homemade monster</h2>
<p>Import the monster saved on your <a href="monster-card.html">Monster card</a>, or start with Olli Puffcap. Check the numbers before adding it.</p>
<div class="arena-actions"><button type="button" class="btn secondary" id="a-import-custom">Import my monster card</button><button type="button" class="btn secondary" id="a-sample-custom">Use Olli Puffcap</button></div>
<div id="a-custom"></div>
</section>
</div>
<section class="arena-panel"><h2>Your encounter</h2>
<div id="a-encounter"></div>
<h3>Battle settings</h3>
<div class="arena-grid3">
<label>Monster targets<select id="a-ai"><option value="nearest">Nearest hero</option><option value="weakest">Weakest hero (lowest HP)</option></select></label>
<label>Starting distance<select id="a-distance"><option value="5">5 feet — very close</option><option value="15">15 feet</option><option value="30">30 feet</option><option value="60">60 feet</option><option value="90">90 feet</option></select></label>
</div>
<div class="arena-actions"><button type="button" class="btn" id="a-start">▶ Watch the battle</button><button type="button" class="btn secondary" data-go="simulate">Run 1,000 battles</button></div>
</section>
""",
"battle":"""
<section class="arena-panel">
<div class="arena-battle-head"><div><h2 id="a-round">Ready for a friendly battle?</h2><p class="small">Tap or click the narration to see the math.</p></div><button type="button" class="btn secondary" id="a-new-battle">▶ New battle</button></div>
<div class="arena-stage" id="a-stage">
<div class="stage-side"><p class="stage-label">✦ Heroes</p><div id="a-stage-heroes" class="stage-units"></div></div>
<div class="stage-side"><p class="stage-label">Monsters ✦</p><div id="a-stage-monsters" class="stage-units"></div></div>
</div>
<details class="arena-current" id="a-current" open><summary id="a-current-text">Start a battle to see what happens.</summary><div id="a-current-math" class="math"></div></details>
<div class="arena-actions arena-controls">
<button type="button" class="btn" id="a-play">Play</button>
<button type="button" class="btn secondary" id="a-prev" aria-label="Previous step">← Back</button>
<button type="button" class="btn secondary" id="a-next">Next step →</button>
<button type="button" class="btn secondary" id="a-finish">Show result</button>
<label class="speed-label">Speed<select id="a-speed"><option value="1800">Slow</option><option value="1000" selected>Normal</option><option value="450">Fast</option><option value="150">Very fast</option></select></label>
<label class="speed-label"><span><input type="checkbox" id="a-skip-moves" checked> Skip movement and initiative</span></label>
</div>
<div id="a-initiative" class="arena-initiative"></div>
<h3>Battle story</h3>
<ol id="a-log" class="arena-log"></ol>
</section>
""",
"simulate":"""
<section class="arena-panel">
<h2>Run 1,000 battles</h2>
<p>Repeat the same encounter with fresh dice rolls. Everyone starts each battle rested.</p>
<div class="arena-actions"><button type="button" class="btn" id="a-simulate">🎲 Run 1,000 battles</button><button type="button" class="btn secondary" id="a-sim-cancel" hidden>Stop</button></div>
<progress id="a-sim-progress" max="1000" value="0" hidden></progress>
<div id="a-sim-result" aria-live="polite"></div>
</section>
""",
"compare":"""
<section class="arena-panel">
<h2>What if we change something?</h2>
<p>Try a different weapon, spell, ability score, or piece of armor. Your original hero stays the same.</p>
<div class="arena-grid3">
<label>Hero<select id="w-hero"></select></label>
<label>Change<select id="w-kind">
<option value="weapon">Weapon</option><option value="spell">Spell</option><option value="ability">Ability score</option>
<option value="armor">Armor</option><option value="level">Level</option><option value="shield">Shield</option>
</select></label>
<div id="w-options"></div>
</div>
<div class="arena-actions"><button type="button" class="btn" id="w-run">Compare 1,000 battles</button></div>
<progress id="w-progress" max="2000" value="0" hidden></progress>
<div id="w-result" aria-live="polite"></div>
</section>
""",
"checks":"""
<section class="arena-panel">
<h2>Ability check and saving throw tester</h2>
<p>Choose a creature, pick a roll, and see how likely it is to succeed.</p>
<div class="arena-grid3">
<label>Creature<select id="c-unit"></select></label>
<label>Roll<select id="c-roll"></select></label>
<label>Difficulty (DC)<select id="c-dc">
<option value="5">5 — Very easy</option><option value="10">10 — Easy</option><option value="15" selected>15 — Medium</option>
<option value="20">20 — Hard</option><option value="25">25 — Very hard</option><option value="30">30 — Nearly impossible</option>
</select></label>
<label>Mode<select id="c-mode"><option value="normal">Normal</option><option value="advantage">Advantage</option><option value="disadvantage">Disadvantage</option></select></label>
</div>
<div class="arena-actions"><button type="button" class="btn" id="c-go">🎲 Roll the d20</button></div>
<div id="c-result" aria-live="polite"></div>
</section>
"""
}
body=f"""
<p><a href="dice-den.html">🐾 Try the Dice Den</a> for cute dice sets and dice-math lessons.</p>
<div class="arena-welcome">{DRAGON}<p><b>Welcome to the little meadow arena!</b> Build your heroes, choose some friendly foes, and learn by watching the dice.</p></div>
<p id="a-loading" role="status">Getting the Arena ready…</p>
<div id="arena" hidden>
<p id="a-status" class="arena-status" role="status" aria-live="polite"></p>
{nav}
{''.join(f'<div class="arena-tabpanel" role="tabpanel" id="panel-{k}" aria-labelledby="tab-{k}"'+('' if i==0 else ' hidden')+'>'+panels[k]+'</div>' for i,(k,_,_) in enumerate(tabs))}
</div>
{assumptions}
<p class="small"><button type="button" class="arena-link" id="a-reset">Reset the Arena to the starting party and monsters</button></p>
<section class="srd-credit"><h2>Source and license</h2><p>{ATTRIBUTION}</p></section>
{templates()}
"""
add("practice-arena","Practice Arena","🦄","Build heroes, plan encounters, and watch tiny battles.",
"Make a party of up to six heroes and test a battle. Tap the numbers to see how they work. Your choices are saved only in this browser.",
body,"Practice")
