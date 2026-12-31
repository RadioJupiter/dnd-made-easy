(() => {
  "use strict";

  document.querySelectorAll("[data-print]").forEach(button => {
    button.addEventListener("click", () => window.print());
  });

  function rollDie(sides) {
    if (window.crypto && window.crypto.getRandomValues) {
      const limit = Math.floor(4294967296 / sides) * sides;
      const values = new Uint32Array(1);
      do {
        window.crypto.getRandomValues(values);
      } while (values[0] >= limit);
      return (values[0] % sides) + 1;
    }
    return Math.floor(Math.random() * sides) + 1;
  }

  const diceForm = document.getElementById("dice-form");
  if (diceForm) {
    const count = document.getElementById("count");
    const modifier = document.getElementById("modifier");
    const mode = document.getElementById("mode");
    const result = document.getElementById("roll-result");
    const history = document.getElementById("history");
    const historyWrap = document.getElementById("history-wrap");
    const help = document.getElementById("mode-help");
    const originalHelp = help.innerHTML;
    let lastText = "";
    let historyItems = [];

    const sidesNow = () => Number(diceForm.querySelector('input[name="sides"]:checked').value);

    function updateMode() {
      const allowed = sidesNow() === 20 && Number(count.value) === 1;
      mode.disabled = !allowed;
      if (!allowed) mode.value = "normal";
      help.innerHTML = allowed ? originalHelp : "Advantage and disadvantage are available when rolling one d20.";
    }

    diceForm.addEventListener("change", updateMode);
    count.addEventListener("input", updateMode);

    function signed(n) {
      return n < 0 ? " − " + Math.abs(n) : " + " + n;
    }

    function addText(tag, text, className) {
      const el = document.createElement(tag);
      el.textContent = text;
      if (className) el.className = className;
      return el;
    }

    diceForm.addEventListener("submit", event => {
      event.preventDefault();
      if (!diceForm.reportValidity()) return;
      const sides = sidesNow();
      const n = Number(count.value);
      const mod = Number(modifier.value);
      if (!Number.isInteger(n) || n < 1 || n > 10 || !Number.isInteger(mod) || mod < -20 || mod > 20) return;

      let rolls;
      let kept;
      let detail;
      const special = sides === 20 && n === 1 && mode.value !== "normal";
      if (special) {
        rolls = [rollDie(20), rollDie(20)];
        kept = [mode.value === "advantage" ? Math.max(...rolls) : Math.min(...rolls)];
        detail = "Rolled " + rolls.join(" and ") + " with " + mode.value + ". Kept " + kept[0] + ".";
      } else {
        rolls = Array.from({length: n}, () => rollDie(sides));
        kept = rolls;
        detail = "Rolled: " + rolls.join(", ") + ".";
      }
      const total = kept.reduce((sum, value) => sum + value, 0) + mod;
      const notation = n + "d" + sides + (mod ? signed(mod) : "") + (special ? " (" + mode.value + ")" : "");

      result.replaceChildren(addText("p", String(total), "total"), addText("p", notation, "notation"));
      result.appendChild(addText("p", detail + (mod ? " Then" + signed(mod) + "." : "")));
      if (sides === 20 && n === 1 && (kept[0] === 20 || kept[0] === 1)) {
        result.appendChild(addText("p", kept[0] === 20
          ? "Natural 20! An attack with this roll is a critical hit."
          : "Natural 1! An attack with this roll misses.", "natural"));
      }

      diceForm.dispatchEvent(new CustomEvent("diceroll", {
        detail: {sides: sides, count: n, mod: mod, mode: special ? mode.value : "normal", rolls: rolls, kept: kept}
      }));

      if (lastText) {
        historyItems.unshift(lastText);
        historyItems = historyItems.slice(0, 8);
        history.replaceChildren(...historyItems.map(item => addText("li", item)));
        historyWrap.hidden = false;
      }
      lastText = notation + " → " + total + " [" + rolls.join(", ") + "]";
    });

    document.getElementById("clear-history").addEventListener("click", () => {
      historyItems = [];
      history.replaceChildren();
      historyWrap.hidden = true;
      lastText = "";
    });
    updateMode();
  }

  const sheet = document.getElementById("character-form");
  if (sheet) {
    const key = "dnd-made-easy-character";
    const status = document.getElementById("sheet-status");
    const fields = Array.from(sheet.querySelectorAll("input, textarea"));
    try {
      const saved = JSON.parse(localStorage.getItem(key) || "{}");
      fields.forEach(field => {
        if (typeof saved[field.name] === "string") field.value = saved[field.name];
      });
    } catch (_) {
      status.textContent = "This browser can't save your sheet. You can still fill it in and print it.";
    }
    sheet.addEventListener("input", () => {
      const data = {};
      fields.forEach(field => { data[field.name] = field.value; });
      try {
        localStorage.setItem(key, JSON.stringify(data));
        status.textContent = "Saved in this browser.";
      } catch (_) {
        status.textContent = "This browser can't save your sheet. Print it to keep a copy.";
      }
    });
    sheet.addEventListener("submit", event => event.preventDefault());
    document.getElementById("clear-sheet").addEventListener("click", () => {
      if (!window.confirm("Clear everything on this character sheet?")) return;
      fields.forEach(field => { field.value = ""; });
      try {
        localStorage.removeItem(key);
        status.textContent = "Sheet cleared.";
      } catch (_) {
        status.textContent = "Sheet cleared, but this browser couldn't remove its saved copy.";
      }
    });
  }

  const search = document.getElementById("glossary-search");
  if (search) {
    const terms = Array.from(document.querySelectorAll(".glossary .term"));
    const status = document.getElementById("glossary-status");
    search.addEventListener("input", () => {
      const query = search.value.trim().toLowerCase();
      let shown = 0;
      terms.forEach(term => {
        const match = term.textContent.toLowerCase().includes(query);
        term.hidden = !match;
        if (match) shown++;
      });
      status.textContent = !query ? "" : shown ? shown + (shown === 1 ? " word found." : " words found.") : "No words found. Try a different word.";
    });
  }
})();
