(() => {
  "use strict";
  const root = document.getElementById("reference-index");
  if (!root) return;
  const kind = root.dataset.kind, spells = kind === "spells";
  const $ = id => document.getElementById(id);
  const esc = window.escapeHTML;
  const form = $("index-controls"), search = $("index-search"), grid = $("index-grid");
  const filters = [...form.querySelectorAll("[data-filter]")];
  let data = [], details = null, detailPromise = null, filtered = [], shown = 0, timer;
  const PAGE = 18;
  const names = {str:"STR",dex:"DEX",con:"CON",int:"INT",wis:"WIS",cha:"CHA"};
  const cap = s => String(s || "").charAt(0).toUpperCase() + String(s || "").slice(1);
  const sign = n => (n >= 0 ? "+" : "−") + Math.abs(n);
  const mod = n => Math.floor((n - 10) / 2);
  const norm = s => String(s || "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/[’']/g,"");
  const fact = (label, value, wide=false) => '<div'+(wide?' class="wide"':'')+'><dt>'+label+'</dt><dd>'+value+'</dd></div>';

  function icon(item) {
    let key = spells ? "spell" : item.id === "mimic" ? "mimic" : item.type;
    if (key.startsWith("swarm")) key = "beast";
    return ($( "icon-" + key) || $("icon-monstrosity")).innerHTML;
  }
  function paragraphs(value) {
    const list = Array.isArray(value) ? value : [value];
    const format = s => esc(s).replace(/\*\*(.+?)\*\*/g,"<strong>$1</strong>")
      .replace(/(^|\s)[_*]([^_*\n]+)[_*](?=$|[\s.,;:!?])/g,"$1<em>$2</em>");
    return list.filter(Boolean).map(text => {
      let out = "", rows = [], bullets = [];
      const flushRows = () => {
        if (!rows.length) return;
        const clean = rows.filter(r => !/^\|?[\s:|-]+\|?$/.test(r));
        out += '<div class="table-wrap"><table>' + clean.map((r,i) => "<tr>" +
          r.replace(/^\|/,"").replace(/\|$/,"").split("|").map(c =>
            i === 0 ? '<th scope="col">'+format(c.trim())+"</th>" : "<td>"+format(c.trim())+"</td>").join("") + "</tr>").join("") + "</table></div>";
        rows = [];
      };
      const flushBullets = () => {
        if (bullets.length) out += "<ul>" + bullets.map(b => "<li>"+format(b)+"</li>").join("") + "</ul>";
        bullets = [];
      };
      for (const line of String(text).split("\n")) {
        if (/^\s*\|.*\|\s*$/.test(line)) { flushBullets(); rows.push(line.trim()); continue; }
        flushRows();
        if (/^\s*(?:[-*•]|\d+\.)\s+/.test(line)) { bullets.push(line.replace(/^\s*(?:[-*•]|\d+\.)\s+/,"")); continue; }
        flushBullets();
        if (line.trim()) out += "<p>"+format(line)+"</p>";
      }
      flushRows(); flushBullets();
      return out;
    }).join("");
  }
  function detailData() {
    if (!detailPromise) {
      detailPromise = window.loadSRD(kind + "-detail").then(d => {
        details = d;
        for (const item of data) {
          const x = d[item.id] || {};
          let extra = "";
          if (spells) extra = [...(x.desc || []), ...(x.higher || [])].join(" ");
          else extra = ["special_abilities","actions","reactions","legendary_actions"].flatMap(k => x[k] || [])
            .map(a => a.name + " " + (a.desc || "")).join(" ");
          item.fullSearch = item.search + " " + norm(extra);
        }
        return d;
      }).catch(e => { detailPromise = null; throw e; });
    }
    return detailPromise;
  }
  function card(x) {
    let head, quick;
    if (spells) {
      head = "<span>"+(x.level === 0 ? "Cantrip" : "Level " + x.level)+" · "+esc(x.school)+"</span>";
      quick = (x.concentration ? '<span class="index-tag">Concentration</span>' : "") +
        (x.ritual ? '<span class="index-tag">Ritual</span>' : "");
      quick += '<dl class="index-facts">' +
        fact("Casting time",esc(x.time)) + fact("Range",esc(x.range)) +
        fact("Components",esc(x.components.join(", ") || "None") + (x.material ? ' <span class="material">('+esc(x.material)+')</span>' : ""),true) +
        fact("Duration",(x.concentration && !x.duration.toLowerCase().includes("concentration")?"Concentration, ":"")+esc(x.duration),true) + fact("Classes",esc(x.classes.join(", ")),true) + "</dl>";
    } else {
      head = "<span>"+esc(x.size)+" "+esc(x.type)+(x.subtype?" ("+esc(x.subtype)+")":"")+"</span>";
      quick = '<dl class="monster-numbers">'+fact("AC",x.ac)+fact("HP",x.hp)+fact("CR",esc(x.cr))+"</dl>"+
        '<p class="index-line"><b>Speed:</b> '+esc(x.speed)+"</p>"+
        '<dl class="index-abilities" aria-label="Ability scores">'+Object.keys(names).map(k =>
          "<div><dt>"+names[k]+"</dt><dd><b>"+x.abilities[k]+"</b><span>"+sign(mod(x.abilities[k]))+"</span></dd></div>").join("")+"</dl>";
    }
    return '<article class="index-card" id="entry-'+esc(x.id)+'">'+
      '<div class="index-card-head"><span class="creature-icon">'+icon(x)+"</span><div><h2>"+esc(x.name)+"</h2>"+head+"</div></div>"+
      '<p class="plain-words"><b>In plain words:</b> '+esc(x.summary)+"</p>"+quick+
      '<details class="index-detail" data-id="'+esc(x.id)+'"><summary>'+(spells?"Read the full spell":"Traits, actions and more")+
      '</summary><div class="detail-body">Loading…</div></details></article>';
  }
  function renderDetail(id) {
    const x = data.find(d => d.id === id), d = details[id] || {};
    if (spells) {
      let out = "<h3>Spell description</h3>" + paragraphs(d.desc || []);
      if (d.higher && d.higher.length) out += "<h3>At higher levels</h3>" + paragraphs(d.higher);
      return out;
    }
    let rows = "";
    const row = (label,value) => {
      if (value && (!Array.isArray(value) || value.length)) rows += fact(label,esc(Array.isArray(value)?value.join(", "):value),true);
    };
    row("Hit dice",x.hitDice);
    row("Armor",x.acNote);
    row("Challenge","CR "+x.cr+" ("+Number(x.xp).toLocaleString("en-US")+" XP)");
    const prof=d.proficiencies||[];
    row("Saving throws",prof.filter(p=>p.proficiency.index.startsWith("saving-throw")).map(p=>p.proficiency.name.replace("Saving Throw: ","")+" "+sign(p.value)));
    row("Skills",prof.filter(p=>p.proficiency.index.startsWith("skill-")).map(p=>p.proficiency.name.replace("Skill: ","")+" "+sign(p.value)));
    row("Damage vulnerabilities",d.damage_vulnerabilities);
    row("Damage resistances",d.damage_resistances);
    row("Damage immunities",d.damage_immunities);
    row("Condition immunities",(d.condition_immunities||[]).map(c=>typeof c==="string"?c:c.name));
    row("Senses",Object.entries(d.senses||{}).map(([k,v])=>cap(k.replace(/_/g," "))+" "+v));
    row("Languages",d.languages||"None");
    row("Alignment",x.alignment);
    row("Environment",x.environments);
    let out='<dl class="index-facts detail-facts">'+rows+"</dl>";
    for(const [key,label] of [["special_abilities","Traits"],["actions","Actions"],["bonus_actions","Bonus actions"],["reactions","Reactions"],["legendary_actions","Legendary actions"]]) {
      if(d[key] && d[key].length) {
        out+="<h3>"+label+"</h3>";
        out+=d[key].map(a=>'<div class="monster-action"><h4>'+esc(a.name)+"</h4>"+paragraphs(a.desc||"")+"</div>").join("");
      }
    }
    return out;
  }
  function fill(el) {
    if(!el.open || el.dataset.loaded)return;
    const body=el.querySelector(".detail-body");
    detailData().then(()=>{
      body.innerHTML=renderDetail(el.dataset.id);
      el.dataset.loaded="yes";
    }).catch(()=>{body.innerHTML="<p>Could not load the details. Close and reopen this card to try again.</p>";});
  }
  function populate(f) {
    const key=f.dataset.filter;
    if(key==="concentration"||key==="ritual")return;
    let values;
    const simple=arr=>[...new Set(arr)].sort().map(v=>[v,cap(v)]);
    if(key==="level")values=[...new Set(data.map(x=>x.level))].sort((a,b)=>a-b).map(v=>[String(v),v===0?"Cantrips (level 0)":"Level "+v]);
    else if(key==="class")values=simple(data.flatMap(x=>x.classes));
    else if(key==="cr")values=[...new Map(data.map(x=>[x.crValue,x.cr])).entries()].sort((a,b)=>a[0]-b[0]).map(([,v])=>[v,"CR "+v]);
    else if(key==="size")values=["Tiny","Small","Medium","Large","Huge","Gargantuan"].filter(v=>data.some(x=>x.size===v)).map(v=>[v,v]);
    else if(key==="environment")values=simple(data.flatMap(x=>x.environments));
    else if(key==="type")values=simple(data.map(x=>x.type.startsWith("swarm")?"swarm":x.type));
    else values=simple(data.map(x=>x[key]));
    for(const [v,l] of values){const o=document.createElement("option");o.value=v;o.textContent=l;f.appendChild(o);}
  }
  function matches(x,terms,active) {
    for(const [k,v] of active) {
      if(k==="class"){if(!x.classes.includes(v))return false;continue;}
      if(k==="environment"){if(!x.environments.includes(v))return false;continue;}
      let actual;
      if(k==="concentration"||k==="ritual")actual=x[k]?"yes":"no";
      else if(k==="type")actual=x.type.startsWith("swarm")?"swarm":x.type;
      else actual=String(x[k]);
      if(actual!==v)return false;
    }
    const hay=x.fullSearch||x.search;
    return terms.every(t=>hay.includes(t));
  }
  function more() {
    const next=filtered.slice(shown,shown+PAGE);
    grid.insertAdjacentHTML("beforeend",next.map(card).join(""));
    shown+=next.length;
    const noun=spells?"spells":"monsters";
    $("index-more").hidden=shown>=filtered.length;
    $("index-more").textContent="Show more "+noun+" ("+(filtered.length-shown)+" left)";
    $("index-count").textContent=filtered.length+" of "+data.length+" "+noun+" found"+(filtered.length?" · showing "+shown:"");
  }
  function apply() {
    const terms=norm(search.value).trim().split(/\s+/).filter(Boolean);
    const active=filters.filter(f=>f.value).map(f=>[f.dataset.filter,f.value]);
    filtered=data.filter(x=>matches(x,terms,active));
    if(terms.length) {
      const q=terms.join(" ");
      const rank=x=>norm(x.name)===q?0:norm(x.name).startsWith(q)?1:terms.every(t=>norm(x.name).includes(t))?2:3;
      filtered.sort((a,b)=>rank(a)-rank(b)||a.name.localeCompare(b.name));
    }
    grid.innerHTML="";shown=0;more();
    $("index-empty").hidden=filtered.length!==0;
    form.querySelector("#filter-box summary").textContent=active.length?"Filters ("+active.length+" selected)":"Filters";
  }
  function openHash() {
    if(!location.hash.startsWith("#entry-"))return;
    const id=decodeURIComponent(location.hash.slice(7));
    const x=data.find(d=>d.id===id);
    if(!x)return;
    search.value="";filters.forEach(f=>f.value="");apply();
    filtered=[x];grid.innerHTML="";shown=0;more();
    const entry=$("entry-"+id),el=entry.querySelector("details");
    el.open=true;fill(el);entry.scrollIntoView({block:"start"});
  }
  search.addEventListener("input",()=>{
    clearTimeout(timer);
    timer=setTimeout(()=>{
      apply();
      if(search.value.trim()&&!details)detailData().then(()=>{
        if(!search.value.trim())return;
        const opened=new Set([...grid.querySelectorAll('.index-detail[open]')].map(d=>d.dataset.id));
        apply();
        grid.querySelectorAll('.index-detail').forEach(d=>{if(opened.has(d.dataset.id)){d.open=true;fill(d);}});
      }).catch(()=>{});
    },100);
  });
  filters.forEach(f=>f.addEventListener("change",apply));
  form.addEventListener("submit",e=>{e.preventDefault();apply();});
  form.addEventListener("reset",()=>setTimeout(()=>{
    clearTimeout(timer);search.value="";filters.forEach(f=>f.value="");
    if(location.hash.startsWith("#entry-"))history.replaceState(null,"",location.pathname+location.search);
    apply();
  },0));
  $("index-more").addEventListener("click",()=>{
    const first=shown;more();
    const next=grid.children[first];
    if(next){next.setAttribute("tabindex","-1");next.focus({preventScroll:true});next.scrollIntoView({block:"nearest"});}
  });
  grid.addEventListener("toggle",e=>{if(e.target.matches(".index-detail"))fill(e.target);},true);
  window.addEventListener("hashchange",openHash);
  const mobile=window.matchMedia("(max-width: 600px)");$("filter-box").open=!mobile.matches;mobile.addEventListener("change",e=>{$("filter-box").open=!e.matches;});
  window.loadSRD(kind).then(d=>{
    data=d;
    for(const x of data)x.search=norm([x.name,x.summary,x.school,x.time,x.range,x.type,x.subtype,x.size,...(x.classes||[]),...(x.environments||[])].filter(Boolean).join(" "));
    filters.forEach(populate);apply();openHash();
  }).catch(()=>{$("index-count").textContent="The index could not load. Please refresh the page and try again.";});
})();
