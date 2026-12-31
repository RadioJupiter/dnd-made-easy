
(() => {
 "use strict";
 const E=window.ArenaEngine,$=id=>document.getElementById(id),esc=window.escapeHTML;
 if(!E||!$("arena"))return;
 const KEY="dnd-made-easy-arena";
 let D,S,M,state,busy=0;
 let playback=null,timer=null,playing=false,simCancel=false,runToken=0;
 const names=["Pip","Miso","Luna","Fern","Bramble","Sunny"];
 const fmt=n=>Number(n).toLocaleString("en-US");
 const one=n=>Number(n).toFixed(1);
 const pct=n=>(n*100).toFixed(1).replace(/\.0$/,"")+"%";
 const signed=n=>(n>=0?"+":"−")+Math.abs(n);
 const opt=(v,label,current)=>'<option value="'+esc(v)+'"'+(String(v)===String(current)?" selected":"")+">"+esc(label)+"</option>";
 const lab=(label,control)=>'<label>'+label+control+'</label>';
 const delay=()=>new Promise(r=>setTimeout(r,0));
 function icon(key){
   const t=$("icon-"+(key||"humanoid"))||$("icon-monstrosity");
   return t?t.innerHTML:"";
 }
 function initial(){
   return {party:[
     E.defaults(D,S,"fighter",1,"Pip","half-orc"),
     E.defaults(D,S,"cleric",1,"Luna","human"),
     E.defaults(D,S,"wizard",1,"Miso","high-elf")
   ],selected:0,monsters:[{kind:"srd",id:"goblin"},{kind:"srd",id:"goblin"},{kind:"srd",id:"wolf"}],ai:"nearest",distance:30};
 }
 function status(text,error=false){
   const el=$("a-status");el.textContent=text||"";el.classList.toggle("error",error);
   el.hidden=!text;
 }
 function save(){
   try{localStorage.setItem(KEY,JSON.stringify(state));}catch(_){status("This browser could not save your Arena choices.",true);}
   invalidate();
 }
 function invalidate(){
   renderStale("a-sim-result");renderStale("w-result");
   if(playback)playback.stale=true;
   runToken++;
   $("a-sim-progress").hidden=true;$("w-progress").hidden=true;$("a-sim-cancel").hidden=true;
   $("a-simulate").disabled=false;$("w-run").disabled=false;
 }
 function renderStale(id){
   const el=$(id);
   if(el&&el.innerHTML&&!el.querySelector(".stale"))el.insertAdjacentHTML("afterbegin",'<p class="stale">Your setup changed. Run this again to update these results.</p>');
 }
 const hero=()=>state.party[state.selected];
 function compiled(){
   return {h:state.party.map(h=>E.character(D,S,h)),
     m:state.monsters.map(m=>m.kind==="custom"?E.custom(D,M,m.data):E.monster(D,M,m.id))};
 }
 function go(tab){
   document.querySelectorAll("[data-tab]").forEach(b=>{
     const active=b.dataset.tab===tab;
     b.setAttribute("aria-selected",String(active));b.tabIndex=active?0:-1;
     $("panel-"+b.dataset.tab).hidden=!active;
   });
   if(tab!=="battle")pause();
   if(tab==="battle"&&(!playback||playback.stale))newBattle(false);
   if(tab==="compare")renderCompare();
   if(tab==="checks")renderChecks();
   if(tab==="encounter")renderEncounter();
 }
 function showTab(tab){
   go(tab);
   const top=document.querySelector(".arena-tabs");
   if(top.getBoundingClientRect().top<0||window.scrollY>top.offsetTop)top.scrollIntoView({block:"start"});
 }

 function renderParty(){
   const hs=state.party.map(h=>E.character(D,S,h));
   $("a-party").innerHTML=hs.map((h,i)=>'<button type="button" class="party-chip'+(i===state.selected?' active':'')+'" data-hero="'+i+'" aria-pressed="'+(i===state.selected)+'">'+
    '<span class="party-icon">'+icon("humanoid")+'</span><span><b>'+esc(h.name)+'</b><small>Level '+h.level+' '+esc(h.className)+'</small></span></button>').join("");
   $("a-add-hero").disabled=state.party.length>=6;
   $("a-copy-hero").disabled=state.party.length>=6;
   $("a-remove-hero").disabled=state.party.length<=1;
 }
 function fieldSelect(id,label,entries,value){
   return lab(label,'<select id="'+id+'" data-h="'+id.slice(2)+'">'+entries.map(([v,l])=>opt(v,l,value)).join("")+"</select>");
 }
 function renderBuilder(){
   const h=hero(),c=D.classes[h.cls],sp=D.species[h.species];
   const focus=document.activeElement&&document.activeElement.id;
   let html='<h2>Build '+esc(h.name||"your hero")+'</h2><div class="arena-grid2">'+
    lab("Name",'<input type="text" id="h-name" data-h="name" maxlength="40" value="'+esc(h.name)+'">')+
    fieldSelect("h-cls","Class",Object.entries(D.classes).map(([k,v])=>[k,v.name]),h.cls)+
    fieldSelect("h-level","Level",Array.from({length:20},(_,i)=>[i+1,String(i+1)]),h.level)+
    fieldSelect("h-species","Species",Object.entries(D.species).map(([k,v])=>[k,v.name]),h.species)+
    '</div><p class="small arena-note">'+esc(sp.note)+' Speed: '+sp.speed+' ft.</p>';
   if(sp.choice){
    const choices=h.choices||["con","dex"];
    html+='<div class="arena-grid2">'+[0,1].map(i=>lab("Half-elf bonus "+(i+1),
      '<select id="h-choice-'+i+'" data-choice="'+i+'">'+E.AB.filter(k=>k!=="cha").map(k=>opt(k,E.FULL[k]+" +1",choices[i])).join("")+"</select>")).join("")+"</div>";
   }
   html+='<h3>Ability scores</h3><div class="arena-grid2">'+
     fieldSelect("h-method","How to set scores",[["standard","Standard array"],["pointbuy","Point buy (27 points)"],["custom","Custom scores"]],h.method||"standard");
   if((h.method||"standard")==="standard"||h.method==="pointbuy"){
    html+='<div class="align-end"><button type="button" class="btn secondary small-btn" id="h-recommend">Use recommended '+(h.method==="pointbuy"?"point buy":"array")+'</button></div>';
   }
   html+='</div>';
   const u=E.character(D,S,h);
   html+='<div class="ability-edit">';
   for(const k of E.AB){
    let input;
    if((h.method||"standard")==="standard"){
     input='<select id="h-ab-'+k+'" data-ab="'+k+'" aria-label="'+E.FULL[k]+' base score">'+
      [15,14,13,12,10,8].map(v=>opt(v,v,h.base[k])).join("")+"</select>";
    }else if(h.method==="pointbuy"){
     input='<select id="h-ab-'+k+'" data-ab="'+k+'" aria-label="'+E.FULL[k]+' base score">'+
      Array.from({length:8},(_,i)=>i+8).map(v=>opt(v,v+" ("+E.COST[v]+" pt)",h.base[k])).join("")+"</select>";
    }else input='<input type="number" id="h-ab-'+k+'" data-ab="'+k+'" aria-label="'+E.FULL[k]+' base score" min="1" max="30" value="'+h.base[k]+'">';
    const bonus=u.abilities[k]-h.base[k];
    html+='<div><label for="h-ab-'+k+'">'+E.FULL[k]+'</label>'+input+'<details><summary>'+u.abilities[k]+' ('+signed(u.mods[k])+')</summary><p>'+
      h.base[k]+' base '+(bonus>=0?"+ ":"− ")+Math.abs(bonus)+' species = '+u.abilities[k]+'. Modifier = ('+u.abilities[k]+' − 10) ÷ 2, rounded down = '+signed(u.mods[k])+'.</p></details></div>';
   }
   html+='</div>';
   if(h.method==="pointbuy"){
    const cost=E.pointCost(h.base);
    html+='<p class="arena-note '+(cost>27?"bad":"")+'"><b>Points used: '+(Number.isFinite(cost)?cost:"—")+' / 27.</b> '+
      (cost>27?'Lower a score to continue.':(27-cost)+' points left.')+'</p>';
   }else if((h.method||"standard")==="standard"){
    html+='<p class="small arena-note">Standard scores are 15, 14, 13, 12, 10, and 8. Changing one score swaps it with the ability that had your new choice.</p>';
   }
   const asi=asiCount(h);
   if(asi>0){
    html+='<details class="arena-growth"><summary>Level-up ability improvements ('+asi+')</summary><p class="small">Choose a suggested boost for levels already gained. Each improvement adds up to +2, to a maximum of 20. This switches to custom scores.</p>'+
    '<div class="arena-inline">'+lab("Ability",'<select id="h-growth-ab">'+E.AB.map(k=>opt(k,E.FULL[k],E.PRIORITY[h.cls][0])).join("")+"</select>")+
    '<button type="button" class="btn secondary small-btn" id="h-grow"'+(Number(h.usedAsi||0)>=asi?" disabled":"")+'>Apply one improvement</button></div>'+
    '<p class="small">Applied: '+Number(h.usedAsi||0)+' of '+asi+'.</p></details>';
   }
   html+='<h3>Weapon and armor</h3><div class="arena-grid2">'+
    fieldSelect("h-weapon","Weapon",Object.entries(D.weapons).map(([k,w])=>[k,w.name+" ("+w.dice+" "+w.type+")"]),h.weapon)+
    fieldSelect("h-armor","Armor",Object.entries(D.armors).map(([k,a])=>[k,a.name+(k==="none"?"":" ("+a.category+", "+a.base+")")]),h.armor)+
    '</div><label class="check-line"><input type="checkbox" id="h-shield" data-h="shield"'+(h.shield?" checked":"")+'> Carry a shield (+2 AC)</label>';
   if(c.casting||h.species==="high-elf"){
    const slots=E.slotsFor(D,h);
    html+='<h3>Spells</h3><p class="small">'+spellLimits(h)+'</p><div class="spell-chips">'+
     h.spells.map(id=>{const s=E.findSpell(S,id);return s?'<span class="spell-chip"><a href="spell-index.html#entry-'+esc(id)+'">'+esc(s.name)+'</a><button type="button" data-remove-spell="'+esc(id)+'" aria-label="Remove '+esc(s.name)+'">×</button></span>':"";}).join("")+
     '</div><div class="arena-grid2 spell-add">'+
     '<label>Find a spell<input type="search" id="h-spell-search" placeholder="Search available spells" value="'+esc(spellQuery)+'"></label>'+
     '<label>Show<select id="h-spell-filter">'+opt("combat","Combat spells",spellFilter)+opt("all","All available spells",spellFilter)+"</select></label></div>"+
     '<div class="arena-inline"><label class="grow">Available spell<select id="h-spell-add">'+spellOptions(h)+'</select></label><button type="button" class="btn secondary small-btn" id="h-add-spell">+ Add spell</button></div>'+
     '<div class="arena-actions compact"><button type="button" class="arena-link" id="h-suggest">Use suggested spells</button></div>';
   }else html+='<p class="small arena-note">This class does not have spellcasting in these rules.</p>';
   $("a-builder").innerHTML=html;
   renderStats();
   if(focus&&$(focus))$(focus).focus({preventScroll:true});
 }
 let spellQuery="",spellFilter="combat";
 function spellOptions(h){
   const q=spellQuery.toLowerCase().trim();
   return S.filter(s=>E.spellAllowed(D,h,s)&&!h.spells.includes(s.id)&&(spellFilter==="all"||D.spells[s.id]||s.id==="mage-armor")&&
      (!q||s.name.toLowerCase().includes(q))).sort((a,b)=>a.level-b.level||a.name.localeCompare(b.name))
      .map(s=>opt(s.id,s.name+" — "+(s.level?"level "+s.level:"cantrip")+(D.spells[s.id]||s.id==="mage-armor"?"":" (not simulated)"),"")).join("");
 }
 function spellLimits(h){
   const c=D.classes[h.cls],lv=c.levels[String(h.level)],u=E.character(D,S,h);
   const can=lv.cantrips+(h.species==="high-elf"?1:0);
   let known=lv.known||0;
   if(c.casting){
    const m=u.mods[c.casting];
    if(["cleric","druid","wizard"].includes(h.cls))known=Math.max(1,m+h.level);
    if(h.cls==="paladin")known=h.level<2?0:Math.max(1,m+Math.floor(h.level/2));
   }
   return "Selected "+h.spells.length+" spell"+(h.spells.length===1?"":"s")+". A typical character has room for "+can+" cantrip"+(can===1?"":"s")+" and "+known+" leveled spell"+(known===1?"":"s")+". You can experiment with other choices.";
 }
 function asiCount(h){
   const levels=[4,8,12,16,19];
   if(h.cls==="fighter")levels.push(6,14);
   if(h.cls==="rogue")levels.push(10);
   return levels.filter(l=>l<=h.level).length;
 }
 function stat(label,value,math){
   return '<details class="arena-stat"><summary><span>'+esc(label)+'</span><b>'+esc(value)+'</b><small>Show math</small></summary><div class="math">'+math+'</div></details>';
 }
 function renderStats(){
   const h=hero(),u=E.character(D,S,h),est=E.estimateDamage(D,u);
   const slots=u.casting?u.casting.slots:[];
   let rows='<h2>✦ '+esc(u.name)+'</h2><p class="small">'+esc(D.species[h.species].name)+' · Level '+h.level+' '+esc(u.className)+' · Speed '+u.speed+' ft.</p>';
   rows+='<div class="arena-stats">'+
    stat("Armor Class",String(u.ac),esc(u.acMath+" = "+u.ac))+
    stat("Hit points",String(u.hp),esc(u.hpMath))+
    stat("Attack bonus",signed(u.attackBonus),esc(u.attackMath))+
    stat("Weapon damage",u.weaponDice.replace(/\+(\d)/," + $1"),esc(u.weapon+": "+u.weaponDice+". "+u.attackCount+" attack"+(u.attackCount===1?"":"s")+" with the Attack action."))+
    stat("Spell save DC",u.casting?String(u.casting.dc):"—",esc(u.casting&&Object.keys(D.classes[h.cls]).length?u.spellMath+"."+(u.species==="high-elf"?" Separate high-elf cantrips use Intelligence.":""):u.spellMath))+
    stat("Spell attack",u.casting?signed(u.casting.attack):"—",u.casting?esc(signed(u.prof)+" proficiency "+E.sign(u.casting.mod)+" "+E.FULL[u.casting.ability]+" = "+signed(u.casting.attack)):"No spellcasting.")+
    stat("Expected damage / round",one(est.value),'<p><b>'+esc(est.best)+'</b></p><p>Estimate against one target with AC 13 and +1 to saving throws, using the highest-level available spell or weapon. Includes misses and critical hits. Ignores resistance.</p>'+
      '<ul>'+est.rows.slice(0,6).map(r=>'<li>'+esc(r.name)+': '+one(r.value)+'</li>').join("")+'</ul>')+
    '</div>';
   rows+='<details class="arena-more"><summary>Saving throws and spell slots</summary><div class="save-grid">'+
    E.AB.map(k=>'<div><b>'+k.toUpperCase()+'</b><span>'+signed(u.saves[k])+'</span></div>').join("")+'</div><p class="small">'+
    E.AB.map(k=>E.FULL[k]+": "+signed(u.mods[k])+(D.classes[h.cls].saves.includes(k)?" + "+u.prof+" proficiency":"")).join("<br>")+
    '</p><p class="small"><b>Spell slots:</b> '+(slots.some(Boolean)?slots.map((n,i)=>n?"Level "+i+": "+n:"").filter(Boolean).join(" · "):"None")+'</p></details>';
   const warnings=validation(h).filter(x=>x!=="Select fewer unsupported spells");
   const all=u.warnings.concat(warnings.filter(x=>!u.warnings.includes(x)));
   const unsupported=h.spells.filter(id=>!D.spells[id]&&id!=="mage-armor").map(id=>E.S&&id||E.findSpell(S,id)?.name);
   if(unsupported.length)all.push("Selected but not simulated: "+unsupported.join(", ")+".");
   if(all.length)rows+='<div class="arena-warning"><b>Things to check</b><ul>'+all.map(x=>'<li>'+esc(x)+'</li>').join("")+'</ul></div>';
   else rows+='<p class="small arena-ready">✦ Ready for the Arena!</p>';
   $("a-stats").innerHTML=rows;
 }
 function validation(){
   const errors=[];
   state.party.forEach(h=>{
    if(h.method==="pointbuy"&&E.pointCost(h.base)>27)errors.push((h.name||"A hero")+" uses too many point-buy points.");
    if(h.method==="standard"){
     const a=E.AB.map(k=>h.base[k]).sort((a,b)=>b-a).join(",");
     if(a!=="15,14,13,12,10,8")errors.push((h.name||"A hero")+" needs the standard array 15, 14, 13, 12, 10, 8.");
    }
   });
   return errors;
 }
 function refreshHero(){renderParty();renderBuilder();save();}

 function renderMonsterOptions(){
   const q=$("a-monster-search").value.toLowerCase().trim();
   const current=$("a-monster-select").value;
   const list=M.filter(m=>!q||(m.name+" "+m.type).toLowerCase().includes(q));
   $("a-monster-select").innerHTML=list.map(m=>opt(m.id,m.name+" — CR "+m.cr,current&&list.some(x=>x.id===current)?current:(list.find(x=>x.id==="goblin")||list[0]||{id:""}).id)).join("");
   renderMonsterPreview();
 }
 function renderMonsterPreview(){
   const m=E.findSpell(M,$("a-monster-select").value);
   if(!m){$("a-monster-preview").innerHTML='<p class="small">No monsters match your search.</p>';$("a-add-monster").disabled=true;return;}
   $("a-add-monster").disabled=false;
   $("a-monster-preview").innerHTML='<div class="monster-preview"><span>'+icon(m.id==="mimic"?"mimic":m.type.startsWith("swarm")?"beast":m.type)+'</span><div><b>'+esc(m.name)+'</b><p>'+esc(m.summary)+'</p><small>AC '+m.ac+' · HP '+m.hp+' · CR '+esc(m.cr)+' · '+fmt(m.xp)+' XP</small></div></div>';
 }
 let customDraft=null;
 const sampleCustom=()=>({name:"Olli Puffcap",hp:8,ac:12,speed:30,attack:3,damage:"1d6",type:"bludgeoning",range:5,initiative:1,cr:"auto",trick:"sneezes",attackName:"Mitten bonk",icon:"plant"});
 function importCustom(){
   let saved={};
   try{saved=JSON.parse(localStorage.getItem("dnd-made-easy-monster-card")||"{}");}catch(_){}
   const f=saved.fields||{};
   if(!Object.values(f).some(v=>String(v).trim())){
    status("Your monster card is empty. Fill it in on the Monster card page, or use Olli Puffcap.",true);return;
   }
   const notes=[];
   const number=(v,fallback,label)=>{
    const m=String(v??"").replace(/−/g,"-").match(/[+-]?\d+/);
    if(!m){notes.push(label+" was missing or unclear; using "+fallback+".");return fallback;}
    return Number(m[0]);
   };
   const c=sampleCustom();
   c.name=f.name||"My homemade monster";c.attackName="Attack";c.trick="";
   c.hp=number(f.hp,8,"HP");c.ac=number(f.ac,12,"AC");c.speed=number(f.speed,30,"Speed");c.attack=number(f.attack,3,"Attack bonus");
   const damage=String(f.damage||"").replace(/−/g,"-");
   const dm=damage.match(/\d*\s*d\s*\d+(?:\s*[+-]\s*\d+)?/i);
   if(dm)c.damage=dm[0].replace(/\s/g,"").toLowerCase().replace(/^d/,"1d");
   else{
    const fixed=damage.match(/^\s*(\d+)/);
    c.damage=fixed?fixed[1]:"1d6";
    if(!fixed)notes.push("Damage was missing or unclear; using 1d6.");
   }
   if(dm){c.damage=c.damage.replace(/^d/,"1d");}
   const types=["acid","bludgeoning","cold","fire","force","lightning","necrotic","piercing","poison","psychic","radiant","slashing","thunder"];
   c.type=types.find(t=>damage.toLowerCase().includes(t))||"bludgeoning";
   const rm=damage.match(/(?:range\s*)?(\d+)\s*(?:ft|feet|foot)/i)||damage.match(/range\s*:?\s*(\d+)/i);
   c.range=rm?Number(rm[1]):/throw|ranged|shoots|shoots/i.test(damage)?30:5;
   const cr=(String(f.difficulty||"")).match(/\bCR\s*:?\s*(1\/[248]|[0-9]+)\b/i);
   c.cr=cr&&E.CR.includes(cr[1])?cr[1]:"auto";
   c.notes=f.tricks||"";
   if(/sparkle sneeze/i.test(c.notes))c.trick="sneezes";
   else if(/seed snack/i.test(c.notes))c.trick="snack";
   if(c.range<5)c.range=5;
   customDraft=c;c.importNotes=notes;
   renderCustom();status("Imported your monster card. Check the values, then add the monster.");
 }
 function customField(key,label,type="text",attrs=""){
   const c=customDraft;
   return lab(label,'<input data-custom="'+key+'" id="custom-'+key+'" type="'+type+'" '+attrs+' value="'+esc(c[key]??"")+'">');
 }
 function customSelect(key,label,entries){
   return lab(label,'<select data-custom="'+key+'" id="custom-'+key+'">'+entries.map(([v,l])=>opt(v,l,customDraft[key]??"")).join("")+"</select>");
 }
 function renderCustom(){
   const c=customDraft;
   if(!c){$("a-custom").innerHTML="";return;}
   const num=x=> ' min="'+x[0]+'" max="'+x[1]+'"';
   $("a-custom").innerHTML='<div class="custom-editor"><div class="arena-grid2">'+
    customField("name","Name","text",'maxlength="40"')+
    customField("hp","HP","number",num([1,2000]))+
    customField("ac","Armor Class","number",num([1,40]))+
    customField("speed","Speed (feet)","number",num([0,200]))+
    customField("attack","Attack bonus","number",num([-5,30]))+
    customField("damage","Damage dice","text",'maxlength="20" placeholder="1d6+2"')+
    customSelect("type","Damage type",["bludgeoning","piercing","slashing","acid","cold","fire","force","lightning","necrotic","poison","psychic","radiant","thunder"].map(x=>[x,x[0].toUpperCase()+x.slice(1)]))+
    customField("range","Attack range (feet)","number",num([5,300]))+
    customField("initiative","Initiative bonus","number",num([-5,10]))+
    customSelect("cr","Challenge Rating",[["auto","Estimate automatically"],...E.CR.map(x=>[x,"CR "+x])])+
    '</div><div class="custom-trick">'+customSelect("trick","Special trick",[["","None / do not simulate"],["sneezes","Sparkle sneeze: disadvantage on next attack"],["snack","Seed snack: heal 1d4 once"],["save","A saving throw trick"]])+'</div>'+
    (c.trick==="save"?'<div class="arena-grid2 custom-trick">'+
      customField("trickName","Trick name","text",'maxlength="40"')+
      customSelect("trickSave","Saving throw",E.AB.map(k=>[k,E.FULL[k]]))+
      customField("trickDC","Trick DC","number",num([1,30]))+
      customField("trickDamage","Trick damage (optional)","text",'maxlength="20"')+
      customSelect("trickType","Trick damage type",["force","fire","cold","poison","psychic","radiant","bludgeoning"].map(x=>[x,x[0].toUpperCase()+x.slice(1)]))+
      customSelect("trickCondition","Condition on failed save",[["","None"],["prone","Prone"],["poisoned","Poisoned"],["frightened","Frightened"],["blinded","Blinded"],["restrained","Restrained"]])+
      '</div>':'')+
    (c.notes?'<p class="small"><b>Tricks on your card:</b> '+esc(c.notes)+'</p>':'')+
    ((c.importNotes||[]).length?'<p class="small">'+esc(c.importNotes.join(" "))+'</p>':'')+
    '<p class="small">Card text is free-form. Only the structured values above are simulated. Automatic CR is a rough estimate.</p>'+
    '<div class="arena-inline">'+lab("How many?",'<input type="number" id="custom-count" min="1" max="12" value="1">')+
    '<button type="button" class="btn" id="a-add-custom">+ Add homemade monster</button></div>'+
    '<p id="custom-error" class="bad small" role="alert"></p></div>';
 }
 function addMonsters(entry,count,custom=false){
   count=Math.round(Number(count));
   if(!Number.isFinite(count)||count<1||count>12){status("Choose between 1 and 12 monsters.",true);return;}
   if(state.monsters.length+count>12){status("The Arena can hold up to 12 monsters. Remove a monster to make room.",true);return;}
   for(let i=0;i<count;i++)state.monsters.push(custom?{kind:"custom",data:E.clone(entry)}:{kind:"srd",id:entry});
   save();renderEncounter();status("");
 }
 function renderEncounter(){
   const {h,m}=compiled(),d=E.difficulty(h,m);
   let html='<p><b>Heroes:</b> '+h.map(x=>esc(x.name)+" (level "+x.level+" "+esc(x.className)+")").join(", ")+'.</p>';
   if(!m.length)html+='<p>No monsters yet. Add at least one to start a battle.</p>';
   else html+='<ul class="encounter-list">'+m.map((x,i)=>'<li><span class="encounter-icon">'+icon(x.icon)+'</span><div><b>'+esc(x.name)+'</b><small>AC '+x.ac+' · HP '+x.hp+' · CR '+esc(x.cr)+(x.estimated?" (estimated)":"")+' · '+fmt(x.xp)+' XP</small></div><button type="button" class="remove-btn" data-remove-monster="'+i+'" aria-label="Remove '+esc(x.name)+'">Remove</button></li>').join("")+'</ul>';
   html+='<div class="difficulty difficulty-'+d.label.toLowerCase()+'"><span>Difficulty</span><b>'+d.label+'</b></div>'+
    '<details class="arena-more"><summary>Show difficulty math</summary><div class="math"><p>Monster XP: '+(m.map(x=>fmt(x.xp)).join(" + ")||"0")+' = '+fmt(d.xp)+' XP.</p>'+
    '<p>'+fmt(d.xp)+' × '+d.multiplier+' for '+m.length+' monster'+(m.length===1?'':'s')+' and '+h.length+' hero'+(h.length===1?'':'es')+' = <b>'+fmt(d.adjusted)+' adjusted XP</b>.</p>'+
    '<div class="table-wrap"><table><thead><tr><th>Easy</th><th>Medium</th><th>Hard</th><th>Deadly</th></tr></thead><tbody><tr>'+
    d.thresholds.map(x=>'<td>'+fmt(x)+'</td>').join("")+'</tr></tbody></table></div><p>Difficulty is the highest party threshold reached by the adjusted XP. Award only the original '+fmt(d.xp)+' XP.</p></div></details>';
   $("a-encounter").innerHTML=html;
   $("a-ai").value=state.ai;$("a-distance").value=String(state.distance);
   $("a-start").disabled=!m.length;
 }
 function ready(){
   const errors=validation();
   if(!state.monsters.length)errors.push("Add at least one monster.");
   if(errors.length){status(errors.join(" "),true);return false;}
   status("");return true;
 }

 function pause(){
   playing=false;clearTimeout(timer);timer=null;
   if($("a-play"))$("a-play").textContent="Play";
 }
 function newBattle(autoplay=false){
   pause();
   if(!ready())return;
   const {h,m}=compiled();
   const result=E.run(D,h,m,{record:true,ai:state.ai,distance:Number(state.distance)});
   const units=[...h,...m];
   const duplicates={};
   units.forEach((u,i)=>{u.display=result.units[i].name;});
   playback={result,units,index:0,stale:false};
   const first=result.events[0];
   $("a-stage-heroes").innerHTML=units.map((u,i)=>u.side==="heroes"?fighter(u,i,first):"").join("");
   $("a-stage-monsters").innerHTML=units.map((u,i)=>u.side==="monsters"?fighter(u,i,first):"").join("");
   $("a-initiative").innerHTML='<details class="arena-more"><summary>Initiative order</summary><ol>'+
     result.initiative.map(i=>'<li>'+esc(result.units[i].name)+'</li>').join("")+'</ol></details>';
   $("a-log").innerHTML="";
   drawEvent(true);
   if(autoplay)play();
 }
 function fighter(u,i,e){
   return '<div class="fighter '+u.side+'" id="fighter-'+i+'"><span class="fighter-art">'+icon(u.icon)+'</span><b>'+esc(u.display)+'</b>'+
    '<span class="fighter-sub">AC '+u.ac+'</span><div class="hpbar"><span></span></div><span class="hp-text"></span><div class="fighter-conditions"></div><span class="fighter-effect" aria-hidden="true"></span></div>';
 }
 function skippable(e){
   return $("a-skip-moves").checked&&(e.kind==="move"||e.kind==="initiative");
 }
 function drawEvent(rebuild=false){
   if(!playback)return;
   const {result,units}=playback,i=playback.index,e=result.events[i];
   const previous=i>0?result.events[i-1].state:e.state;
   for(let j=0;j<units.length;j++){
    const el=$("fighter-"+j),s=e.state[j];if(!el)continue;
    el.classList.remove("acting","struck","healed");
    const hp=Math.max(0,s.hp),ratio=hp/s.maxHP;
    el.querySelector(".hpbar span").style.width=(ratio*100)+"%";
    el.querySelector(".hpbar").classList.toggle("low",ratio<=.35);
    el.querySelector(".hp-text").textContent=hp+" / "+s.maxHP+" HP"+(s.tempHP?" (+"+s.tempHP+" temporary)":"");
    el.classList.toggle("down",hp<=0);
    el.querySelector(".fighter-conditions").innerHTML=s.conditions.map(c=>'<span>'+esc(c)+'</span>').join("");
    const effect=el.querySelector(".fighter-effect");effect.textContent="";
    if(!rebuild&&hp<previous[j].hp){effect.textContent="−"+(previous[j].hp-hp);void el.offsetWidth;el.classList.add("struck");}
    else if(!rebuild&&hp>previous[j].hp){effect.textContent="+"+(hp-previous[j].hp);void el.offsetWidth;el.classList.add("healed");}
   }
   const actor=e.actor!=null?$("fighter-"+e.actor):null;
   if(actor){void actor.offsetWidth;actor.classList.add("acting");}
   $("a-round").textContent=e.kind==="end"?(result.result==="heroes"?"Heroes win! ✨":result.result==="monsters"?"Monsters win!":"It's a draw!"):
     e.round===0?"Roll for initiative":"Round "+e.round;
   $("a-current-text").textContent=e.text;
   $("a-current-math").textContent=e.math|| (e.kind==="initiative"?"Everyone rolls a d20 and adds Dexterity.":"No dice roll was needed for this step.");
   const addLog=(ev,index)=>'<li data-event="'+index+'"><details><summary><span class="log-round">'+(ev.round?("R"+ev.round):"Init")+'</span> '+esc(ev.text)+'</summary><div class="math">'+esc(ev.math||"No dice roll was needed for this step.")+'</div></details></li>';
   if(rebuild){
    $("a-log").innerHTML=result.events.slice(0,i+1).map(addLog).join("");
   }else {
    // Add the events skipped since the previous displayed event.
    const log=$("a-log");
    const last=log.lastElementChild?Number(log.lastElementChild.dataset.event):-1;
    if(i<last){$("a-log").innerHTML=result.events.slice(0,i+1).map(addLog).join("");}
    else{
     let chunk="";for(let k=last+1;k<=i;k++)chunk+=addLog(result.events[k],k);
     log.insertAdjacentHTML("beforeend",chunk);
    }
   }
   $("a-log").scrollTop=$("a-log").scrollHeight;
   const finished=i>=result.events.length-1;
   $("a-next").disabled=finished;$("a-finish").disabled=finished;$("a-prev").disabled=i===0;
   $("a-play").disabled=finished;
   if(finished)pause();
 }
 function step(delta=1){
   if(!playback)return;
   let i=playback.index+delta;
   const events=playback.result.events;
   if(delta>0)while(i<events.length-1&&skippable(events[i]))i++;
   playback.index=Math.max(0,Math.min(events.length-1,i));
   drawEvent();
 }
 function schedule(){
   clearTimeout(timer);
   if(!playing||!playback)return;
   timer=setTimeout(()=>{
    if(!playing)return;
    step(1);schedule();
   },Number($("a-speed").value));
 }
 function play(){
   if(!playback||playback.index>=playback.result.events.length-1)return;
   playing=true;$("a-play").textContent="Pause";schedule();
 }

 async function batch(h,m,n,seed,onProgress,token){
   const rng=E.seeded(seed),results=[];
   const options={ai:state.ai,distance:Number(state.distance)};
   let start=0;
   while(start<n){
    if(token!==runToken)return null;
    const end=Math.min(n,start+20);
    for(let i=start;i<end;i++)results.push(E.run(D,h,m,{...options,rng}));
    start=end;if(onProgress)onProgress(start);
    await delay();
   }
   return E.summarize(results,h,m);
 }
 function report(r){
   const sorted=r.drops.slice().sort((a,b)=>b.count-a.count);
   const most=sorted[0];
   let html='<div class="sim-grid">'+
    metric("Heroes win",pct(r.wins))+metric("Monsters win",pct(r.losses))+metric("Draws",pct(r.draws))+
    metric("Average rounds",one(r.rounds))+metric("Average damage dealt by heroes",one(r.dealt))+
    metric("Average damage taken by heroes",one(r.taken))+'</div>';
   html+='<div class="winbar" role="img" aria-label="Heroes win '+pct(r.wins)+', monsters win '+pct(r.losses)+', draws '+pct(r.draws)+'">'+
    '<span class="win-h" style="width:'+r.wins*100+'%"></span><span class="win-d" style="width:'+r.draws*100+'%"></span><span class="win-m" style="width:'+r.losses*100+'%"></span></div>';
   html+='<h3>Who drops most?</h3><p>'+(most&&most.count?'<b>'+esc(most.name)+'</b> dropped to 0 HP most often: '+fmt(most.count)+' time'+(most.count===1?'':'s')+' in '+fmt(r.n)+' battles.':'No hero dropped to 0 HP.')+'</p>';
   html+='<div class="table-wrap"><table><thead><tr><th>Hero</th><th>Times dropped</th><th>Battles with a drop</th></tr></thead><tbody>'+
    sorted.map(x=>'<tr><td>'+esc(x.name)+'</td><td>'+fmt(x.count)+'</td><td>'+pct(x.battles/r.n)+'</td></tr>').join("")+
    '</tbody></table></div>';
   html+='<details class="arena-more"><summary>Show simulation math</summary><div class="math"><p>Hero win chance = '+fmt(Math.round(r.wins*r.n))+' wins ÷ '+fmt(r.n)+' battles = '+pct(r.wins)+'.</p>'+
    '<p>Damage counts all HP actually lost before any reduction for minimum... </p>'.replace("Damage counts all HP actually lost before any reduction for minimum... ","Damage includes overkill, but excludes damage absorbed by immunity. A hero can drop more than once if healed and knocked down again. Average healing by heroes: "+one(r.healing)+" HP.")+
    '</div></details>';
   return html;
 }
 const metric=(label,value)=>'<div class="sim-metric"><b>'+esc(value)+'</b><span>'+esc(label)+'</span></div>';
 async function simulate(){
   if(!ready())return;
   const {h,m}=compiled(),token=++runToken;
   $("a-simulate").disabled=true;$("a-sim-cancel").hidden=false;
   const progress=$("a-sim-progress");progress.hidden=false;progress.value=0;
   $("a-sim-result").innerHTML="";
   try{
    const r=await batch(h,m,1000,(Math.random()*2**32)>>>0,n=>progress.value=n,token);
    if(r&&token===runToken)$("a-sim-result").innerHTML=report(r);
   }catch(err){status("The simulation could not finish: "+err.message,true);}
   finally{if(token===runToken){$("a-simulate").disabled=false;$("a-sim-cancel").hidden=true;progress.hidden=true;}}
 }

 function renderCompare(){
   const prev=$("w-hero").value;
   $("w-hero").innerHTML=state.party.map((h,i)=>opt(i,h.name,h.name==null?"":prev!==""?prev:state.selected)).join("");
   if(prev===""||!state.party[Number(prev)])$("w-hero").value=String(state.selected);
   renderCompareOptions();
 }
 function renderCompareOptions(){
   const h=state.party[Number($("w-hero").value)]||hero(),kind=$("w-kind").value;
   let html="";
   const select=(id,label,values,value=null)=>lab(label,'<select id="'+id+'">'+values.map(([v,l])=>opt(v,l,value)).join("")+"</select>");
   if(kind==="weapon")html=select("w-value","New weapon",Object.entries(D.weapons).filter(([k])=>k!==h.weapon).map(([k,w])=>[k,w.name]),"");
   else if(kind==="armor")html=select("w-value","New armor",Object.entries(D.armors).filter(([k])=>k!==h.armor).map(([k,a])=>[k,a.name]),"");
   else if(kind==="level")html=select("w-value","New level",Array.from({length:20},(_,i)=>[i+1,String(i+1)]).filter(([v])=>v!==h.level),h.level<20?h.level+1:19);
   else if(kind==="shield")html=select("w-value","New setting",[[h.shield?"no":"yes",h.shield?"Remove shield":"Carry a shield"]],"");
   else if(kind==="ability"){
    html=select("w-ability","Ability",E.AB.map(k=>[k,E.FULL[k]+" (base "+h.base[k]+")"]),E.PRIORITY[h.cls][0]);
    const k=E.PRIORITY[h.cls][0];
    html+='<div class="compare-second">'+lab("New base score",'<input type="number" id="w-value" min="1" max="30" value="'+Math.min(30,h.base[k]+2)+'">')+'</div>';
   }else if(kind==="spell"){
    const current=h.spells.map(id=>E.findSpell(S,id)).filter(Boolean);
    html=select("w-remove","Spell to replace",[["","Add a spell without removing one"],...current.map(s=>[s.id,s.name])],current.length?current[0].id:"");
    const available=S.filter(s=>(D.spells[s.id]||s.id==="mage-armor")&&E.spellAllowed(D,h,s)&&!h.spells.includes(s.id))
      .sort((a,b)=>a.level-b.level||a.name.localeCompare(b.name));
    html+='<div class="compare-second">'+select("w-value","New spell",available.map(s=>[s.id,s.name+" — "+(s.level?"level "+s.level:"cantrip")]),"")+'</div>';
    if(!available.length)html+='<p class="small">No other combat spells are available for this hero.</p>';
   }
   $("w-options").innerHTML=html;
 }
 function modifiedHero(){
   const index=Number($("w-hero").value),h=E.clone(state.party[index]),kind=$("w-kind").value;
   const value=$("w-value")?.value;
   let description="";
   if(value==null||value==="")throw Error("Choose a change for this hero.");
   if(kind==="weapon"){description=D.weapons[h.weapon].name+" → "+D.weapons[value].name;h.weapon=value;}
   if(kind==="armor"){description=D.armors[h.armor].name+" → "+D.armors[value].name;h.armor=value;}
   if(kind==="level"){
    const lv=Number(value);description="Level "+h.level+" → level "+lv;h.level=lv;
    h.spells=h.spells.filter(id=>E.spellAllowed(D,h,E.findSpell(S,id)));
   }
   if(kind==="shield"){h.shield=value==="yes";description=h.shield?"Add a shield":"Remove shield";}
   if(kind==="ability"){
    const k=$("w-ability").value,n=Number(value);
    if(!Number.isInteger(n)||n<1||n>30)throw Error("Choose a whole ability score from 1 to 30.");
    description=E.FULL[k]+" "+h.base[k]+" → "+n;h.base[k]=n;
   }
   if(kind==="spell"){
    const old=$("w-remove").value;
    h.spells=h.spells.filter(id=>id!==old);h.spells.push(value);
    description=(old?E.findSpell(S,old).name+" → ":"Add ")+E.findSpell(S,value).name;
   }
   return {h,index,description};
 }
 async function compare(){
   if(!ready())return;
   let change;
   try{change=modifiedHero();}catch(e){status(e.message,true);return;}
   const a=compiled(),b=compiled();
   b.h[change.index]=E.character(D,S,change.h);
   const token=++runToken,seed=(Math.random()*2**32)>>>0;
   const progress=$("w-progress");progress.hidden=false;progress.value=0;
   $("w-run").disabled=true;$("w-result").innerHTML="";
   try{
    const ra=await batch(a.h,a.m,1000,seed,n=>progress.value=n,token);
    if(!ra)return;
    const rb=await batch(b.h,b.m,1000,seed,n=>progress.value=1000+n,token);
    if(!rb)return;
    const ha=a.h[change.index],hb=b.h[change.index];
    const row=(label,x,y,format=v=>String(v),percent=false)=>{
      const delta=formatDelta(x,y);
      return '<tr><th scope="row">'+label+'</th><td>'+format(x)+'</td><td>'+format(y)+'</td><td>'+
       (x==null||y==null?"—":Math.abs(delta)<.00001?"0":(delta>0?"+":"−")+(percent?one(Math.abs(delta)*100)+" pp":Math.abs(delta)>=10||Number.isInteger(delta)?fmt(Math.abs(Math.round(delta*10)/10)):one(Math.abs(delta))))+'</td></tr>';
    };
    const ea=E.estimateDamage(D,ha).value,eb=E.estimateDamage(D,hb).value;
    let html='<h3>'+esc(ha.name)+': '+esc(change.description)+'</h3><div class="table-wrap"><table class="compare-table"><thead><tr><th>Measure</th><th>Original</th><th>What if?</th><th>Difference</th></tr></thead><tbody>'+
     row("Armor Class",ha.ac,hb.ac)+row("Hit points",ha.hp,hb.hp)+
     row("Attack bonus",ha.attackBonus,hb.attackBonus,signed)+
     row("Spell save DC",ha.casting?.dc??null,hb.casting?.dc??null,v=>v==null?"—":String(v))+
     row("Expected damage / round",ea,eb,one)+
     row("Hero win chance",ra.wins,rb.wins,pct,true)+
     row("Average rounds",ra.rounds,rb.rounds,one)+
     row("Average damage dealt",ra.dealt,rb.dealt,one)+
     row("Average damage taken",ra.taken,rb.taken,one)+
     row("Times "+esc(ha.name)+" dropped",ra.drops[change.index].count,rb.drops[change.index].count,fmt)+
     '</tbody></table></div><div class="win-compare">'+
     '<div><span>Original</span><div class="winbar"><span class="win-h" style="width:'+ra.wins*100+'%"></span></div></div>'+
     '<div><span>What if?</span><div class="winbar"><span class="win-h" style="width:'+rb.wins*100+'%"></span></div></div></div>'+
     '<details class="arena-more"><summary>Show comparison math</summary><div class="math"><p>Original win chance: '+fmt(Math.round(ra.wins*1000))+' / 1,000 = '+pct(ra.wins)+'. Changed version: '+fmt(Math.round(rb.wins*1000))+' / 1,000 = '+pct(rb.wins)+'.</p>'+
     '<p>Both versions start with the same random seed. Different choices can still lead to different rolls later. Small differences can come from chance. “pp” means percentage points.</p>'+
     '<p><b>Original AC:</b> '+esc(ha.acMath)+'.<br><b>Changed AC:</b> '+esc(hb.acMath)+'.<br><b>Original attack:</b> '+esc(ha.attackMath)+'.<br><b>Changed attack:</b> '+esc(hb.attackMath)+'.</p></div></details>';
    if(hb.warnings.length)html+='<div class="arena-warning"><b>Changed hero:</b><ul>'+hb.warnings.map(w=>'<li>'+esc(w)+'</li>').join("")+'</ul></div>';
    html+='<div class="arena-actions"><button type="button" class="btn secondary" id="w-apply">Use this changed hero</button></div>';
    $("w-result").innerHTML=html;
    $("w-apply").addEventListener("click",()=>{
      const h=change.h;
      if($("w-kind").value==="ability")h.method="custom";
      state.party[change.index]=h;state.selected=change.index;
      refreshHero();status("The changed hero is now in your party.");
    });
   }catch(err){status("The comparison could not finish: "+err.message,true);}
   finally{if(token===runToken){$("w-run").disabled=false;progress.hidden=true;}}
 }
 function formatDelta(a,b){return (b??0)-(a??0);}

 function checkUnits(){
   const {h,m}=compiled();
   return [...h,...m];
 }
 function renderChecks(){
   const units=checkUnits(),prev=$("c-unit").value;
   $("c-unit").innerHTML=units.map((u,i)=>opt(i,u.name+" ("+(u.side==="heroes"?"hero":"monster")+")",prev)).join("");
   if(!$("c-roll").options.length){
    $("c-roll").innerHTML='<optgroup label="Ability checks">'+E.AB.map(k=>opt("check:"+k,E.FULL[k]+" check","")).join("")+'</optgroup>'+
     '<optgroup label="Saving throws">'+E.AB.map(k=>opt("save:"+k,E.FULL[k]+" saving throw","")).join("")+'</optgroup>'+
     '<optgroup label="Skills">'+D.skills.map(s=>opt("skill:"+s.id,s.name+" ("+E.FULL[s.ability]+")","")).join("")+'</optgroup>';
   }
   checkResult(false);
 }
 function checkResult(doRoll){
   const u=checkUnits()[Number($("c-unit").value)||0];if(!u)return;
   const [kind,key]=($("c-roll").value||"check:str").split(":");
   let ability=key,bonus=0,title="",math="";
   if(kind==="save"){
    bonus=u.saves[key];title=E.FULL[key]+" saving throw";
    math=E.FULL[key]+" modifier "+signed(u.mods[key]);
    const extra=bonus-u.mods[key];
    if(extra)math+=" "+E.sign(extra)+" training";
   }else if(kind==="skill"){
    const s=D.skills.find(x=>x.id===key);ability=s.ability;title=s.name+" check";
    bonus=u.mods[ability];math=E.FULL[ability]+" modifier "+signed(u.mods[ability]);
    if(u.side==="monsters"&&u.source!=="custom"){
      const skill=skillDetails[u.source]?.[s.id];
      if(skill!=null){bonus=skill;math+=" → "+signed(skill)+" from the monster's trained skill";}
    }else if(u.side==="heroes"){
      math+=" (the Arena does not assign hero skill proficiencies)";
    }
   }else{
    bonus=u.mods[key];title=E.FULL[key]+" check";math=E.FULL[key]+" modifier "+signed(u.mods[key]);
   }
   const dc=Number($("c-dc").value),mode=$("c-mode").value;
   let p=0;for(let i=1;i<=20;i++)if(i+bonus>=dc)p+=1/20;
   const chance=mode==="advantage"?1-(1-p)*(1-p):mode==="disadvantage"?p*p:p;
   let html='<div class="check-box">';
   let result=$("c-result").dataset;
   if(doRoll){
    const rolls=[],notes=[];
    const count=mode==="normal"?1:2;
    for(let i=0;i<count;i++){
      let r=1+Math.floor(Math.random()*20);
      if(r===1&&u.species&&u.species.includes("halfling")){r=1+Math.floor(Math.random()*20);notes.push("Halfling Lucky rerolls a natural 1.");}
      rolls.push(r);
    }
    const kept=mode==="advantage"?Math.max(...rolls):mode==="disadvantage"?Math.min(...rolls):rolls[0];
    const total=kept+bonus;
    html+='<div class="check-total">'+total+'</div><p class="check-outcome '+(total>=dc?"success":"failure")+'">'+esc(u.name)+(total>=dc?' succeeds! ✨':' does not succeed this time.')+'</p>'+
      '<details class="arena-more" open><summary>Show roll math</summary><div class="math"><p>'+
      (rolls.length===2?'Rolled '+rolls.join(" and ")+' with '+mode+', keeping '+kept+'.':'Rolled '+kept+'.')+
      ' '+kept+' '+E.sign(bonus)+' = <b>'+total+'</b> vs DC '+dc+'.</p><p>'+esc(math)+' = '+signed(bonus)+'.</p>'+notes.map(n=>'<p>'+n+'</p>').join("")+
      '<p>Equal to or higher than the DC succeeds. Unlike attack rolls, ordinary ability checks and saving throws do not automatically succeed on 20 or fail on 1.</p></div></details>';
   }
   html+='<p><b>'+esc(title)+': '+signed(bonus)+'</b> · Chance to succeed: <b>'+pct(chance)+'</b></p>';
   html+='<details class="arena-more"><summary>Show probability math</summary><div class="math"><p>Needs '+Math.max(1,dc-bonus)+' or higher on the d20'+
     (dc-bonus>20?' (impossible with this modifier)':'')+'. A single die succeeds '+Math.round(p*20)+' out of 20 times: '+pct(p)+'.</p>'+
     (mode==="advantage"?'<p>Advantage: 1 − (1 − '+p.toFixed(2)+')² = '+pct(chance)+'.</p>':mode==="disadvantage"?'<p>Disadvantage: '+p.toFixed(2)+'² = '+pct(chance)+'.</p>':'')+
     '</div></details></div>';
   $("c-result").innerHTML=html;
 }
 let skillDetails={};

 function bind(){
   document.querySelectorAll("[data-tab]").forEach(b=>{
    b.addEventListener("click",()=>go(b.dataset.tab));
    b.addEventListener("keydown",e=>{
      if(!["ArrowLeft","ArrowRight","Home","End"].includes(e.key))return;
      e.preventDefault();
      const tabs=[...document.querySelectorAll("[data-tab]")],i=tabs.indexOf(b);
      const next=e.key==="Home"?0:e.key==="End"?tabs.length-1:(i+(e.key==="ArrowRight"?1:-1)+tabs.length)%tabs.length;
      go(tabs[next].dataset.tab);tabs[next].focus();
    });
   });
   document.querySelectorAll("[data-go]").forEach(b=>b.addEventListener("click",()=>showTab(b.dataset.go)));
   $("a-party").addEventListener("click",e=>{
    const b=e.target.closest("[data-hero]");if(!b)return;
    state.selected=Number(b.dataset.hero);spellQuery="";renderParty();renderBuilder();
   });
   $("a-add-hero").addEventListener("click",()=>{
    if(state.party.length>=6)return;
    const classes=["rogue","ranger","barbarian","bard","paladin","druid"];
    const name=names.find(n=>!state.party.some(h=>h.name===n))||"Hero";
    state.party.push(E.defaults(D,S,classes[(state.party.length-3+classes.length)%classes.length],hero().level,name));
    state.selected=state.party.length-1;refreshHero();
   });
   $("a-copy-hero").addEventListener("click",()=>{
    if(state.party.length>=6)return;
    const h=E.clone(hero());h.name=(h.name+" 2").slice(0,40);
    state.party.push(h);state.selected=state.party.length-1;refreshHero();
   });
   $("a-remove-hero").addEventListener("click",()=>{
    if(state.party.length<=1)return;
    state.party.splice(state.selected,1);state.selected=Math.max(0,state.selected-1);refreshHero();
   });
   const builder=$("a-builder");
   builder.addEventListener("input",e=>{
    if(e.target.id==="h-name"){
      hero().name=e.target.value;renderParty();renderStats();save();
    }else if(e.target.id==="h-spell-search"){
      spellQuery=e.target.value;$("h-spell-add").innerHTML=spellOptions(hero());
    }
   });
   builder.addEventListener("change",e=>{
    const t=e.target,h=hero();
    if(t.id==="h-name"){if(!h.name.trim()){h.name="Hero";refreshHero();}return;}
    if(t.id==="h-spell-search")return;
    if(t.id==="h-spell-filter"){spellFilter=t.value;$("h-spell-add").innerHTML=spellOptions(h);return;}
    if(t.dataset.h){
      const k=t.dataset.h;
      if(k==="cls"){
        const fresh=E.defaults(D,S,t.value,h.level,h.name,h.species);
        if((h.method||"standard")==="standard")fresh.method="standard";
        else {fresh.base=E.clone(h.base);fresh.method=h.method;}
        fresh.choices=h.choices;
        state.party[state.selected]=fresh;
        status("Changed class and set its starting equipment and suggested spells.");
      }else if(k==="level"){
        h.level=Number(t.value);
        h.usedAsi=Math.min(Number(h.usedAsi||0),asiCount(h));
        const before=h.spells.length;
        h.spells=h.spells.filter(id=>E.spellAllowed(D,h,E.findSpell(S,id)));
        status(before!==h.spells.length?"Removed spells that are no longer available at this level.":"");
      }else if(k==="species"){
        h.species=t.value;
        h.spells=h.spells.filter(id=>E.spellAllowed(D,h,E.findSpell(S,id)));
        status("");
      }else if(k==="method"){
        h.method=t.value;
        if(h.method==="standard"&&E.AB.map(a=>h.base[a]).sort((a,b)=>b-a).join(",")!=="15,14,13,12,10,8")h.base=E.arrayFor(h.cls);
        if(h.method==="pointbuy"&&E.pointCost(h.base)>27){
          // Keep the closest valid starting point and tell the user.
          h.base={str:8,dex:8,con:8,int:8,wis:8,cha:8};
          E.PRIORITY[h.cls].forEach((a,i)=>h.base[a]=[15,14,13,12,10,8][i]);
          status("Set a recommended point-buy spread using 27 points.");
        }
      }else if(k==="shield")h.shield=t.checked;
      else h[k]=t.value;
      refreshHero();return;
    }
    if(t.dataset.ab){
      const k=t.dataset.ab;
      let v=Number(t.value);
      if(h.method==="standard"||!h.method){
        const other=E.AB.find(a=>a!==k&&h.base[a]===v);
        if(other)h.base[other]=h.base[k];
      }
      const min=h.method==="pointbuy"?8:1,max=h.method==="pointbuy"?15:30;
      h.base[k]=Math.round(E.clamp(v,min,max));
      refreshHero();return;
    }
    if(t.dataset.choice!=null){
      h.choices=(h.choices||["con","dex"]).slice();
      const i=Number(t.dataset.choice),other=1-i;
      if(h.choices[other]===t.value)h.choices[other]=h.choices[i];
      h.choices[i]=t.value;refreshHero();
    }
   });
   builder.addEventListener("click",e=>{
    const t=e.target.closest("button");if(!t)return;
    const h=hero();
    if(t.dataset.removeSpell){h.spells=h.spells.filter(id=>id!==t.dataset.removeSpell);refreshHero();return;}
    if(t.id==="h-recommend"){
      h.base=E.arrayFor(h.cls);h.usedAsi=0;refreshHero();
    }else if(t.id==="h-grow"){
      const k=$("h-growth-ab").value,u=E.character(D,S,h);
      const gain=Math.min(2,20-u.abilities[k]);
      if(gain<=0){status(E.FULL[k]+" is already 20 or higher. Choose another ability.",true);return;}
      h.base[k]+=gain;h.usedAsi=Number(h.usedAsi||0)+1;h.method="custom";refreshHero();
    }else if(t.id==="h-add-spell"){
      const id=$("h-spell-add").value;
      if(id){h.spells.push(id);refreshHero();}
    }else if(t.id==="h-suggest"){
      h.spells=E.defaults(D,S,h.cls,h.level,h.name,h.species).spells;refreshHero();
    }else if(t.id==="h-clear"){
      h.spells=[];refreshHero();
    }
   });
   $("a-monster-search").addEventListener("input",renderMonsterOptions);
   $("a-monster-select").addEventListener("change",renderMonsterPreview);
   $("a-add-monster").addEventListener("click",()=>{if($("a-monster-select").value)addMonsters($("a-monster-select").value,$("a-monster-count").value);});
   $("a-import-custom").addEventListener("click",importCustom);
   $("a-sample-custom").addEventListener("click",()=>{customDraft=sampleCustom();renderCustom();status("");});
   $("a-custom").addEventListener("input",e=>{
    const t=e.target;if(t.dataset.custom&&customDraft)customDraft[t.dataset.custom]=t.value;
   });
   $("a-custom").addEventListener("change",e=>{
    const t=e.target;
    if(t.dataset.custom&&customDraft){customDraft[t.dataset.custom]=t.value;if(t.dataset.custom==="trick")renderCustom();}
   });
   $("a-custom").addEventListener("click",e=>{
    if(e.target.id!=="a-add-custom")return;
    const c=E.clone(customDraft),errors=[];
    const limits={hp:[1,2000],ac:[1,40],speed:[0,200],attack:[-5,30],range:[5,300],initiative:[-5,10]};
    for(const [k,[min,max]] of Object.entries(limits)){
      const n=Number(c[k]);
      if(c[k]===""||!Number.isFinite(n)||n<min||n>max)errors.push(k+" must be between "+min+" and "+max+".");
      c[k]=n;
    }
    if(!E.terms(c.damage))errors.push("Enter damage as dice, such as 1d6+2, or a whole number.");
    if(c.trick==="save"){
      if(c.trickDamage&&!E.terms(c.trickDamage))errors.push("Enter trick damage as dice, such as 2d4.");
      if(!c.trickDamage&&!c.trickCondition)errors.push("Give the saving throw trick some damage or a condition.");
    }
    if(errors.length){$("custom-error").textContent=errors.join(" ");return;}
    delete c.importNotes;
    addMonsters(c,$("custom-count").value,true);
   });
   $("a-encounter").addEventListener("click",e=>{
    const b=e.target.closest("[data-remove-monster]");if(!b)return;
    state.monsters.splice(Number(b.dataset.removeMonster),1);save();renderEncounter();
   });
   $("a-ai").addEventListener("change",e=>{state.ai=e.target.value;save();});
   $("a-distance").addEventListener("change",e=>{state.distance=Number(e.target.value);save();});
   $("a-start").addEventListener("click",()=>{if(ready()){go("battle");newBattle(true);showTab("battle");}});
   $("a-new-battle").addEventListener("click",()=>newBattle(true));
   $("a-play").addEventListener("click",()=>{if(playing)pause();else play();});
   $("a-next").addEventListener("click",()=>{pause();step(1);});
   $("a-prev").addEventListener("click",()=>{pause();step(-1);});
   $("a-finish").addEventListener("click",()=>{if(!playback)return;pause();playback.index=playback.result.events.length-1;drawEvent();});
   $("a-speed").addEventListener("change",()=>{if(playing)schedule();});
   $("a-simulate").addEventListener("click",simulate);
   $("a-sim-cancel").addEventListener("click",()=>{
    runToken++;$("a-simulate").disabled=false;$("a-sim-cancel").hidden=true;$("a-sim-progress").hidden=true;
    $("a-sim-result").innerHTML='<p>Simulation stopped.</p>';
   });
   $("w-hero").addEventListener("change",renderCompareOptions);
   $("w-kind").addEventListener("change",renderCompareOptions);
   $("w-options").addEventListener("change",e=>{
    if(e.target.id==="w-ability"){
      const h=state.party[Number($("w-hero").value)];
      $("w-value").value=Math.min(30,h.base[e.target.value]+2);
    }
   });
   $("w-run").addEventListener("click",compare);
   ["c-unit","c-roll","c-dc","c-mode"].forEach(id=>$(id).addEventListener("change",()=>checkResult(false)));
   $("c-go").addEventListener("click",()=>checkResult(true));
   $("a-reset").addEventListener("click",()=>{
    if(!window.confirm("Reset your Arena party and monsters?"))return;
    pause();playback=null;state=initial();save();renderParty();renderBuilder();renderEncounter();
    $("a-sim-result").innerHTML="";$("w-result").innerHTML="";
    go("heroes");status("The Arena is back to its starting setup.");
   });
 }
 Promise.all([loadSRD("arena"),loadSRD("spells"),loadSRD("monsters")]).then(([d,s,m])=>{
   D=d;S=s;M=m;
   try{
    const saved=JSON.parse(localStorage.getItem(KEY)||"null");
    if(saved&&Array.isArray(saved.party)&&saved.party.length>=1&&saved.party.length<=6&&Array.isArray(saved.monsters)){
      state=saved;state.selected=Math.min(Math.max(0,Number(state.selected)||0),state.party.length-1);
      compiled();
    }
   }catch(_){state=null;}
   if(!state)state=initial();
   let restored=[];
   if(!state.spellSlotsRestored){
    const affected={"bard":[3,6,14],"cleric":[1,2,6,8,17],"druid":[2,6,10,14],"paladin":[3,7,15,18,20],"ranger":[3,7,11,15],"sorcerer":[1,6,14,18],"warlock":[1,6,10,14],"wizard":[2,6,10,14]};
    for(const h of state.party){
      if((affected[h.cls]||[]).includes(Number(h.level))){
        const c=D.classes[h.cls];
        h.spells=h.spells||[];
        const hasClassSpell=h.spells.some(id=>{const s=E.findSpell(S,id);return s&&s.classes.includes(c.name);});
        if(!hasClassSpell){
          const recommended=E.defaults(D,S,h.cls,Number(h.level),h.name,h.species).spells;
          const extra=recommended.filter(id=>!h.spells.includes(id));
          if(extra.length){h.spells.push(...extra);h.slots=E.slotsFor(D,h);restored.push(h.name);}
        }
      }
    }
    state.spellSlotsRestored=true;
    try{localStorage.setItem(KEY,JSON.stringify(state));}catch(_){}
   }
   renderParty();renderBuilder();renderMonsterOptions();renderEncounter();bind();
   $("arena").hidden=false;$("a-loading").hidden=true;status(restored.length?"Restored recommended spells for "+restored.join(", ")+", whose spell slots were missing before.":"");
   // Monster skill details are loaded only if the visitor opens the check tester.
   $("tab-checks").addEventListener("click",()=>{
     if(Object.keys(skillDetails).length)return;
     loadSRD("monsters-detail").then(details=>{
       for(const [id,x] of Object.entries(details)){
         skillDetails[id]={};
         for(const p of x.proficiencies||[])if(p.proficiency.index.startsWith("skill-"))skillDetails[id][p.proficiency.index.slice(6)]=p.value;
       }
     }).catch(()=>{});
   });
 }).catch(err=>{
   console.error(err);
   $("a-loading").textContent="The Arena could not load. Please refresh the page and try again.";
 });
})();
