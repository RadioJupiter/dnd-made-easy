(() => {
  "use strict";
  const SET_KEY = "dnd-made-easy-dice-set";
  const SETS = [
    {id:"cat", name:"Cat", blurb:"Paw-print pips and little ears"},
    {id:"monsters", name:"Little Monsters", blurb:"Tiny horns and a smile"},
    {id:"slime", name:"Slime", blurb:"A squishy mint blob"},
    {id:"egg", name:"Dragon Egg", blurb:"Speckled and ready to hatch"},
    {id:"starry", name:"Starry Night", blurb:"A bright star for Vega"}
  ];
  const INK = "#49356f";

  function savedSet(){
    try {
      const v = localStorage.getItem(SET_KEY);
      if (SETS.some(s => s.id === v)) return v;
    } catch (_) {}
    return "cat";
  }
  function remember(id){
    try { localStorage.setItem(SET_KEY, id); } catch (_) {}
  }

  function shape(sides){
    if (sides === 4) return '<path d="M60 16 L108 100 H12 Z" />';
    if (sides === 8) return '<path d="M60 10 L108 60 L60 110 L12 60 Z" />';
    if (sides === 10) return '<path d="M60 8 L104 42 L88 104 H32 L16 42 Z" />';
    if (sides === 12) return '<path d="M60 8 L104 30 L112 74 L78 110 H42 L8 74 L16 30 Z" />';
    if (sides === 20) return '<path d="M60 8 L102 28 L112 70 L84 108 H36 L8 70 L18 28 Z" />';
    if (sides === 100) return '<circle cx="60" cy="62" r="46" />';
    return '<rect x="16" y="18" width="88" height="86" rx="20" />';
  }

  function decor(set){
    if (set === "cat") return '<path d="M28 28 L22 6 L48 22 Z" fill="#f7b7cc" stroke="'+INK+'" stroke-width="3" stroke-linejoin="round"/><path d="M92 28 L98 6 L72 22 Z" fill="#f7b7cc" stroke="'+INK+'" stroke-width="3" stroke-linejoin="round"/><g fill="#e989ad"><ellipse cx="34" cy="86" rx="5" ry="4"/><circle cx="28" cy="80" r="2.2"/><circle cx="34" cy="77" r="2.2"/><circle cx="40" cy="80" r="2.2"/><ellipse cx="86" cy="86" rx="5" ry="4"/><circle cx="80" cy="80" r="2.2"/><circle cx="86" cy="77" r="2.2"/><circle cx="92" cy="80" r="2.2"/></g>';
    if (set === "monsters") return '<path d="M34 24 L28 8 L46 20 Z" fill="#ffe08a" stroke="'+INK+'" stroke-width="3" stroke-linejoin="round"/><path d="M86 24 L92 8 L74 20 Z" fill="#ffe08a" stroke="'+INK+'" stroke-width="3" stroke-linejoin="round"/><circle cx="42" cy="84" r="3" fill="'+INK+'"/><circle cx="78" cy="84" r="3" fill="'+INK+'"/><path d="M50 90 Q60 98 70 90" fill="none" stroke="'+INK+'" stroke-width="3" stroke-linecap="round"/>';
    if (set === "slime") return '<path d="M24 78 C18 96 34 108 48 98 C56 110 78 108 86 96 C100 100 106 84 96 74" fill="#8fe0c8" stroke="'+INK+'" stroke-width="3"/><ellipse cx="40" cy="40" rx="8" ry="5" fill="#fff" opacity=".7"/>';
    if (set === "egg") return '<ellipse cx="38" cy="46" rx="6" ry="8" fill="#f0b27a" opacity=".8"/><ellipse cx="78" cy="40" rx="5" ry="7" fill="#e39a68" opacity=".8"/><ellipse cx="70" cy="84" rx="7" ry="5" fill="#f0b27a" opacity=".75"/><path d="M52 30 L58 40 L50 46 L60 56" fill="none" stroke="#c9844a" stroke-width="2.5" stroke-linecap="round"/>';
    return '<g fill="#ffe99c"><path d="M28 36 l2 5 5 .5-4 3.4 1.2 5-4.2-2.6-4.2 2.6 1.2-5-4-3.4 5-.5z"/><path d="M90 78 l1.6 4 4 .4-3.2 2.7 1 4-3.4-2.1-3.4 2.1 1-4-3.2-2.7 4-.4z"/></g><circle cx="86" cy="34" r="5.5" fill="#fff6c8" stroke="#f0d27a" stroke-width="1.5"/><circle cx="86" cy="34" r="2" fill="#fff"/>';
  }

  function fill(set){
    return {cat:"#ffd5e4", monsters:"#d9ccff", slime:"#c8f3e4", egg:"#ffe7b8", starry:"#3c3a72"}[set] || "#ffd5e4";
  }
  function numColor(set){ return set === "starry" ? "#fff8dc" : "#3d2d63"; }

  function dieSVG(set, sides, value, label){
    const text = value == null ? "" : String(value);
    const y = sides === 4 ? 74 : 68;
    const size = text.length > 2 ? 26 : 34;
    return '<svg viewBox="0 0 120 120" role="img" aria-label="'+ (label || (text ? "Rolled "+text : "Die")) +'">'+
      '<g fill="'+fill(set)+'" stroke="'+INK+'" stroke-width="4" stroke-linejoin="round">'+shape(sides)+'</g>'+
      decor(set)+
      '<text x="60" y="'+y+'" text-anchor="middle" font-family="Trebuchet MS, Verdana, sans-serif" font-size="'+size+'" font-weight="800" fill="'+numColor(set)+'">'+text+'</text>'+
      '</svg>';
  }

  function previewSVG(set){
    return dieSVG(set, 6, 6, SETS.find(s => s.id === set).name + " die");
  }

  window.DiceDenArt = {SETS, dieSVG, previewSVG, savedSet, remember};

  function rollDie(sides){
    if (window.crypto && window.crypto.getRandomValues) {
      const limit = Math.floor(4294967296 / sides) * sides;
      const values = new Uint32Array(1);
      do { window.crypto.getRandomValues(values); } while (values[0] >= limit);
      return (values[0] % sides) + 1;
    }
    return Math.floor(Math.random() * sides) + 1;
  }
  window.DiceDenArt.rollDie = rollDie;

  function signed(n){ return n < 0 ? " − " + Math.abs(n) : " + " + n; }
  function wordsJoin(nums){
    if (!nums.length) return "nothing";
    if (nums.length === 1) return String(nums[0]);
    if (nums.length === 2) return nums[0] + " and " + nums[1];
    return nums.slice(0, -1).join(", ") + ", and " + nums[nums.length - 1];
  }

  function renderSets(host, onPick){
    if (!host) return;
    const current = savedSet();
    host.innerHTML = SETS.map(s =>
      '<button type="button" class="den-set" data-set="'+s.id+'" aria-pressed="'+(s.id===current)+'">'+
      previewSVG(s.id)+'<b>'+s.name+'</b><small>'+s.blurb+'</small></button>'
    ).join("");
    host.addEventListener("click", e => {
      const btn = e.target.closest("[data-set]");
      if (!btn) return;
      remember(btn.dataset.set);
      host.querySelectorAll("[data-set]").forEach(b => b.setAttribute("aria-pressed", String(b === btn)));
      document.querySelectorAll("[data-dice-sets]").forEach(other => {
        if (other === host) return;
        other.querySelectorAll("[data-set]").forEach(b => b.setAttribute("aria-pressed", String(b.dataset.set === btn.dataset.set)));
      });
      if (onPick) onPick(btn.dataset.set);
      document.dispatchEvent(new CustomEvent("diceset", {detail: btn.dataset.set}));
    });
  }

  function face(set, sides, value, extra){
    return '<div class="den-face'+(extra||"")+'">'+dieSVG(set, sides, value)+'</div>';
  }

  function initDen(){
    const root = document.getElementById("dice-den");
    if (!root) return;
    let set = savedSet();
    let sides = 20;
    let count = 1;
    let mod = 0;
    let mode = "normal";
    let history = [];
    const faces = document.getElementById("den-faces");
    const totalEl = document.getElementById("den-total");
    const wordsEl = document.getElementById("den-words");
    const noteEl = document.getElementById("den-note");
    const notationEl = document.getElementById("den-notation");
    const hist = document.getElementById("den-history");
    const histWrap = document.getElementById("den-history-wrap");

    const meaning = window.DiceMeaning.attach({
      prefix: "den",
      before: document.querySelector("#dice-den .den-dice-row"),
      after: faces.closest(".den-stage")
    });
    renderSets(document.getElementById("den-sets"), id => { set = id; paintIdle(); });
    document.addEventListener("diceset", e => { set = e.detail; });

    function notation(){
      return count + "d" + sides + (mod ? signed(mod) : "");
    }
    function syncMode(){
      const allowed = sides === 20 && count === 1;
      document.querySelectorAll("[data-mode]").forEach(b => {
        b.disabled = !allowed;
        if (!allowed && b.dataset.mode !== "normal") b.setAttribute("aria-pressed", "false");
      });
      if (!allowed) mode = "normal";
      document.querySelectorAll("[data-mode]").forEach(b => b.setAttribute("aria-pressed", String(b.dataset.mode === mode)));
      document.getElementById("den-mode-help").textContent = allowed
        ? "Advantage keeps the higher d20. Disadvantage keeps the lower one."
        : "Advantage and disadvantage work when you roll one d20.";
      notationEl.textContent = notation() + (mode !== "normal" ? " (" + mode + ")" : "");
      document.querySelectorAll("[data-sides]").forEach(b => b.setAttribute("aria-pressed", String(Number(b.dataset.sides) === sides)));
      document.getElementById("den-count").value = String(count);
      document.getElementById("den-mod").value = String(mod);
    }
    function paintIdle(){
      meaning.hide();
      faces.innerHTML = face(set, sides, sides === 20 ? 20 : sides, "");
      totalEl.textContent = "✦";
      wordsEl.textContent = "Pick a die, build a pool like 2d6 + 3, then press Roll.";
      noteEl.textContent = "";
      noteEl.className = "den-note";
    }

    document.querySelectorAll("[data-sides]").forEach(b => b.addEventListener("click", () => {
      sides = Number(b.dataset.sides);
      syncMode();
    }));
    document.getElementById("den-count").addEventListener("input", e => {
      count = Math.max(1, Math.min(10, Number(e.target.value) || 1));
      syncMode();
    });
    document.getElementById("den-mod").addEventListener("input", e => {
      mod = Math.max(-20, Math.min(20, Number(e.target.value) || 0));
      syncMode();
    });
    document.querySelectorAll("[data-mode]").forEach(b => b.addEventListener("click", () => {
      if (b.disabled) return;
      mode = b.dataset.mode;
      syncMode();
    }));

    function burst(kind){
      const layer = document.getElementById("den-burst");
      layer.innerHTML = "";
      if (kind !== "sparkle") return;
      for (let i = 0; i < 8; i++) {
        const s = document.createElement("span");
        s.textContent = i % 2 ? "✦" : "✧";
        s.style.left = (8 + i * 11) + "%";
        s.style.top = (20 + (i % 3) * 18) + "%";
        layer.appendChild(s);
      }
    }

    document.getElementById("den-roll").addEventListener("click", () => {
      const special = sides === 20 && count === 1 && mode !== "normal";
      let rolls, kept, dropped = [];
      if (special) {
        rolls = [window.DiceDenArt.rollDie(20), window.DiceDenArt.rollDie(20)];
        const keepHigh = mode === "advantage";
        const keptValue = keepHigh ? Math.max(...rolls) : Math.min(...rolls);
        const idx = rolls.indexOf(keptValue);
        kept = [keptValue];
        dropped = rolls.map((v, i) => i !== idx);
      } else {
        rolls = Array.from({length: count}, () => window.DiceDenArt.rollDie(sides));
        kept = rolls.slice();
      }
      const sum = kept.reduce((a, b) => a + b, 0);
      const total = sum + mod;
      const natural = sides === 20 && count === 1 ? kept[0] : null;

      faces.innerHTML = rolls.map((v, i) => {
        let extra = " rolling";
        if (special && dropped[i]) extra += " dropped";
        if (!special || !dropped[i]) {
          if (sides === 20 && v === 20 && (count === 1 || true)) extra += " sparkle";
          if (sides === 20 && v === 1) extra += " sad";
        }
        return face(set, sides, v, extra);
      }).join("");

      totalEl.textContent = String(total);
      let words;
      if (special) {
        words = "You rolled " + rolls[0] + " and " + rolls[1] + " with " + mode + ". You kept " + kept[0] + ".";
      } else {
        words = "You rolled " + wordsJoin(rolls) + ".";
      }
      if (mod) words += " Then you " + (mod > 0 ? "added " + mod : "subtracted " + Math.abs(mod)) + ".";
      words += " The total is " + (special ? kept[0] : rolls.join(" + "));
      if (mod) words += signed(mod);
      words += " = " + total + ".";
      wordsEl.textContent = words;

      noteEl.className = "den-note";
      noteEl.textContent = "";
      if (natural === 20) {
        noteEl.textContent = "Natural 20! Sparkle! An attack with this roll is a critical hit.";
        noteEl.className = "den-note crit";
        burst("sparkle");
      } else if (natural === 1) {
        noteEl.textContent = "Natural 1. Oh no! An attack with this roll misses.";
        noteEl.className = "den-note oops";
        burst("");
      } else burst("");

      meaning.show({sides:sides, count:count, mod:mod, mode:special ? mode : "normal", rolls:rolls.slice(), kept:kept.slice()});
      const label = notation() + (special ? " (" + mode + ")" : "");
      history.unshift({label, total, words});
      history = history.slice(0, 12);
      hist.innerHTML = history.map(h => '<li><b>'+h.label+' → '+h.total+'</b><br>'+h.words+'</li>').join("");
      histWrap.hidden = false;
    });

    document.getElementById("den-clear").addEventListener("click", () => {
      history = [];
      hist.innerHTML = "";
      histWrap.hidden = true;
    });

    syncMode();
    paintIdle();
    initLessons(() => set);
  }

  function pct(x){ return (Math.round(x * 1000) / 10).toFixed(1).replace(/\.0$/, "") + "%"; }

  function bars(host, labels, values, hot){
    const max = Math.max(...values, 0.0001);
    host.innerHTML = labels.map((lab, i) => {
      const h = Math.max(2, Math.round(values[i] / max * 100));
      return '<div class="den-bar'+(hot && hot(lab, i) ? " hot" : "")+'"><i style="height:'+h+'%"></i><span>'+lab+'</span></div>';
    }).join("");
  }

  function initLessons(getSet){
    const uses = {
      4: "A d4 is a little pyramid. It rolls 1 to 4. Small weapons, like a dagger, often use it for damage.",
      6: "A d6 is the cube from many board games. It rolls 1 to 6. Shortswords and some spells use it.",
      8: "A d8 rolls 1 to 8. Longswords and rapiers often use it for damage.",
      10: "A d10 rolls 1 to 10. A 0 on the die usually means 10. Heavy crossbows can use it.",
      12: "A d12 rolls 1 to 12. A greataxe often uses it for damage.",
      20: "A d20 rolls 1 to 20. You roll it to see if an attack, check, or save succeeds.",
      100: "A d100 rolls 1 to 100. It is often two ten-sided dice: one for tens and one for ones. Tables of treasure or wild magic sometimes use it."
    };
    const useHost = document.getElementById("use-dice");
    if (useHost) {
      const sides = [4,6,8,10,12,20,100];
      useHost.innerHTML = sides.map(s => '<button type="button" class="den-use" data-use="'+s+'" aria-pressed="'+(s===20)+'">'+dieSVG(getSet(), s, s)+'<b>d'+s+'</b></button>').join("");
      const out = document.getElementById("use-text");
      out.textContent = uses[20];
      useHost.addEventListener("click", e => {
        const b = e.target.closest("[data-use]");
        if (!b) return;
        useHost.querySelectorAll("[data-use]").forEach(x => x.setAttribute("aria-pressed", String(x === b)));
        out.textContent = uses[Number(b.dataset.use)];
      });
      document.addEventListener("diceset", () => {
        useHost.querySelectorAll("[data-use]").forEach(b => {
          const s = Number(b.dataset.use);
          b.innerHTML = dieSVG(getSet(), s, s) + '<b>d'+s+'</b>';
        });
      });
    }

    // Histogram
    const histState = {counts:{}, rolls:0, dice:2, sides:6};
    const histBars = document.getElementById("hist-bars");
    const histText = document.getElementById("hist-text");
    function histRange(){
      const min = histState.dice;
      const max = histState.dice * histState.sides;
      const labels = [];
      for (let i = min; i <= max; i++) labels.push(i);
      return labels;
    }
    function drawHist(){
      const labels = histRange();
      const values = labels.map(n => histState.counts[n] || 0);
      bars(histBars, labels, values);
      if (!histState.rolls) {
        histText.textContent = "No rolls yet. Press a button to start filling the chart.";
        return;
      }
      const top = labels.reduce((a, b) => (histState.counts[b]||0) > (histState.counts[a]||0) ? b : a, labels[0]);
      if (histState.dice === 1) {
        histText.textContent = "After " + histState.rolls + " rolls of one d" + histState.sides + ", the bars should look fairly even. Each number has the same chance: 1 in " + histState.sides + ".";
      } else {
        histText.textContent = "After " + histState.rolls + " rolls of " + histState.dice + "d" + histState.sides + ", the middle is usually taller. The most common total so far is " + top + ". Middle totals can happen in more ways than very low or very high totals.";
      }
    }
    function addRolls(n){
      for (let i = 0; i < n; i++) {
        let sum = 0;
        for (let d = 0; d < histState.dice; d++) sum += window.DiceDenArt.rollDie(histState.sides);
        histState.counts[sum] = (histState.counts[sum] || 0) + 1;
        histState.rolls++;
      }
      drawHist();
    }
    function resetHist(){
      histState.counts = {};
      histState.rolls = 0;
      drawHist();
    }
    const diceSel = document.getElementById("hist-dice");
    const sideSel = document.getElementById("hist-sides");
    if (diceSel) {
      diceSel.addEventListener("change", () => { histState.dice = Number(diceSel.value); resetHist(); });
      sideSel.addEventListener("change", () => { histState.sides = Number(sideSel.value); resetHist(); });
      document.getElementById("hist-10").addEventListener("click", () => addRolls(10));
      document.getElementById("hist-100").addEventListener("click", () => addRolls(100));
      document.getElementById("hist-1000").addEventListener("click", () => addRolls(1000));
      document.getElementById("hist-reset").addEventListener("click", resetHist);
      drawHist();
    }

    // Averages
    const avgOut = document.getElementById("avg-out");
    const avgMod = document.getElementById("avg-mod");
    const avgDie = document.getElementById("avg-die");
    let avgSum = 0, avgN = 0;
    function showAvg(){
      const sides = Number(avgDie.value);
      const mod = Number(avgMod.value);
      const avg = (sides + 1) / 2;
      const shifted = avg + mod;
      let text = "A d" + sides + " averages (1 + " + sides + ") ÷ 2 = " + avg + ".";
      if (sides === 6) text = "A d6 averages (1 + 2 + 3 + 4 + 5 + 6) ÷ 6 = 21 ÷ 6 = 3.5. The shortcut is (1 + 6) ÷ 2 = 3.5.";
      text += " A modifier of " + (mod >= 0 ? "+" + mod : "−" + Math.abs(mod)) + " shifts that average to " + shifted + ".";
      if (avgN) text += " Your " + avgN + " practice rolls averaged " + (avgSum / avgN).toFixed(2) + " before the modifier.";
      avgOut.textContent = text;
    }
    if (avgOut) {
      avgDie.addEventListener("change", () => { avgSum = 0; avgN = 0; showAvg(); });
      avgMod.addEventListener("input", showAvg);
      document.getElementById("avg-roll").addEventListener("click", () => {
        const sides = Number(avgDie.value);
        for (let i = 0; i < 20; i++) { avgSum += window.DiceDenArt.rollDie(sides); avgN++; }
        showAvg();
      });
      showAvg();
    }

    // Chance to hit
    const dc = document.getElementById("hit-dc");
    const hm = document.getElementById("hit-mod");
    const attack = document.getElementById("hit-attack");
    function needText(){
      const target = Number(dc.value);
      const mod = Number(hm.value);
      document.getElementById("hit-dc-out").textContent = String(target);
      document.getElementById("hit-mod-out").textContent = (mod >= 0 ? "+" : "−") + Math.abs(mod);
      const need = target - mod;
      let success = 0;
      for (let r = 1; r <= 20; r++) {
        let ok = r + mod >= target;
        if (attack.checked) {
          if (r === 1) ok = false;
          if (r === 20) ok = true;
        }
        if (ok) success++;
      }
      const chance = success / 20;
      document.getElementById("hit-chance").textContent = pct(chance);
      let explain;
      if (attack.checked) {
        explain = "This is an attack roll. A natural 20 always hits, and a natural 1 always misses. ";
      } else {
        explain = "This is a check or save. You succeed when the d20 plus the modifier is at least the target. ";
      }
      if (need <= 1 && !attack.checked) explain += "You only need 1 or more, so every roll succeeds.";
      else if (need > 20 && !attack.checked) explain += "You would need " + need + ", which is higher than 20, so no roll succeeds.";
      else explain += "Without the special 1 and 20 rule, you need a " + need + " or higher on the d20. ";
      explain += success + " of the 20 faces succeed, so the chance is " + success + " ÷ 20 = " + pct(chance) + ".";
      document.getElementById("hit-explain").textContent = explain;
      const labels = [];
      const vals = [];
      for (let r = 1; r <= 20; r++) {
        labels.push(r);
        let ok = r + mod >= target;
        if (attack.checked) {
          if (r === 1) ok = false;
          if (r === 20) ok = true;
        }
        vals.push(ok ? 1 : 0.15);
      }
      bars(document.getElementById("hit-bars"), labels, vals, (lab) => {
        const r = Number(lab);
        let ok = r + mod >= target;
        if (attack.checked) { if (r === 1) ok = false; if (r === 20) ok = true; }
        return ok;
      });
    }
    if (dc) {
      [dc, hm, attack].forEach(el => el.addEventListener("input", needText));
      needText();
    }

    // Advantage chart
    function advChance(target, mod, kind, isAttack){
      let hits = 0, total = 0;
      for (let a = 1; a <= 20; a++) {
        for (let b = 1; b <= 20; b++) {
          const kept = kind === "advantage" ? Math.max(a, b) : kind === "disadvantage" ? Math.min(a, b) : a;
          if (kind === "normal" && b !== 1) continue;
          let ok = kept + mod >= target;
          if (isAttack) {
            if (kept === 1) ok = false;
            if (kept === 20) ok = true;
          }
          if (ok) hits++;
          total++;
        }
      }
      return hits / total;
    }
    const advTarget = document.getElementById("adv-target");
    const advMod = document.getElementById("adv-mod");
    function drawAdv(){
      const target = Number(advTarget.value);
      const mod = Number(advMod.value);
      document.getElementById("adv-target-out").textContent = String(target);
      document.getElementById("adv-mod-out").textContent = (mod >= 0 ? "+" : "−") + Math.abs(mod);
      const n = advChance(target, mod, "normal", true);
      const a = advChance(target, mod, "advantage", true);
      const d = advChance(target, mod, "disadvantage", true);
      document.getElementById("adv-normal").textContent = pct(n);
      document.getElementById("adv-adv").textContent = pct(a);
      document.getElementById("adv-dis").textContent = pct(d);
      bars(document.getElementById("adv-bars"), ["Normal", "Advantage", "Disadvantage"], [n, a, d]);
      document.getElementById("adv-text").textContent =
        "To hit " + target + " with " + (mod >= 0 ? "+" + mod : "−" + Math.abs(mod)) +
        ", a normal attack succeeds " + pct(n) + " of the time. Advantage raises that to " + pct(a) +
        ". Disadvantage lowers it to " + pct(d) + ". These chances count a natural 20 as a hit and a natural 1 as a miss.";
    }
    if (advTarget) {
      advTarget.addEventListener("input", drawAdv);
      advMod.addEventListener("input", drawAdv);
      drawAdv();
    }

    // Crits
    const critOut = document.getElementById("crit-out");
    function drawCrit(){
      const n = 1/20;
      const a = 1 - Math.pow(19/20, 2);
      const d = 1/400;
      document.getElementById("crit-n").textContent = pct(n);
      document.getElementById("crit-a").textContent = pct(a);
      document.getElementById("crit-d").textContent = pct(d);
      bars(document.getElementById("crit-bars"), ["Normal", "Advantage", "Disadvantage"], [n, a, d]);
      critOut.textContent = "A natural 20 is 1 of 20 faces, so 5%. With advantage you roll two d20s and keep the higher one, so you crit if either die is 20: 39 out of 400 rolls, about 9.8%. With disadvantage you keep the lower die, so both dice must be 20: 1 out of 400, or 0.25%.";
    }
    if (critOut) drawCrit();

    // Expected damage
    const dmgDie = document.getElementById("dmg-die");
    const dmgCount = document.getElementById("dmg-count");
    const dmgMod = document.getElementById("dmg-mod");
    const dmgAc = document.getElementById("dmg-ac");
    const dmgAtk = document.getElementById("dmg-atk");
    function drawDmg(){
      const sides = Number(dmgDie.value);
      const n = Number(dmgCount.value);
      const mod = Number(dmgMod.value);
      const ac = Number(dmgAc.value);
      const atk = Number(dmgAtk.value);
      document.getElementById("dmg-ac-out").textContent = String(ac);
      document.getElementById("dmg-atk-out").textContent = (atk >= 0 ? "+" : "−") + Math.abs(atk);
      const avg = n * (sides + 1) / 2 + mod;
      const hit = advChance(ac, atk, "normal", true);
      const expected = hit * Math.max(0, avg);
      document.getElementById("dmg-out").textContent =
        "Average damage on a hit is " + n + "d" + sides + (mod ? signed(mod) : "") + " = " + avg.toFixed(1) +
        ". The chance to hit AC " + ac + " with " + (atk >= 0 ? "+" + atk : "−" + Math.abs(atk)) + " is " + pct(hit) +
        ". Expected damage per attack is " + pct(hit) + " × " + avg.toFixed(1) + " = " + expected.toFixed(2) +
        ". That average includes misses, which deal 0.";
    }
    if (dmgDie) {
      [dmgDie, dmgCount, dmgMod, dmgAc, dmgAtk].forEach(el => el.addEventListener("input", drawDmg));
      drawDmg();
    }
  }

  function upgradeDicePage(){
    const form = document.getElementById("dice-form");
    if (!form || document.getElementById("dice-den")) return;
    const host = document.createElement("div");
    host.id = "dice-page-sets";
    host.className = "den-sets";
    host.setAttribute("data-dice-sets", "");
    const roller = document.getElementById("roller");
    const title = document.getElementById("roller-title");
    if (title) title.insertAdjacentElement("afterend", host);
    else roller.prepend(host);
    let set = savedSet();
    renderSets(host, id => { set = id; });
    const result = document.getElementById("roll-result");
    const stage = document.createElement("div");
    stage.className = "den-mini";
    stage.id = "dice-page-faces";
    result.parentElement.insertBefore(stage, result);
    const meaning = window.DiceMeaning.attach({
      prefix: "dice-page",
      before: form.querySelector('button[type="submit"]'),
      after: result
    });
    form.addEventListener("diceroll", e => meaning.show(e.detail));

    form.addEventListener("submit", () => {
      setTimeout(() => {
        const text = result.textContent;
        const sides = Number(form.querySelector('input[name="sides"]:checked').value);
        let rolls = [];
        const adv = text.match(/Rolled (\d+) and (\d+) with (advantage|disadvantage)/);
        const plain = text.match(/Rolled: ([0-9, ]+)\./);
        if (adv) rolls = [Number(adv[1]), Number(adv[2])];
        else if (plain) rolls = plain[1].split(",").map(s => Number(s.trim()));
        stage.innerHTML = rolls.map(v => {
          let extra = " rolling";
          if (sides === 20 && v === 20) extra += " sparkle";
          if (sides === 20 && v === 1) extra += " sad";
          return face(savedSet(), sides, v, extra);
        }).join("");
      }, 0);
    });
  }

  document.addEventListener("DOMContentLoaded", () => {
    initDen();
    upgradeDicePage();
  });
})();
