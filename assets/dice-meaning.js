(() => {
  "use strict";
  const KEY = "dnd-made-easy-dice-purpose";
  const PURPOSES = [
    ["explore","Just exploring"],
    ["attack","Attack roll"],
    ["check","Ability/skill check"],
    ["save","Saving throw"],
    ["damage","Damage"],
    ["initiative","Initiative"]
  ];
  // SRD 5.1 values.
  const DCS = [[5,"Very Easy"],[10,"Easy"],[15,"Medium"],[20,"Hard"],[25,"Very Hard"],[30,"Nearly Impossible"]];
  const TARGETS = [
    [10,"Unarmored commoner"],
    [12,"Bandit"],
    [15,"Goblin"],
    [18,"Knight in plate"],
    [20,"Plate armor + shield"],
    [22,"Ancient red dragon"]
  ];

  let purpose = "explore";
  try {
    const saved = localStorage.getItem(KEY);
    if (PURPOSES.some(p => p[0] === saved)) purpose = saved;
  } catch (_) {}

  const esc = s => String(s).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
  const p = text => '<p>' + esc(text) + '</p>';
  const nameOf = id => (PURPOSES.find(x => x[0] === id) || PURPOSES[0])[1];
  function num(n){ return n < 0 ? "−" + Math.abs(n) : String(n); }
  function percent(x){
    if (x <= 0) return "0%";
    if (x >= 1) return "100%";
    const v = x * 100;
    if (v < 0.01) return "less than 0.01%";
    return String(Math.round(v * 100) / 100) + "%";
  }

  function distribution(r){
    const n = r.special ? 1 : r.count;
    let dist = new Map([[r.mod, 1]]);
    if (r.special) {
      dist = new Map();
      for (let a = 1; a <= 20; a++) for (let b = 1; b <= 20; b++) {
        const v = (r.mode === "advantage" ? Math.max(a,b) : Math.min(a,b)) + r.mod;
        dist.set(v, (dist.get(v) || 0) + 1/400);
      }
      return dist;
    }
    for (let d = 0; d < n; d++) {
      const next = new Map();
      for (const [sum, prob] of dist) {
        for (let f = 1; f <= r.sides; f++) next.set(sum+f, (next.get(sum+f)||0) + prob/r.sides);
      }
      dist = next;
    }
    return dist;
  }

  function chanceHTML(r){
    let chance = 0;
    for (const [v, prob] of distribution(r)) if (v >= r.total) chance += prob;
    chance = Math.min(1, chance);
    const how = r.special ? " with " + r.mode : "";
    const which = r.mod ? " (including your modifier)" : "";
    return '<p class="meaning-chance">Chance to roll ' + esc(num(r.total)) + ' or higher' + esc(how+which) + ': <b>' + esc(percent(chance)) + '</b>.</p>';
  }

  function chips(items){
    return '<ul class="meaning-chips">' + items.map(i =>
      '<li class="' + (i.ok ? "yes" : "no") + '"><span aria-hidden="true">' + (i.ok ? "✓" : "×") + '</span> ' +
      esc(i.label) + '<span class="meaning-sr">: ' + esc(i.ok ? i.yes : i.noText) + '</span></li>'
    ).join("") + '</ul>';
  }

  function dcHTML(r){
    const t = r.total;
    const met = DCS.filter(d => t >= d[0]);
    const missed = DCS.filter(d => t < d[0]);
    let text;
    if (!met.length) text = "Your " + num(t) + " doesn't reach any standard DC. The lowest is Very Easy 5.";
    else {
      const top = met[met.length-1];
      const label = top[1] + " " + top[0];
      if (met.length === 1) text = "Your " + num(t) + " meets or beats " + label + ".";
      else if (!missed.length) text = "Amazing! Your " + num(t) + " meets or beats every standard DC, all the way up to " + label + ".";
      else text = "Your " + num(t) + " meets or beats Very Easy 5 through " + label + ".";
      if (missed.length) text += " It is below " + missed[0][1] + " " + missed[0][0] + ".";
    }
    if (r.purpose === "attack") return p("As a difficulty check: " + text);
    if (r.purpose === "initiative") return p("Initiative doesn't use a DC. To compare: " + text);
    return p(text) + chips(DCS.map(d => ({ok:t >= d[0], label:d[1] + " " + d[0], yes:"met", noText:"not met"})));
  }

  function attackHTML(r){
    const natural = r.kept[0];
    if (natural === 20) {
      return '<p class="meaning-special">Natural 20! Critical hit! ✨ This attack always hits. Roll twice as many damage dice, then add your damage modifier only once. For example, 1d8 + 3 becomes 2d8 + 3.</p>' +
        p("A natural 20 hits a goblin (AC 15), a knight in plate (AC 18), and even a hero in plate armor with a shield (AC 20).");
    }
    if (natural === 1) {
      return '<p class="meaning-special">Natural 1! Automatic miss. On an attack, a natural 1 always misses, whatever your modifier is.</p>';
    }
    const hits = TARGETS.filter(t => r.total >= t[0]);
    let text;
    if (!hits.length) text = "This attack misses all the usual targets below. An attack hits when its total meets or beats the target's Armor Class (AC).";
    else text = "This attack hits any target with AC " + num(r.total) + " or lower.";
    return p(text) + chips(TARGETS.map(t => ({ok:r.total >= t[0], label:t[1] + " (AC " + t[0] + ")", yes:"hit", noText:"miss"})));
  }

  function saveHTML(r){
    const t = r.total;
    let text;
    if (t < 10) text = "You probably wouldn't resist. This is a low saving throw.";
    else if (t < 15) text = "You might resist an easier danger, but a typical Medium saving throw (DC 15) would still affect you.";
    else if (t < 20) text = "You would likely resist a typical danger. This meets or beats a Medium saving throw (DC 15).";
    else if (t < 25) text = "You would likely resist many dangers, including a Hard saving throw (DC 20).";
    else text = "You would resist almost any saving throw. This is a very strong result.";
    const ex = t >= 21
      ? "For example, you would succeed against a mage's spell (DC 14) and an adult red dragon's fire breath (DC 21)."
      : t >= 14
        ? "For example, you would succeed against a mage's spell (DC 14), but fail against an adult red dragon's fire breath (DC 21)."
        : "For example, you would fail against a mage's spell (DC 14) and an adult red dragon's fire breath (DC 21).";
    return p(text) + p(ex);
  }

  function initiativeHTML(r){
    const t = r.total;
    let earlier = 0;
    for (let f = 1; f <= 20; f++) if (t > f) earlier++;
    let later = 0;
    for (let f = 1; f <= 20; f++) if (t < f) later++;
    let text;
    if (t >= 16) text = "You would probably go early in the fight.";
    else if (t >= 8) text = "You would probably go somewhere in the middle.";
    else text = "You would probably go late in the fight.";
    const compare = "Against a creature with no initiative bonus, you would go first " + percent(earlier/20) +
      " of the time and second " + percent(later/20) + " of the time." +
      (t >= 1 && t <= 20 ? " The remaining 5% is a tie, which the table resolves." : "");
    let goblin = 0;
    for (let f = 1; f <= 20; f++) if (t > f + 2) goblin++;
    return p(text + " Highest initiative goes first.") +
      p(compare + " Against a goblin, which adds +2, you would go first " + percent(goblin/20) + " of the time.");
  }

  function damageExample(t, explicit){
    const damage = Math.max(0,t);
    const start = explicit ? "" : "If this were damage, ";
    if (t <= 0) return (explicit ? "This deals 0 damage." : "If this were damage, it would deal 0.") + (t < 0 ? " Damage can't go below 0." : "");
    let ex;
    if (damage >= 7) {
      ex = num(damage) + " damage would knock out a goblin, which has 7 HP.";
      if (damage >= 59) {
        ex += damage >= 256
          ? (damage >= 546 ? " It would even knock out an ancient red dragon (546 HP)!" : " It would knock out an adult red dragon (256 HP)!")
          : " It would knock out an ogre (59 HP) too!";
      }
    } else if (damage >= 4) {
      ex = num(damage) + " damage would knock out a kobold, which has 5 HP.";
      if (damage < 5) ex = num(damage) + " damage would leave a goblin with " + (7-damage) + " of its 7 HP.";
    } else {
      ex = num(damage) + " damage would leave a goblin with " + (7-damage) + " of its 7 HP.";
    }
    return start + ex + (explicit ? " (A fresh monster with full HP and no resistance.)" : "");
  }

  function averageHTML(r){
    const n = r.special ? 1 : r.count;
    const avg = n * (r.sides + 1) / 2 + r.mod;
    const min = n + r.mod;
    const max = n * r.sides + r.mod;
    let average = avg;
    if (r.special) {
      let sum = 0;
      for (const [v, prob] of distribution(r)) sum += v * prob;
      average = Math.round(sum * 100) / 100;
    }
    const spread = Math.sqrt(n * (r.sides * r.sides - 1) / 12);
    const diff = r.total - average;
    const tolerance = spread * 0.5;
    const level = Math.abs(diff) <= tolerance ? "around average" : diff > 0 ? "above average" : "below average";
    let html = p(num(r.total) + " is " + level + ". This roll averages " + num(average) + " and can be anywhere from " + num(min) + " to " + num(max) + ".");
    const explicit = r.purpose === "damage";
    if (!explicit && ["attack","check","save","initiative"].includes(r.purpose)) {
      html = p(nameOf(r.purpose) + " normally uses one d20. " + "Here is how this roll compares with its average.") + html;
    }
    html += p(damageExample(r.total, explicit));
    if (!explicit && r.purpose === "explore" && r.sides === 100 && r.count === 1 && !r.mod) {
      html += p("You could also use a d100 to pick entry " + r.total + " from a table of 100 surprises.");
    } else if (!explicit && r.purpose === "explore" && r.total > 0) {
      html += p("If this were healing, it would restore up to " + r.total + " hit points.");
    }
    if (r.sides === 20) html += chanceHTML(r);
    return html;
  }

  function breakdownHTML(r){
    let html = "";
    const sum = r.kept.reduce((a,b) => a+b,0);
    if (r.special) {
      const a = r.rolls[0], b = r.rolls[1];
      const other = a === b ? a : (r.kept[0] === a ? b : a);
      if (a === b) {
        html += p((r.mode === "advantage" ? "Advantage" : "Disadvantage") + " rolled two d20s. Both showed " + a + ", so you kept " + a + ".");
      } else if (r.mode === "advantage") {
        html += p("Advantage rolled two d20s and kept the higher one: " + r.kept[0] + " instead of " + other + ". That's " + (r.kept[0]-other) + " higher.");
      } else {
        html += p("Disadvantage rolled two d20s and kept the lower one: " + r.kept[0] + " instead of " + other + ". That's " + (other-r.kept[0]) + " lower.");
      }
    }
    if (r.mod) {
      const pool = r.count > 1 ? "Your " + r.count + " dice add up to " + sum + ". " : "";
      const action = r.mod > 0 ? "added " + r.mod : "took away " + Math.abs(r.mod);
      html += p(pool + "Your modifier " + action + ", changing " + num(sum) + " to " + num(r.total) + ". It moves every possible result " + (r.mod > 0 ? "up" : "down") + " by " + Math.abs(r.mod) + ".");
    } else if (r.count > 1) {
      html += p("You added your " + r.count + " dice together to get " + num(r.total) + ", with no modifier.");
    } else if (r.special) {
      html += p("There was no modifier, so your total stays " + num(r.total) + ".");
    }
    return html;
  }

  function explain(input){
    const r = Object.assign({}, input);
    r.special = r.sides === 20 && r.count === 1 && (r.mode === "advantage" || r.mode === "disadvantage");
    r.sum = r.kept.reduce((a,b) => a+b,0);
    r.total = r.sum + r.mod;
    r.purpose = purpose;
    let html = "";
    const singleD20 = r.sides === 20 && r.count === 1;
    if (singleD20 && purpose !== "damage") {
      if (purpose === "attack") {
        html += attackHTML(r);
        // Keep the attack card focused on AC, while also comparing with standard DCs.
        html += dcHTML(r);
      } else if (purpose === "save") {
        html += saveHTML(r) + dcHTML(r);
      } else if (purpose === "initiative") {
        html += initiativeHTML(r) + dcHTML(r);
      } else {
        html += dcHTML(r);
        if (purpose === "check") html += p("If the DM's DC is " + num(r.total) + " or lower, your ability or skill check succeeds.");
        else {
          const t = r.total;
          if (r.kept[0] === 20) html += p("As an attack, this natural 20 is a critical hit: you get to roll twice as many damage dice.");
          else if (r.kept[0] === 1) html += p("As an attack, this natural 1 is an automatic miss.");
          else if (t >= 18) html += p("As an attack, this would hit a goblin (AC 15) and a knight in plate (AC 18)" + (t >= 20 ? ", and a hero in plate with a shield (AC 20)." : "."));
          else if (t >= 15) html += p("As an attack, this would hit a goblin (AC 15), but miss a knight in plate (AC 18).");
          else html += p("As an attack, this would miss a goblin (AC 15) and a knight in plate (AC 18).");
        }
      }
      if (["check","save","initiative"].includes(purpose) && (r.kept[0] === 1 || r.kept[0] === 20)) {
        html += p("A natural " + r.kept[0] + " isn't an automatic " + (r.kept[0] === 20 ? "success" : "failure") + " here. Those special rules are for attack rolls" + (purpose === "save" ? ", and death saving throws have their own rules." : "."));
      }
      html += chanceHTML(r);
    } else {
      html += averageHTML(r);
    }
    html += breakdownHTML(r);

    const key = singleD20 && r.kept[0] === 20 ? "happy" : singleD20 && r.kept[0] === 1 ? "gentle" : "guide";
    const mascots = {"happy": "<svg class=\"mascot\" viewBox=\"0 0 100 100\" aria-hidden=\"true\" focusable=\"false\"><g stroke=\"#49356f\" stroke-width=\"3\" stroke-linejoin=\"round\" stroke-linecap=\"round\"><path d=\"M25 56 8 35l7 35 14 8m46-22 17-21-7 35-14 8\" fill=\"#a8e6d5\"/><path d=\"m30 32-4-17 16 10m28 7 4-17-16 10\" fill=\"#ffe99c\"/><path d=\"M71 78q22 7 20-12-9 8-20 1\" fill=\"#c7b0f0\"/><ellipse cx=\"50\" cy=\"57\" rx=\"32\" ry=\"31\" fill=\"#cdb8f3\"/><ellipse cx=\"50\" cy=\"73\" rx=\"15\" ry=\"10\" fill=\"#fff3c4\" stroke=\"none\"/><circle cx=\"38\" cy=\"55\" r=\"3.6\" fill=\"#302447\" stroke=\"none\"/><circle cx=\"62\" cy=\"55\" r=\"3.6\" fill=\"#302447\" stroke=\"none\"/><circle cx=\"39\" cy=\"54\" r=\"1.2\" fill=\"#fff\" stroke=\"none\"/><circle cx=\"63\" cy=\"54\" r=\"1.2\" fill=\"#fff\" stroke=\"none\"/><ellipse cx=\"29\" cy=\"64\" rx=\"6\" ry=\"3.5\" fill=\"#f5a9bd\" stroke=\"none\"/><ellipse cx=\"71\" cy=\"64\" rx=\"6\" ry=\"3.5\" fill=\"#f5a9bd\" stroke=\"none\"/><path d=\"M44 64q6 7 12 0\" fill=\"none\"/><ellipse cx=\"36\" cy=\"88\" rx=\"10\" ry=\"5\" fill=\"#cdb8f3\"/><ellipse cx=\"64\" cy=\"88\" rx=\"10\" ry=\"5\" fill=\"#cdb8f3\"/></g></svg>", "gentle": "<svg class=\"mascot\" viewBox=\"0 0 100 100\" aria-hidden=\"true\" focusable=\"false\"><g stroke=\"#49356f\" stroke-width=\"3\" stroke-linejoin=\"round\" stroke-linecap=\"round\"><path d=\"M13 77c-2-16 13-20 18-35C35 29 43 17 53 13c-3 15 13 20 20 32 7 12 16 18 14 32-2 15-72 15-74 0z\" fill=\"#a9e8d7\"/><path d=\"M29 49q3-10 10-15\" fill=\"none\" stroke=\"#fff\" stroke-width=\"5\"/><circle cx=\"38\" cy=\"55\" r=\"3.6\" fill=\"#302447\" stroke=\"none\"/><circle cx=\"62\" cy=\"55\" r=\"3.6\" fill=\"#302447\" stroke=\"none\"/><circle cx=\"39\" cy=\"54\" r=\"1.2\" fill=\"#fff\" stroke=\"none\"/><circle cx=\"63\" cy=\"54\" r=\"1.2\" fill=\"#fff\" stroke=\"none\"/><ellipse cx=\"29\" cy=\"64\" rx=\"6\" ry=\"3.5\" fill=\"#f5a9bd\" stroke=\"none\"/><ellipse cx=\"71\" cy=\"64\" rx=\"6\" ry=\"3.5\" fill=\"#f5a9bd\" stroke=\"none\"/><path d=\"M44 65q6 6 12 0\" fill=\"none\"/><path d=\"M76 20v10m-5-5h10\" fill=\"none\" stroke=\"#d477a0\"/></g></svg>", "guide": "<svg class=\"mascot\" viewBox=\"0 0 100 100\" aria-hidden=\"true\" focusable=\"false\"><g stroke=\"#49356f\" stroke-width=\"3\" stroke-linejoin=\"round\" stroke-linecap=\"round\"><path d=\"M22 39 17 16l22 13q11-5 22 0l22-13-5 23q14 24 7 39-6 17-35 17T15 78q-7-15 7-39z\" fill=\"#f5c9a9\"/><circle cx=\"37\" cy=\"51\" r=\"16\" fill=\"#fff8e8\"/><circle cx=\"63\" cy=\"51\" r=\"16\" fill=\"#fff8e8\"/><circle cx=\"38\" cy=\"52\" r=\"3.6\" fill=\"#302447\" stroke=\"none\"/><circle cx=\"62\" cy=\"52\" r=\"3.6\" fill=\"#302447\" stroke=\"none\"/><circle cx=\"39\" cy=\"51\" r=\"1.2\" fill=\"#fff\" stroke=\"none\"/><circle cx=\"63\" cy=\"51\" r=\"1.2\" fill=\"#fff\" stroke=\"none\"/><ellipse cx=\"29\" cy=\"67\" rx=\"6\" ry=\"3.5\" fill=\"#f5a9bd\" stroke=\"none\"/><ellipse cx=\"71\" cy=\"67\" rx=\"6\" ry=\"3.5\" fill=\"#f5a9bd\" stroke=\"none\"/><path d=\"m44 61 6-3 6 3-6 8z\" fill=\"#ffdc7a\"/><path d=\"M17 62q-8 15 5 20m61-20q8 15-5 20\" fill=\"#eab591\"/><path d=\"M36 91v-5m-5 5h9m19 0v-5m-4 5h9\" fill=\"none\"/></g></svg>"};
    const mascot = mascots[key];
    return '<div class="meaning-mascot">' + mascot + '</div><div class="meaning-body"><h3>What this means</h3><p class="meaning-kind">' +
      esc(nameOf(purpose)) + ' · ' + esc(r.count + "d" + r.sides) + ' → <b>' + esc(num(r.total)) + '</b></p>' + html + '</div>';
  }

  const controllers = [];
  function syncPickers(){
    controllers.forEach(c => c.buttons.forEach(b => b.setAttribute("aria-pressed", String(b.dataset.purpose === purpose))));
  }

  function attach(options){
    const picker = document.createElement("div");
    picker.className = "meaning-picker";
    picker.id = options.prefix + "-purpose";
    const labelId = picker.id + "-label";
    picker.innerHTML = '<div class="meaning-picker-title" id="' + labelId + '">What are you rolling for? <small>(optional)</small></div>' +
      '<div class="meaning-options" role="group" aria-labelledby="' + labelId + '">' +
      PURPOSES.map(x => '<button type="button" data-purpose="' + x[0] + '" aria-pressed="' + (x[0] === purpose) + '">' + x[1] + '</button>').join("") +
      '</div>';
    options.before.insertAdjacentElement("beforebegin", picker);

    const card = document.createElement("div");
    card.className = "meaning-card";
    card.id = options.prefix + "-meaning";
    card.hidden = true;
    card.setAttribute("aria-live","polite");
    card.setAttribute("aria-atomic","true");
    options.after.insertAdjacentElement("afterend", card);

    const c = {buttons:[...picker.querySelectorAll("[data-purpose]")], last:null};
    controllers.push(c);
    c.show = data => {
      c.last = data;
      card.innerHTML = explain(data);
      card.hidden = false;
      card.classList.remove("pop");
      void card.offsetWidth;
      card.classList.add("pop");
    };
    c.hide = () => { c.last = null; card.hidden = true; card.innerHTML = ""; };
    picker.addEventListener("click", e => {
      const b = e.target.closest("[data-purpose]");
      if (!b) return;
      purpose = b.dataset.purpose;
      try { localStorage.setItem(KEY,purpose); } catch (_) {}
      syncPickers();
      if (c.last) c.show(c.last);
    });
    return c;
  }

  window.addEventListener("storage", e => {
    if (e.key !== KEY) return;
    purpose = PURPOSES.some(x => x[0] === e.newValue) ? e.newValue : "explore";
    syncPickers();
    controllers.forEach(c => { if (c.last) c.show(c.last); });
  });

  window.DiceMeaning = {attach};
})();
