
(function(root,factory){
 if(typeof module==='object'&&module.exports)module.exports=factory();
 else root.ArenaEngine=factory();
})(typeof self!=='undefined'?self:this,function(){
 'use strict';
 const AB=['str','dex','con','int','wis','cha'];
 const FULL={str:'Strength',dex:'Dexterity',con:'Constitution',int:'Intelligence',wis:'Wisdom',cha:'Charisma'};
 const PRIORITY={
 barbarian:['str','con','dex','wis','cha','int'],bard:['cha','dex','con','wis','int','str'],
 cleric:['wis','con','str','dex','int','cha'],druid:['wis','con','dex','int','str','cha'],
 fighter:['str','con','dex','wis','cha','int'],monk:['dex','wis','con','str','int','cha'],
 paladin:['str','cha','con','wis','dex','int'],ranger:['dex','wis','con','str','int','cha'],
 rogue:['dex','con','wis','int','cha','str'],sorcerer:['cha','con','dex','wis','int','str'],
 warlock:['cha','con','dex','wis','int','str'],wizard:['int','con','dex','wis','cha','str']
 };
 const DEFAULTS={
 barbarian:['greataxe','none',false,[]],
 bard:['rapier','leather-armor',false,['vicious-mockery','thunderwave','healing-word','hideous-laughter','shatter','hypnotic-pattern','hold-monster']],
 cleric:['mace','chain-shirt',true,['sacred-flame','cure-wounds','guiding-bolt','healing-word','bless','spiritual-weapon','flame-strike','heal']],
 druid:['quarterstaff','leather-armor',true,['produce-flame','cure-wounds','thunderwave','moonbeam','entangle','call-lightning','ice-storm']],
 fighter:['longsword','chain-mail',true,[]],
 monk:['quarterstaff','none',false,[]],
 paladin:['longsword','chain-mail',true,['cure-wounds','bless','command','healing-word']],
 ranger:['longbow','leather-armor',false,['cure-wounds','entangle']],
 rogue:['shortbow','leather-armor',false,[]],
 sorcerer:['crossbow-light','none',false,['fire-bolt','ray-of-frost','magic-missile','burning-hands','scorching-ray','fireball','cone-of-cold','chain-lightning']],
 warlock:['mace','leather-armor',false,['eldritch-blast','burning-hands','hold-person','fireball','blight','finger-of-death','disintegrate']],
 wizard:['quarterstaff','none',false,['fire-bolt','ray-of-frost','magic-missile','sleep','burning-hands','scorching-ray','fireball','hold-person','ice-storm','cone-of-cold','disintegrate','meteor-swarm']]
 };
 const clone=x=>JSON.parse(JSON.stringify(x));
 const clamp=(n,a,b)=>Math.min(b,Math.max(a,Number.isFinite(Number(n))?Number(n):a));
 const mod=n=>Math.floor((n-10)/2);
 const sign=n=>n<0?'− '+Math.abs(n):'+ '+n;
 const plus=(a,b)=>a+' '+sign(b);
 function seeded(seed){
  let a=seed>>>0;
  return function(){a=(a+0x6D2B79F5)>>>0;let t=a;t=Math.imul(t^(t>>>15),t|1);t^=t+Math.imul(t^(t>>>7),t|61);return ((t^(t>>>14))>>>0)/4294967296;};
 }
 function terms(expr){
  const s=String(expr==null?'0':expr).replace(/\s+/g,'').replace(/−/g,'-');
  if(!/^[+-]?(?:\d*d\d+|\d+)(?:[+-](?:\d*d\d+|\d+))*$/i.test(s))return null;
  const out=[];
  const re=/([+-]?)(?:(\d*)d(\d+)|(\d+))/ig;let m;
  while((m=re.exec(s))){
   const k=m[1]==='-'?-1:1;
   if(m[3]){
    const n=m[2]===''?1:Number(m[2]),d=Number(m[3]);
    if(n>100||d<2||d>1000)return null;
    out.push({k,n,d});
   }else out.push({k,n:0,d:0,v:Number(m[4])});
  }
  return out;
 }
 const avgCache=new Map();
 function avg(expr){
  const key=String(expr);
  if(avgCache.has(key))return avgCache.get(key);
  const t=terms(key);
  const v=t?t.reduce((s,x)=>s+x.k*(x.d?x.n*(x.d+1)/2:x.v),0):0;
  if(avgCache.size>5000)avgCache.clear();
  avgCache.set(key,v);return v;
 }
 function joinDice(expr,n){n=Number(n)||0;return String(expr)+(n>0?'+'+n:n<0?String(n):'');}
 function doubleDice(expr){
  return (terms(expr)||[]).map((x,i)=>{
   const body=x.d?(x.n*2)+'d'+x.d:String(x.v);
   return (x.k<0?'-':i?'+':'')+body;
  }).join('')||'0';
 }
 function roll(expr,rng,detail=false){
  const t=terms(expr)||[];
  if(!detail){
   let sum=0;
   for(const x of t){
    if(!x.d)sum+=x.k*x.v;
    else for(let i=0;i<x.n;i++)sum+=x.k*(1+Math.floor(rng()*x.d));
   }
   return {total:sum,text:''};
  }
  let sum=0;const parts=[];
  for(const x of t){
   if(!x.d){sum+=x.k*x.v;parts.push((x.k<0?'−':'+')+' '+x.v);}
   else{
    const vals=[];
    for(let i=0;i<x.n;i++){const v=1+Math.floor(rng()*x.d);vals.push(v);sum+=x.k*v;}
    parts.push((x.k<0?'−':'+')+' ['+vals.join(', ')+']');
   }
  }
  let text=parts.join(' ').replace(/^\+ /,'');
  return {total:sum,text:String(expr)+' → '+text+' = '+sum};
 }
 const COST={8:0,9:1,10:2,11:3,12:4,13:5,14:7,15:9};
 function pointCost(base){
  let total=0;
  for(const k of AB){if(!(base[k] in COST))return Infinity;total+=COST[base[k]];}
  return total;
 }
 function arrayFor(cls){
  const vals=[15,14,13,12,10,8],out={};
  (PRIORITY[cls]||PRIORITY.fighter).forEach((k,i)=>out[k]=vals[i]);
  return out;
 }
 function maxSlot(slots){for(let i=9;i>=1;i--)if(slots[i]>0)return i;return 0;}
 function normalize(D,list,h){
  if(!D.classes[h.cls])h.cls='fighter';
  h.level=Math.round(clamp(h.level,1,20));
  if(!D.species[h.species])h.species='human';
  if(!h.base)h.base=arrayFor(h.cls);
  for(const k of AB)h.base[k]=Math.round(clamp(h.base[k]??10,1,30));
  h.slots=slotsFor(D,h);
  h.cantripExtra=h.species==='high-elf';
  h.spells=(h.spells||[]).filter(id=>{
   const s=list.find?findSpell(list,id):null;
   return s&&spellAllowed(D,h,s);
  });
  return h;
 }
 const spellMaps=new WeakMap();
 function findSpell(list,id){
  if(!spellMaps.has(list))spellMaps.set(list,new Map(list.map(s=>[s.id,s])));
  return spellMaps.get(list).get(id);
 }
 function slotsFor(D,h){
  const lv=D.classes[h.cls].levels[String(h.level)];
  const slots=lv?lv.slots.slice():Array(10).fill(0);
  if(h.cls==='warlock')for(const [l,s] of [[11,6],[13,7],[15,8],[17,9]])if(h.level>=l)slots[s]=1;
  return slots;
 }
 function spellAllowed(D,h,s){
  if(!s||!h)return false;
  const c=D.classes[h.cls];
  const slots=slotsFor(D,h);
  const own=s.classes.includes(c.name)&&(s.level===0?!!c.casting:slots.slice(s.level).some(n=>n>0));
  const elf=h.species==='high-elf'&&s.level===0&&s.classes.includes('Wizard');
  return own||elf;
 }
 function defaults(D,list,cls='fighter',level=1,name='Pip',species='human'){
  const d=DEFAULTS[cls]||DEFAULTS.fighter,c=D.classes[cls];
  const h={name,cls,level,species,base:arrayFor(cls),weapon:d[0],armor:d[1],shield:d[2],spells:[],choices:['con','dex'],method:'standard'};
  const slots=slotsFor(D,h),lv=c.levels[String(level)]||{};
  // Prefer the highest available damage spells while retaining lower-level fallbacks.
  const preferred=d[3].filter(id=>{const s=findSpell(list,id);return s&&spellAllowed(D,h,s);});
  const cantrips=preferred.filter(id=>findSpell(list,id).level===0);
  const leveled=preferred.filter(id=>findSpell(list,id).level>0);
  const heal=leveled.filter(id=>D.spells[id]&&['heal'].includes(D.spells[id].kind));
  const damage=leveled.filter(id=>!heal.includes(id)).sort((a,b)=>findSpell(list,b).level-findSpell(list,a).level);
  let can=Number(lv.cantrips||0)+(species==='high-elf'?1:0);
  let ability=c.casting?mod(h.base[c.casting]+(D.species[species].bonus[c.casting]||0)):0;
  let prepared;
  if(['cleric','druid'].includes(cls))prepared=Math.max(1,ability+level);
  else if(cls==='paladin')prepared=level<2?0:Math.max(1,ability+Math.floor(level/2));
  else if(cls==='wizard')prepared=Math.max(1,ability+level);
  else prepared=lv.known||0;
  const chosen=[...new Set([...cantrips.slice(0,Math.max(can,species==='high-elf'?1:0)),...heal.slice(-2),...damage])];
  let count=0;
  h.spells=chosen.filter(id=>findSpell(list,id).level===0||count++<Math.min(8,prepared||0));
  return h;
 }
 function plural(id){
  const irregular={'hand-crossbows':'crossbow-hand','crossbows-light':'crossbow-light'};
  if(id in irregular)return irregular[id];
  return id;
 }
 function weaponProficient(D,h,w,id){
  if(id==='unarmed-strike')return true;
  const p=[...D.classes[h.cls].prof,...(D.species[h.species].prof||[])];
  if(p.includes(w.category.toLowerCase()+'-weapons')||p.includes(id))return true;
  return p.some(x=>plural(x)===id || x==id+'s' || x===id+'es' || (x.endsWith('s')&&x.slice(0,-1)===id));
 }
 function armorProficient(D,h,key){
  const p=D.classes[h.cls].prof;
  return p.includes('all-armor')||p.includes(key)||p.includes(key+'-armor')||(key==='shield'&&p.includes('shields'));
 }
 function fur(D,h){return D.weapons[h.weapon]||D.weapons['unarmed-strike'];}

 function character(D,list,input){
  const h=clone(input),c=D.classes[h.cls]||D.classes.fighter,sp=D.species[h.species]||D.species.human;
  const level=Math.round(clamp(h.level,1,20)),prof=2+Math.floor((level-1)/4);
  const abilities={},bonus={...sp.bonus};
  if(sp.choice){
   const choices=(h.choices||['con','dex']).filter((k,i,a)=>AB.includes(k)&&k!=='cha'&&a.indexOf(k)===i);
   for(const k of choices.slice(0,2))bonus[k]=(bonus[k]||0)+1;
  }
  for(const k of AB)abilities[k]=Math.round(clamp((h.base||{})[k]??10,1,30))+(bonus[k]||0);
  const mods=Object.fromEntries(AB.map(k=>[k,mod(abilities[k])]));
  const w=fur(D,h),wid=h.weapon||'unarmed-strike',armor=D.armors[h.armor]||D.armors.none;
  const warnings=[];
  const monkMode=h.cls==='monk'&&h.armor==='none'&&!h.shield;
  const monkWeapon=wid==='unarmed-strike'||w.props.includes('monk');
  let ability=w.ranged?'dex':'str';
  if(w.props.includes('finesse')||(monkMode&&monkWeapon))ability=mods.dex>mods.str?'dex':'str';
  if(wid==='blowgun')ability='dex';
  const two=w.props.includes('two-handed')||w.ranged&&w.props.includes('two-handed');
  const shield=!!h.shield&&!two;
  if(h.shield&&two)warnings.push('A shield cannot be used with this two-handed weapon, so its +2 AC is not counted.');
  let ac,acMath;
  if(h.armor==='none'||!D.armors[h.armor]){
   ac=10+mods.dex;acMath='10 '+sign(mods.dex)+' DEX';
   if(h.cls==='barbarian'){ac+=mods.con;acMath+=' '+sign(mods.con)+' CON (Unarmored Defense)';}
   if(monkMode){ac+=mods.wis;acMath+=' '+sign(mods.wis)+' WIS (Unarmored Defense)';}
   if((h.spells||[]).includes('mage-armor')){
    const ma=13+mods.dex;
    if(ma>ac){ac=ma;acMath='13 '+sign(mods.dex)+' DEX (Mage Armor cast before battle)';}
   }
  }else{
   const dx=armor.dex?(armor.max!=null?Math.min(armor.max,mods.dex):mods.dex):0;
   ac=armor.base+dx;acMath=armor.base+(armor.dex?' '+sign(dx)+' DEX':' (heavy armor)')+' — '+armor.name;
  }
  if(shield){ac+=2;acMath+=' + 2 shield';}
  if(h.armor!=='none'&&!armorProficient(D,h,armor.category))warnings.push(c.name+' is not proficient with '+armor.name+'.');
  if(shield&&!armorProficient(D,h,'shield'))warnings.push(c.name+' is not proficient with shields.');
  if(h.cls==='druid'&&h.armor!=='none'&&armor.metal)warnings.push('Druids avoid metal armor. Choose a nonmetal option for a typical druid.');
  let hp=Math.max(1,c.hit+mods.con);
  const later=Math.max(1,c.hit/2+1+mods.con);
  hp+=(level-1)*later;
  let hpMath='Level 1: '+c.hit+' '+sign(mods.con)+' CON';
  if(level>1)hpMath+='; '+ (level-1)+' × ('+ (c.hit/2+1)+' '+sign(mods.con)+' CON) for later levels';
  if(h.species==='hill-dwarf'){hp+=level;hpMath+='; +'+level+' Hill Dwarf';}
  hp=Math.max(1,hp);
  const proficient=weaponProficient(D,h,w,wid);
  if(!proficient)warnings.push(c.name+' is not proficient with '+w.name+', so proficiency is not added to attack rolls.');
  let dice=w.dice;
  if(monkMode&&monkWeapon){
   const md=level>=17?'1d10':level>=11?'1d8':level>=5?'1d6':'1d4';
   if(wid==='unarmed-strike'||avg(md)>avg(dice))dice=md;
  }
  const thrown=!w.ranged&&w.props.includes('thrown');
  let damageBonus=mods[ability];
  if(wid==='unarmed-strike'&&!monkMode){ /* unarmed damage still adds Strength */ }
  let weaponDice=joinDice(dice,damageBonus);
  if(wid==='unarmed-strike'&&!monkMode)weaponDice=joinDice('1',damageBonus);
  const attackBonus=mods[ability]+(proficient?prof:0);
  let attacks=1;
  if(['barbarian','fighter','monk','paladin','ranger'].includes(h.cls)&&level>=5)attacks=2;
  if(h.cls==='fighter'&&level>=11)attacks=3;
  if(h.cls==='fighter'&&level>=20)attacks=4;
  if(w.props.includes('loading'))attacks=1;
  const smallHeavy=!!sp.small&&w.props.includes('heavy');
  if(smallHeavy)warnings.push('Small creatures have disadvantage when attacking with a heavy weapon.');
  const reach=w.props.includes('reach')?10:5;
  const baseWeapon={name:w.name,bonus:attackBonus,damage:[{dice:weaponDice,type:w.type}],magical:false,heavy:smallHeavy};
  const weaponAttacks=[];
  if(!w.ranged)weaponAttacks.push({...baseWeapon,kind:'melee',range:reach});
  if(w.ranged)weaponAttacks.push({...baseWeapon,kind:'ranged',range:w.range,long:w.long});
  if(thrown)weaponAttacks.push({...baseWeapon,kind:'ranged',range:w.thrown?.normal||20,long:w.thrown?.long||60,thrown:true});
  const slots=slotsFor(D,{...h,level});
  const casting=c.casting||((h.spells||[]).length&&h.species==='high-elf'?'int':c.casting);
  const ca=casting||'int';
  const spellMod=mods[ca],spellAttack=prof+spellMod,spellDC=8+prof+spellMod;
  const saves=Object.fromEntries(AB.map(k=>[k,mods[k]+(c.saves.includes(k)?prof:0)]));
  let speed=sp.speed;
  if(armor.strength&&abilities.str<armor.strength&&!h.species.includes('dwarf'))speed=Math.max(0,speed-10);
  if(h.cls==='monk'&&h.armor==='none'&&!h.shield&&level>=2)speed+=level>=18?30:level>=14?25:level>=10?20:level>=6?15:10;
  if(h.cls==='barbarian'&&level>=5&&armor.category!=='heavy')speed+=10;
  const selected=(h.spells||[]).filter(id=>spellAllowed(D,{...h,level},findSpell(list,id)));
  return {
   name:String(h.name||'Hero').slice(0,80),side:'heroes',cls:h.cls,className:c.name,level,species:h.species,
   icon:'humanoid',type:'humanoid',abilities,mods,prof,ac,hp,maxHP:hp,speed,saves,
   attacks:weaponAttacks,multi:[],special:[],attackCount:attacks,
   resist:h.species.includes('dwarf')?['poison']:h.species==='dragonborn'||h.species==='tiefling'?['fire']:[],
   immune:[],vulnerable:[],conditions:[],
   casting:selected.length||c.casting?{level,ability:ca,mod:spellMod,attack:spellAttack,dc:spellDC,slots,spells:selected,separateElf:h.species==='high-elf'}:null,
   metal:!!armor.metal||shield,
   armorPenalty:(h.armor!=='none'&&!armorProficient(D,h,armor.category))||(shield&&!armorProficient(D,h,'shield')),
   finesse:w.props.includes('finesse')||w.ranged,
   monk:monkMode&&monkWeapon,
   warnings,acMath,hpMath:hpMath+' = '+hp,
   attackMath:sign(mods[ability]).replace(/^\+ /,'')+' '+FULL[ability]+(proficient?' + '+prof+' proficiency':' + 0 (not proficient)')+' = '+(attackBonus>=0?'+':'')+attackBonus,
   weapon:w.name,weaponDice,attackBonus,
   spellMath:c.casting||selected.length?'8 + '+prof+' proficiency '+sign(spellMod)+' '+FULL[ca]+' = '+spellDC:'This class does not cast spells.'
  };
 }

 function monster(D,baseList,id){
  const m=baseList.find?findSpell(baseList,id):null;
  const x=D.monsters[id];
  if(!m||!x)throw Error('Unknown monster: '+id);
  const abilities={...m.abilities},mods=Object.fromEntries(AB.map(k=>[k,mod(abilities[k])]));
  let casting=null;
  if(x.casting)casting={...clone(x.casting),mod:mods[x.casting.ability]||0};
  if(x.innate){
   if(!casting)casting={level:Math.max(1,Math.ceil(m.crValue)),ability:x.innate.ability,mod:mods[x.innate.ability]||0,
     attack:x.innate.attack??(x.innate.dc-8),dc:x.innate.dc,slots:Array(10).fill(0),spells:[]};
   casting.innate=Object.fromEntries(x.innate.spells.map(s=>[s.id,s.uses===0?999:s.uses]));
   casting.innateDC=x.innate.dc;
   casting.innateAbility=x.innate.ability;
   casting.spells=[...new Set([...casting.spells,...x.innate.spells.map(s=>s.id)])];
  }
  return {name:m.name,side:'monsters',source:id,icon:id==='mimic'?'mimic':m.type.startsWith('swarm')?'beast':m.type,
   type:m.type,level:Math.max(1,m.crValue),cr:m.cr,xp:m.xp,abilities,mods,ac:m.ac,hp:m.hp,maxHP:m.hp,
   speed:x.speed,saves:{...x.saves},attacks:clone(x.attacks),multi:clone(x.multi),special:clone(x.special),
   resist:x.resist.slice(),immune:x.immune.slice(),vulnerable:x.vulnerable.slice(),conditions:x.conditions.slice(),
   pack:x.pack,magicResist:x.magicResist,legendary:x.legendary,casting,prof:2};
 }
 function xpForCR(baseList,cr){
  if(cr==='0')return 10;
  const m=baseList.find(x=>x.cr===String(cr));
  return m?m.xp:50;
 }
 const CR=['0','1/8','1/4','1/2',...Array.from({length:30},(_,i)=>String(i+1))].filter(x=>x!=='29');
 function estimateCR(D,baseList,hp,ac,bonus,damage){
  // Rough estimate: compare a simple strength score with existing SRD monsters.
  const score=Math.sqrt(Math.max(1,hp)*Math.max(1,avg(damage)))*(1+(ac-13)*.06+ (bonus-3)*.06);
  let best='0',diff=Infinity;
  for(const cr of CR){
   const group=baseList.filter(m=>m.cr===cr);
   if(!group.length)continue;
   const scores=group.map(m=>{
    const x=D.monsters[m.id],a=x.attacks[0];
    const n=x.multi.length?Math.max(...x.multi.map(q=>q.length)):1;
    const d=a?Math.max(1,a.damage.reduce((s,p)=>s+avg(p.dice),0))*n:1;
    return Math.sqrt(Math.max(1,m.hp)*d)*(1+(m.ac-13)*.06+((a?a.bonus:3)-3)*.06);
   }).sort((a,b)=>a-b);
   const median=scores[Math.floor(scores.length/2)];
   const delta=Math.abs(Math.log(Math.max(.1,score)/Math.max(.1,median)));
   if(delta<diff){diff=delta;best=cr;}
  }
  return best;
 }
 function custom(D,baseList,c){
  const hp=Math.round(clamp(c.hp??8,1,2000)),ac=Math.round(clamp(c.ac??12,1,40));
  const bonus=Math.round(clamp(c.attack??3,-5,30)),speed=Math.round(clamp(c.speed??30,0,200));
  const damage=terms(c.damage)?String(c.damage).replace(/\s/g,''):'1d6';
  const range=Math.round(clamp(c.range??5,5,300));
  const estimated=!c.cr||c.cr==='auto';
  const cr=estimated?estimateCR(D,baseList,hp,ac,bonus,damage):String(c.cr);
  const init=Math.round(clamp(c.initiative??((ac>=14)?2:0),-5,10));
  const abilities={str:10+2*init,dex:10+2*init,con:10,int:10,wis:10,cha:10};
  const saves=Object.fromEntries(AB.map(k=>[k,k==='str'||k==='dex'?init:0]));
  const mods=Object.fromEntries(AB.map(k=>[k,mod(abilities[k])]));
  const special=[];
  if(c.trick==='sneezes')special.push({name:'Sparkle sneeze',save:'dex',dc:10,damage:[],range:10,shape:'single',condition:'mocked',uses:1});
  if(c.trick==='save')special.push({name:c.trickName||'Special trick',save:c.trickSave||'dex',dc:Math.round(clamp(c.trickDC??11,1,30)),
    damage:c.trickDamage&&terms(c.trickDamage)?[{dice:c.trickDamage,type:c.trickType||'force'}]:[],
    range:30,shape:'single',half:true,condition:c.trickCondition||null,repeat:true,uses:1});
  return {name:String(c.name||'Homemade monster').slice(0,80),side:'monsters',source:'custom',icon:c.icon||'plant',
   type:'monstrosity',level:1,cr,xp:xpForCR(baseList,cr),estimated,abilities,mods,ac,hp,maxHP:hp,speed,saves,
   attacks:[{name:String(c.attackName||'Attack').slice(0,60),bonus,damage:[{dice:damage,type:c.type||'bludgeoning'}],
     kind:range>10?'ranged':'melee',range,long:range,magical:false}],
   multi:[],special,resist:[],immune:[],vulnerable:[],conditions:[],casting:null,prof:2,
   customHeal:c.trick==='snack'};
 }

 const THRESHOLDS=[null,[25,50,75,100],[50,100,150,200],[75,150,225,400],[125,250,375,500],
 [250,500,750,1100],[300,600,900,1400],[350,750,1100,1700],[450,900,1400,2100],
 [550,1100,1600,2400],[600,1200,1900,2800],[800,1600,2400,3600],[1000,2000,3000,4500],
 [1100,2200,3400,5100],[1250,2500,3800,5700],[1400,2800,4300,6400],[1600,3200,4800,7200],
 [2000,3900,5900,8800],[2100,4200,6300,9500],[2400,4900,7300,10900],[2800,5700,8500,12700]];
 function difficulty(heroes,monsters){
  const thresholds=[0,1,2,3].map(i=>heroes.reduce((s,h)=>s+THRESHOLDS[Math.round(clamp(h.level,1,20))][i],0));
  const xp=monsters.reduce((s,m)=>s+(Number(m.xp)||0),0),n=monsters.length;
  const mult=[1,1.5,2,2.5,3,4,5];
  let idx=n<=1?0:n===2?1:n<=6?2:n<=10?3:n<=14?4:5;
  if(n){if(heroes.length<3)idx++;else if(heroes.length>=6)idx--;}
  const multiplier=n?(idx<0?.5:mult[idx]):1;
  // The 2014 table uses ×1 for one monster when a large party lowers the multiplier.
  const adjusted=xp*(n&&heroes.length>=6&&n===1?1:multiplier);
  const used=n&&heroes.length>=6&&n===1?1:multiplier;
  let label='Empty';
  if(n){label='Trivial';['Easy','Medium','Hard','Deadly'].forEach((l,i)=>{if(adjusted>=thresholds[i])label=l;});}
  return {xp,multiplier:used,adjusted,thresholds,label};
 }

 function spellParts(D,u,s,slot){
  const key=String(s.level===0?Math.max(1,Math.min(20,Math.floor(u.casting.level||u.level||1))):slot);
  return (s.scales&&s.scales[key]||[]).map(p=>{
   const st=castStats(D,u,s);
   return {dice:p.dice.replace(/MOD/g,String(st.mod)).replace(/\+-/g,'-'),type:p.type};
  });
 }
 function castStats(D,u,s){
  const c=u.casting;
  if(c.innate && c.innate[s.id]>0 && (!u.slotSpellIds||!u.slotSpellIds.includes(s.id))){
   const m=u.mods[c.innateAbility]||0;
   return {mod:m,dc:c.innateDC,attack:c.attack&&c.spellListHasInnate?c.attack:c.innateAttack??(c.innateDC-8)};
  }
  if(u.side==='heroes'&&u.species==='high-elf'&&s.level===0&&u.elfBorrowed&&u.elfBorrowed[s.id]){
   return {mod:u.mods.int,dc:8+u.prof+u.mods.int,attack:u.prof+u.mods.int};
  }
  return {mod:c.mod,dc:c.dc,attack:c.attack};
 }
 function availableSlot(D,u,s){
  const c=u.casting;if(!c)return null;
  if(c.innate&&c.innate[s.id]>0)return {slot:s.level,innate:true};
  if(s.level===0)return {slot:0};
  for(let i=s.level;i<=9;i++)if(c.slots[i]>0)return {slot:i};
  return null;
 }
 function beams(u,s,slot){
  if(s.beams==='character'){const l=u.casting.level||1;return l>=17?4:l>=11?3:l>=5?2:1;}
  if(s.beams==='rays')return slot+1;
  return 1;
 }
 function defense(u,type,source){
  let immune=false,resist=false,vulnerable=false;
  const physical=['bludgeoning','piercing','slashing'].includes(type);
  function test(entries){
   return (entries||[]).some(e=>{
    e=String(e).toLowerCase();
    if(e===type)return true;
    if(e==='damage from spells')return !!source.spell;
    if(physical&&e.includes(type)&&e.includes('nonmagical'))return !source.magical&&!source.spell;
    return false;
   });
  }
  immune=test(u.immune);resist=test(u.resist);vulnerable=test(u.vulnerable);
  if(u.raging&&physical)resist=true;
  if(u.effects&&u.effects.some(e=>e.name==='protected from energy'&&e.energy===type))resist=true;
  return {immune,resist,vulnerable};
 }
 function multiplier(u,type,source={}){
  const d=defense(u,type,source);
  return d.immune?0:(d.resist?.5:1)*(d.vulnerable?2:1);
 }
 function has(u,c){return u.effects&&u.effects.some(e=>e.name===c);}
 function incapacitated(u){return u.hp<=0||['incapacitated','paralyzed','stunned','unconscious','petrified'].some(c=>has(u,c));}
 function dist(a,b){return Math.max(Math.abs(a.x-b.x),Math.abs(a.y-b.y));}
 function hitChance(bonus,ac,crit=20){
  let n=0;for(let i=1;i<=20;i++)if(i!==1&&(i>=crit||i+bonus>=ac))n++;
  return n/20;
 }
 function critChance(u,kind){return u.cls==='fighter'?(u.level>=15?18:u.level>=3?19:20):20;}

 function spellSpeedMod(u){
  let s=u.speed;
  if(has(u,'slowed'))s-=10;
  if(['grappled','restrained','paralyzed','stunned','unconscious','petrified'].includes('') )return 0;
  if(['grappled','restrained','paralyzed','stunned','unconscious','petrified'].some(c=>has(u,c)))return 0;
  return Math.max(0,s);
 }

 function battle(D,heroes,monsters,options={}){
  const rng=options.rng||Math.random;
  const record=!!options.record;
  const units=clone([...heroes,...monsters]);
  const events=[];
  let round=0,result=null;
  const ai=options.ai||'nearest';
  const startDist=clamp(options.distance??30,5,150);
  const d20=()=>1+Math.floor(rng()*20);
  const counts={heroes:0,monsters:0};
  units.forEach((u,i)=>{u.id=i;counts[u.side]++;});
  const seen={};
  units.forEach(u=>{
   const base=u.name;seen[u.side+':'+base]=(seen[u.side+':'+base]||0)+1;
  });
  const used={};
  for(const side of ['heroes','monsters']){
   const group=units.filter(u=>u.side===side);
   group.forEach((u,i)=>{
    u.x=side==='heroes'?0:startDist;
    u.y=(i-(group.length-1)/2)*10;
    const key=u.side+':'+u.name;
    if(seen[key]>1){used[key]=(used[key]||0)+1;u.name+=' '+used[key];}
    u.effects=[];u.dealt=0;u.taken=0;u.healed=0;u.drops=0;
    u.death={s:0,f:0,stable:false};u.dead=false;
    u.recharging={};u.used={};u.concentration=null;
    u.secondWind=true;u.relentless=true;u.raging=false;
    u.rages=u.cls==='barbarian'?(u.level>=20?999:u.level>=17?6:u.level>=12?5:u.level>=6?4:u.level>=3?3:2):0;
    u.breath=u.species==='dragonborn';u.sneak=false;
    if(u.casting&&u.casting.innate)u.slotSpellIds=(options.originalSlots&&options.originalSlots[u.source])||[];
   });
  }
  // Preserve which monster spells use ordinary slots.
  for(const u of units)if(u.source&&D.monsters[u.source]?.casting&&u.casting)
   u.slotSpellIds=D.monsters[u.source].casting.spells.slice();

  for(const u of units){
   if(u.side==='heroes'&&u.casting&&u.casting.spells.includes('mage-armor')&&u.acMath.includes('Mage Armor cast')){
    const slot=u.casting.slots.findIndex((n,i)=>i>0&&n>0);
    if(slot>0)u.casting.slots[slot]--;
   }
  }
  const snapshot=()=>units.map(u=>({id:u.id,hp:u.hp,maxHP:u.maxHP,x:u.x,y:u.y,
    conditions:[...new Set([...(u.hp<=0?[u.dead?'defeated':u.death.stable?'stable':'unconscious']:[]),...u.effects.map(e=>e.name)])],
    slots:u.casting?u.casting.slots.slice():null,...(u.tempHP>0?{tempHP:u.tempHP}:{})}));
  function log(text,math='',actor=null,target=null,kind='info'){
   if(record)events.push({round,text,math,actor:actor?actor.id:null,target:target?target.id:null,kind,state:snapshot()});
  }
  const alive=u=>u.hp>0&&!u.dead;
  const enemies=u=>units.filter(t=>t.side!==u.side&&alive(t));
  const friends=u=>units.filter(t=>t.side===u.side&&!t.dead);
  function finishCheck(){
   if(!units.some(u=>u.side==='monsters'&&alive(u)))result='heroes';
   else if(!units.some(u=>u.side==='heroes'&&alive(u)))result='monsters';
   return result;
  }
  function endConcentration(u,reason){
   if(!u.concentration)return;
   const c=u.concentration;u.concentration=null;
   for(const t of units){
    if(t.effects.some(e=>e.name==='heroic'&&e.concentration===c.key&&t.tempSource==='heroism:'+c.key)){t.tempHP=0;t.tempSource=null;}
    t.effects=t.effects.filter(e=>e.concentration!==c.key);
   }
   if(reason)log(u.name+' loses concentration on '+c.name+'.',reason,u,null,'condition');
  }
  let effectKey=0;
  function addEffect(src,t,name,extra={}){
   if(name==='frightened'&&has(t,'heroic'))return false;
   if((name==='frightened'||name==='charmed')&&has(t,'warded')&&src&&['aberration','celestial','elemental','fey','fiend','undead'].includes(src.type))return false;
   if((t.conditions||[]).includes(name)){
    log(t.name+' is immune to '+name+'.','',src,t,'condition');return false;
   }
   if(t.side==='heroes'){
    if((name==='charmed')&&['elf','high-elf','half-elf'].includes(t.species))return false;
   }
   const e={name,source:src.id,turns:extra.turns??10,...extra};
   if(extra.concentrating&&src.concentration)e.concentration=src.concentration.key;
   t.effects=t.effects.filter(old=>!(old.name===name&&old.source===src.id));
   t.effects.push(e);
   if(['paralyzed','stunned','unconscious'].includes(name)&&t.concentration)endConcentration(t,t.name+' is '+name+'.');
   log(t.name+' is now '+({mocked:'flustered',blessed:'blessed',baned:'hindered by Bane',guided:'outlined by guiding light',chilled:'unable to heal for a moment',shielded:'protected by Shield of Faith','hunter’s mark':'marked by Hunter’s Mark','divine favor':'empowered by Divine Favor','branding smite':'ready to use Branding Smite','magic weapon':'armed with a magic weapon','faerie fire':'outlined by Faerie Fire','barkskin':'protected by Barkskin','heroic':'inspired by Heroism','protected from energy':'protected from energy'}[name]||name)+'.',
      extra.explain||conditionText[name]||'',src,t,'condition');
   return true;
  }
  function acOf(t){return (has(t,'barkskin')?Math.max(16,t.ac):t.ac)+(has(t,'shielded')?2:0);}
  function rollD20(u,adv,dis){
   let a=d20(),b=null;
   const extras=[];
   function lucky(v){
    if(v===1&&u.species&&u.species.includes('halfling')){const n=d20();if(record)extras.push('Halfling Lucky rerolls 1 → '+n);return n;}
    return v;
   }
   a=lucky(a);
   let mode=adv&&dis?'normal':adv?'advantage':dis?'disadvantage':'normal';
   if(mode!=='normal')b=lucky(d20());
   const kept=mode==='advantage'?Math.max(a,b):mode==='disadvantage'?Math.min(a,b):a;
   let bonus=0;
   if(has(u,'blessed')){const n=1+Math.floor(rng()*4);bonus+=n;if(record)extras.push('Bless +'+n);}
   if(has(u,'baned')){const n=1+Math.floor(rng()*4);bonus-=n;if(record)extras.push('Bane −'+n);}
   return {a,b,kept,mode,bonus,extras};
  }
  function rollText(r){
   let s='Rolls '+(r.b==null?String(r.kept):String(r.a)+' and '+String(r.b)+' ('+r.mode+', keeps '+r.kept+')');
   return s;
  }
  function save(t,ability,dc,src,opts={}){
   let adv=!!opts.adv,dis=false;
   const reasons=[];
   if(opts.adv)reasons.push(opts.advReason||'advantage');
   if(opts.magic){
    if(t.magicResist){adv=true;reasons.push('Magic Resistance');}
    if(t.species&&t.species.includes('gnome')&&['int','wis','cha'].includes(ability)){adv=true;reasons.push('Gnome Cunning');}
   }
   if(opts.condition==='poisoned'&&t.species&&t.species.includes('dwarf')){adv=true;reasons.push('Dwarven Resilience');}
   if(opts.condition==='charmed'&&['elf','high-elf','half-elf'].includes(t.species)){adv=true;reasons.push('Fey Ancestry');}
   if(opts.condition==='frightened'&&t.species&&t.species.includes('halfling')){adv=true;reasons.push('Brave');}
   if(opts.dis){dis=true;reasons.push(opts.disReason||'disadvantage');}
   if(ability==='dex'&&has(t,'restrained')){dis=true;reasons.push('restrained');}
   if(t.armorPenalty&&(ability==='str'||ability==='dex')){dis=true;reasons.push('armor without proficiency');}
   const bonus=t.saves[ability]||0;
   const auto=(ability==='str'||ability==='dex')&&(['paralyzed','stunned','unconscious','petrified'].some(c=>has(t,c))||t.hp<=0);
   let success,math,text;
   if(auto){
    success=false;math=t.name+' automatically fails '+FULL[ability]+' saves while '+
      (t.hp<=0?'unconscious':['paralyzed','stunned','unconscious','petrified'].find(c=>has(t,c)))+'.';
    text=t.name+' automatically fails the '+FULL[ability]+' save.';
   }else{
    const r=rollD20(t,adv,dis),total=r.kept+bonus+r.bonus;
    success=total>=dc;
    if(!success&&t.legendary>0&&opts.important!==false){
     t.legendary--;success=true;
     if(record)r.extras.push('Uses Legendary Resistance to succeed ('+t.legendary+' left)');
    }
    math=rollText(r)+'; '+r.kept+' '+sign(bonus)+(r.bonus?' '+sign(r.bonus):'')+' = '+total+' vs DC '+dc+'.'+
      (reasons.length?' '+reasons.join(', ')+'.':'')+(r.extras.length?' '+r.extras.join('. ')+'.':'');
    text=t.name+' makes a '+FULL[ability]+' save: '+r.kept+' '+sign(bonus)+(r.bonus?' '+sign(r.bonus):'')+' = '+total+' vs DC '+dc+', '+(success?'success':'failure')+'.';
   }
   log(text,math,src||t,t,'save');
   return success;
  }
  function abilityCheck(t,ability,dc){
   const bonus=t.mods[ability]||0;
   const adv=false;
   const r=rollD20({...t,effects:[]},adv,t.armorPenalty&&(ability==='str'||ability==='dex'));
   const total=r.kept+bonus;
   const ok=total>=dc;
   log(t.name+' tries to break free: '+r.kept+' '+sign(bonus)+' = '+total+' vs DC '+dc+', '+(ok?'success':'failure')+'.',
       FULL[ability]+' check. A '+total+' is '+(ok?'at least':'less than')+' DC '+dc+'.',t,t,'save');
   return ok;
  }
  function wakeSleep(t){
   if(has(t,'unconscious')){
    t.effects=t.effects.filter(e=>e.name!=='unconscious');
    log(t.name+' wakes up!', '',t,t,'condition');
   }
  }
  function applyDamage(src,t,parts,source={},half=false,critical=false,shared=null){
   if(t.dead)return 0;
   let total=0;const details=[];
   for(let i=0;i<parts.length;i++){
    const p=parts[i];
    let expr=p.dice;
    if(critical){
     expr=doubleDice(expr);
     if(src.species==='half-orc'&&source.meleeWeapon&&i===0){
      const die=(terms(p.dice)||[]).find(x=>x.d);
      if(die)expr+='+1d'+die.d;
     }
    }
    const r=shared&&shared[i]?shared[i]:roll(expr,rng,record);
    let amount=Math.max(0,r.total);
    if(source.rage&&i===0)amount+=source.rage;
    if(half)amount=Math.floor(amount/2);
    const def=defense(t,p.type,source);
    const before=amount;
    if(def.immune)amount=0;
    else{
     if(def.resist)amount=Math.floor(amount/2);
     if(def.vulnerable)amount*=2;
    }
    total+=amount;
    if(record){
     let line=r.text+' '+p.type;
     if(source.rage&&i===0)line+=' + '+source.rage+' Rage';
     if(half)line+='; successful save halves damage';
     if(def.immune)line+='; immune → 0';
     else if(def.resist)line+='; resistance → '+amount;
     if(def.vulnerable&&!def.immune)line+='; vulnerability → '+amount;
     details.push(line+' ['+amount+']');
    }
   }
   if(source.noKnockout)total=Math.min(total,Math.max(0,t.hp-1));
   const wasDown=t.hp<=0;
   if(wasDown){
    if(total>0){
     t.death.stable=false;
     t.death.f+=critical?2:1;
     if(total>=t.maxHP||t.death.f>=3){t.dead=true;log(t.name+' dies after being hit while down.','',src,t,'down');}
     else log(t.name+' is hit while down and gets '+(critical?2:1)+' death save failure'+((critical)?'s':'')+'.','',src,t,'down');
    }
    return 0;
   }
   let absorbed=0;
   if(total>0&&t.tempHP>0){
    absorbed=Math.min(t.tempHP,total);
    t.tempHP-=absorbed;
    if(record)details.push('Temporary HP absorb '+absorbed+' damage; '+t.tempHP+' temporary HP left.');
   }
   const hpDamage=total-absorbed;
   const overflow=hpDamage-t.hp;
   t.hp=Math.max(0,t.hp-hpDamage);
   src.dealt+=total;t.taken+=total;
   if(total>0)wakeSleep(t);
   if(record)log(t.name+' takes '+total+' damage. '+(absorbed?'Temporary HP absorbed '+absorbed+'. ':'')+(t.hp>0?t.hp+' / '+t.maxHP+' HP left.':'It drops to 0 HP!').replace(/^It /,t.name+' '),
       details.join('\n')+(critical?'\nCritical hit: damage dice are doubled; flat bonuses are not.':''),src,t,'damage');
   if(t.hp===0){
    if(t.species==='half-orc'&&t.relentless){
     t.relentless=false;t.hp=1;
     log(t.name+' holds on with Relentless Endurance and stays at 1 HP!','',src,t,'heal');
    }else{
     t.drops++;
     endConcentration(t,'');
     t.effects=[];
     t.tempHP=0;
     t.raging=false;
     if(t.side==='monsters'||overflow>=t.maxHP){
      t.dead=true;
      log(t.name+(t.side==='monsters'?' is defeated!':' drops from massive damage and dies.'),
        overflow>=t.maxHP?'Remaining damage '+overflow+' is at least maximum HP '+t.maxHP+'.':'',src,t,'down');
     }else log(t.name+' falls unconscious. Friends can still heal '+t.name+'.','',src,t,'down');
    }
   }else if(total>0){
    if(t.concentration){
     const dc=Math.max(10,Math.floor(total/2));
     const ok=save(t,'con',dc,t,{important:false,magic:false});
     if(!ok)endConcentration(t,'Concentration DC = max(10, '+total+' ÷ 2) = '+dc+'.');
    }
    const laugh=t.effects.find(e=>e.name==='incapacitated'&&e.laughter);
    if(laugh){
     if(save(t,'wis',laugh.dc,units[laugh.source],{adv:true,advReason:'advantage when taking damage',important:false})){
      t.effects=t.effects.filter(e=>e!==laugh&&!(e.name==='prone'&&e.laughter));
      log(t.name+' stops laughing.', '',t,t,'condition');
     }
    }
   }
   return total;
  }
  function heal(src,t,amount,label,math=''){
   if(t.dead)return 0;
   if(has(t,'chilled')){log(t.name+" can't regain hit points because of Chill Touch.",'',src,t,'heal');return 0;}
   const before=t.hp;
   t.hp=Math.min(t.maxHP,t.hp+Math.max(0,amount));
   const gained=t.hp-before;
   src.healed+=gained;
   if(before<=0&&t.hp>0){t.death={s:0,f:0,stable:false};}
   log((label||src.name+' heals '+t.name)+': '+t.name+' regains '+gained+' HP.','',src,t,'heal');
   if(record)events[events.length-1].math=math||('HP '+before+' → '+t.hp+' (maximum '+t.maxHP+').');
   return gained;
  }
  function chosenTarget(u,predicate=null){
   let list=enemies(u);
   if(predicate){const p=list.filter(predicate);if(p.length)list=p;}
   list=list.filter(t=>!has(t,'unconscious')).concat([]); 
   if(!list.length)return null;
   // Sleeping enemies remain valid targets only if no awake enemies are present.
   if(u.side==='monsters'){
    return list.slice().sort((a,b)=>ai==='weakest'?(a.hp-b.hp)||(dist(u,a)-dist(u,b)):(dist(u,a)-dist(u,b)))[0];
   }
   return list.slice().sort((a,b)=>{
    // Heroes prefer nearby foes, then finish weaker ones.
    return dist(u,a)-dist(u,b)||a.hp-b.hp;
   })[0];
  }
  function targetForMonsterOrHero(u){
   let list=enemies(u);
   const awake=list.filter(t=>!has(t,'unconscious'));
   if(awake.length)list=awake;
   if(!list.length)return null;
   return list.slice().sort((a,b)=>{
    if(ai==='weakest'&&u.side==='monsters')return a.hp-b.hp||dist(u,a)-dist(u,b);
    return dist(u,a)-dist(u,b)||a.hp-b.hp;
   })[0];
  }
  function moveToward(u,t,range){
   if(!t||dist(u,t)<=range||u.move<=0)return;
   const d=dist(u,t);
   const need=Math.max(0,d-Math.max(5,range));
   let step=Math.min(u.move,need);
   if(step<=0)return;
   // Move toward the target along a straight line, stopping at useful range.
   const ratio=step/d;
   let nx=u.x+(t.x-u.x)*ratio,ny=u.y+(t.y-u.y)*ratio;
   // Keep actors from standing on exactly the same point.
   u.x=Math.round(nx/5)*5;u.y=Math.round(ny/5)*5;
   if(u.x===t.x&&u.y===t.y)u.x+=u.side==='heroes'?-5:5;
   u.move-=step;
   log(u.name+' moves '+step+' ft. toward '+t.name+'.','Movement: '+step+' ft.; distance now '+dist(u,t)+' ft. Starting speed: '+u.speed+' ft.',u,t,'move');
  }
  function attackOutcome(a,t,attack,source={}){
   if(!t||t.dead||t.hp<=0)return;
   let adv=false,dis=false;const reasons=[];
   const yes=(c,msg)=>{if(c){adv=true;if(record)reasons.push('Advantage: '+msg);}};
   const no=(c,msg)=>{if(c){dis=true;if(record)reasons.push('Disadvantage: '+msg);}};
   const range=dist(a,t),melee=attack.kind==='melee';
   yes(has(t,'paralyzed')||has(t,'stunned')||has(t,'unconscious')||has(t,'restrained'),'target cannot defend itself well');
   yes(has(t,'blinded'),'target is blinded');
   if(has(t,'prone')){
    if(range<=5)yes(true,'target is prone and attacker is within 5 ft.');
    else no(true,'target is prone and attacker is farther away');
   }
   yes(has(t,'guided'),'Guiding Bolt');
   yes(has(t,'faerie fire'),'Faerie Fire');
   if(a.side!==t.side){
    yes(has(a,'invisible')&&!has(a,'faerie fire')&&!has(a,'branded'),'attacker is invisible');
    no(has(t,'invisible')&&!has(t,'faerie fire')&&!has(t,'branded'),'target is invisible');
   }
   no(has(t,'warded')&&['aberration','celestial','elemental','fey','fiend','undead'].includes(a.type),'Protection from Evil and Good');
   yes(a.pack&&units.some(f=>f!==a&&f.side===a.side&&alive(f)&&!incapacitated(f)&&dist(f,t)<=5),'Pack Tactics');
   yes(source.spell&&source.id==='shocking-grasp'&&t.metal,'target wears metal armor');
   no(has(a,'poisoned'),'attacker is poisoned');
   no(has(a,'blinded'),'attacker is blinded');
   no(has(a,'restrained'),'attacker is restrained');
   no(has(a,'prone'),'attacker is prone');
   no(has(a,'frightened'),'attacker is frightened');
   no(has(a,'mocked'),'disadvantage on this attack');
   no(!!attack.heavy,'heavy weapon');
   no(a.armorPenalty,'armor without proficiency');
   if(attack.kind==='ranged'){
    no(range>attack.range,'long range');
    no(units.some(e=>e.side!==a.side&&alive(e)&&!incapacitated(e)&&dist(a,e)<=5),'enemy within 5 ft.');
   }
   const guided=t.effects.find(e=>e.name==='guided');
   if(guided)t.effects=t.effects.filter(e=>e!==guided);
   if(has(a,'mocked'))a.effects=a.effects.filter(e=>e.name!=='mocked');
   const magic=source.weapon?a.effects.find(e=>e.name==='magic weapon'):null;
   const attackBonus=attack.bonus+(magic?magic.bonus:0);
   const r=rollD20(a,adv,dis);
   const ac=acOf(t),total=r.kept+attackBonus+r.bonus;
   const threshold=source.weapon?critChance(a,attack.kind):20;
   let crit=r.kept>=threshold;
   const hit=r.kept!==1&&(crit||total>=ac);
   if(hit&&range<=5&&(has(t,'paralyzed')||has(t,'unconscious')))crit=true;
   const verb=source.spell?'casts '+attack.name+' at':a.side==='heroes'?'attacks':'uses '+attack.name+' on';
   const inline=r.kept+' '+sign(attack.bonus)+(magic?' '+sign(magic.bonus)+' Magic Weapon':'')+(r.bonus?' '+sign(r.bonus):'')+' = '+total;
   const text=a.name+' '+verb+' '+t.name+'! '+rollText(r)+' → '+inline+' vs AC '+ac+', '+(hit?(crit?'critical hit!':'hit!'):'miss.');
   let math='d20'+(r.mode!=='normal'?' with '+r.mode:'')+': '+inline+'. '+(hit?'Hits':'Misses')+' against AC '+ac+'.';
   if(r.kept===1)math+=' A natural 1 always misses.';
   else if(crit)math+=' Critical hit.';
   if(reasons.length)math+='\n'+reasons.join('\n');
   if(adv&&dis)math+='\nAdvantage and disadvantage cancel each other.';
   if(r.extras.length)math+='\n'+r.extras.join('\n');
   log(text.replace(/Rolls \d+ → /,'Rolls ').replace(/Rolls (\d+ and \d+ .*?) → /,'Rolls $1 → '),math,a,t,hit?'attack':'miss');
   if(!hit)return;

   const parts=attack.damage.map(p=>({...p}));
   if(source.weapon&&a.cls==='rogue'&&!a.sneak&&a.finesse&&!dis){
    const ally=units.some(f=>f!==a&&f.side===a.side&&alive(f)&&!incapacitated(f)&&dist(f,t)<=5);
    if((adv&&!dis)||ally){
     a.sneak=true;parts.push({dice:Math.ceil(a.level/2)+'d6',type:parts[0]?.type||'piercing'});
     if(record)log(a.name+' adds Sneak Attack!','Once per turn: '+Math.ceil(a.level/2)+'d6, because '+(adv?'the attack has advantage.':'an ally is next to the target.'),'',''); 
     if(record){events[events.length-1].actor=a.id;events[events.length-1].target=t.id;}
    }
   }
   let branding=null;
   if(source.weapon){
    if(magic){
     if(parts.length)parts[0].dice=joinDice(parts[0].dice,magic.bonus);
     else parts.push({dice:String(magic.bonus),type:'bludgeoning'});
    }
    const mark=t.effects.find(e=>e.name==='hunter’s mark'&&e.source===a.id);
    if(mark){
     parts.push({dice:'1d6',type:parts[0]?.type||'piercing'});
     if(record)log(a.name+' adds Hunter’s Mark damage!','Hunter’s Mark: extra 1d6 damage on a weapon hit against the marked target.',a,t,'info');
    }
    if(has(a,'divine favor')){
     parts.push({dice:'1d4',type:'radiant'});
     if(record)log(a.name+' adds Divine Favor damage!','Divine Favor: extra 1d4 radiant damage.',a,t,'info');
    }
    branding=a.effects.find(e=>e.name==='branding smite');
    if(branding){
     parts.push({dice:branding.dice,type:'radiant'});
     a.effects=a.effects.filter(e=>e!==branding);
     if(record)log(a.name+' adds Branding Smite damage!','Branding Smite: extra '+branding.dice+' radiant damage on the next weapon hit.',a,t,'info');
    }
   }
   let rage=0;
   if(source.weapon&&a.raging&&melee&&a.strengthMelee)rage=a.level>=16?4:a.level>=9?3:2;
   const hitSource={...source,rage,meleeWeapon:source.weapon&&melee};
   if(magic)hitSource.magical=true;
   const dealt=parts.length?applyDamage(a,t,parts,hitSource,false,crit):0;
   if(branding){
    if(a.concentration&&a.concentration.key===branding.concentration)endConcentration(a,'');
    if(t.hp>0)addEffect(a,t,'branded',{turns:10,explain:'Branding Smite: the target is visible and sheds dim light.'});
   }
   if(source.spell&&source.id==='vampiric-touch'&&dealt>0)heal(a,a,Math.floor(dealt/2),a.name+' drains a little life','Half of '+dealt+' = '+Math.floor(dealt/2)+'.');
   if(t.hp<=0)return;
   if(source.spell){
    if(source.id==='guiding-bolt')addEffect(a,t,'guided',{expiresStart:a.id});
    if(source.id==='ray-of-frost')addEffect(a,t,'slowed',{expiresStart:a.id});
    if(source.id==='chill-touch')addEffect(a,t,'chilled',{expiresStart:a.id});
   }
   if(attack.effect){
    const e=attack.effect;
    const ok=save(t,e.save,e.dc,a,{condition:e.condition});
    if(e.damage&&e.damage.length&&(!ok||e.half))applyDamage(a,t,e.damage,{magical:false},ok&&e.half);
    if(!ok&&e.condition&&t.hp>0)applyCondition(a,t,e);
   }
  }
  function applyCondition(a,t,e){
   let kind=e.repeat==='strength'?'strength':e.repeat==='none'||e.condition==='prone'?'none':e.repeatAt==='round'?'round':'save';
   if(!e.save&&e.condition!=='prone'&&e.repeat!=='noneCon')kind='none';
   if(e.repeat==='noneCon')kind='con';
   const extra={save:e.save,dc:e.dc,saveKind:kind,concentrating:!!e.concentrating,turns:e.concentrating?10:3};
   if(e.condition==='paralyzed'||e.saveKind)extra.turns=10;
   addEffect(a,t,e.condition,extra);
   if(e.laughter){
    const last=t.effects[t.effects.length-1];if(last)last.laughter=true;
    addEffect(a,t,'prone',{...extra,laughter:true,saveKind:'none'});
   }
  }

 function inRange(u,t,s){
  const d=dist(u,t);
  if(s.shape==='cone'||s.shape==='cube')return d<=s.size;
  if(s.shape==='line')return d<=s.size;
  return d<=s.range;
 }
 function areaFor(u,t,s){
  if(s.shape==='single')return [t];
  let center=t;
  let list=units.filter(v=>alive(v));
  if(s.shape==='sphere'||s.shape==='radius'){
   if(s.range===0&&s.monsterSelf)center=u;
   list=list.filter(v=>dist(center,v)<=s.size);
  }else{
   const dx=t.x-u.x,dy=t.y-u.y,len=Math.hypot(dx,dy)||1;
   list=list.filter(v=>{
    if(v===u)return false;
    const x=v.x-u.x,y=v.y-u.y;
    const along=(x*dx+y*dy)/len;
    const across=Math.abs(x*dy-y*dx)/len;
    if(s.shape==='line')return along>=0&&along<=s.size+.01&&across<=5;
    if(s.shape==='cube')return along>0&&along<=s.size+.01&&across<=s.size/2+.01;
    // Cone width equals distance from its origin.
    return along>0&&dist(u,v)<=s.size+.01&&across<=along/2+.01;
   });
   if(!list.includes(t))list.push(t);
  }
  if(s.selective)list=list.filter(v=>v.side!==u.side);
  if(s.maxTargets){
   const foes=list.filter(v=>v.side!==u.side).sort((a,b)=>(a===t?-1:b===t?1:dist(t,a)-dist(t,b)));
   list=foes.slice(0,s.maxTargets).concat(s.selective?[]:list.filter(v=>v.side===u.side));
  }
  return list;
 }
 function castPayment(u,s){return availableSlot(D,u,s);}
 function statsFor(u,s,pay){
  const c=u.casting;
  if(pay&&pay.innate)return {mod:u.mods[c.innateAbility]||0,dc:c.innateDC,attack:c.innateDC-8};
  if(u.side==='heroes'&&u.species==='high-elf'&&s.level===0&&u.borrowed&&u.borrowed.includes(s.id))
   return {mod:u.mods.int,dc:8+u.prof+u.mods.int,attack:u.prof+u.mods.int};
  return {mod:c.mod,dc:c.dc,attack:c.attack};
 }
 function partsFor(u,s,pay){
  const lv=s.level===0?Math.max(1,Math.min(20,Math.floor(u.casting.level||u.level||1))):pay.slot;
  const st=statsFor(u,s,pay);
  return (s.scales[String(lv)]||[]).map(p=>{
   let dice=p.dice;
   if(dice.includes('MOD')){
    dice=dice.replace(/\+MOD$/, '');
    dice=joinDice(dice,st.mod);
   }
   return {dice,type:p.type};
  });
 }
 function eligible(u,t,s){
  if(s.only&&t.type!==s.only)return false;
  if(s.exclude&&s.exclude.includes(t.type))return false;
  if(s.id==='sleep'&&(t.type==='undead'||t.conditions.includes('charmed')||t.conditions.includes('unconscious')))return false;
  if(s.condition&&t.conditions.includes(s.condition))return false;
  if(s.id==='hideous-laughter'&&t.abilities.int<=4)return false;
  if(s.id==='power-word-stun'&&t.hp>150)return false;
  return true;
 }
 function saveProbability(t,ability,dc){
  const bonus=t.saves[ability]||0;
  return Math.max(0,Math.min(20,21-(dc-bonus)))/20;
 }
 function comboEnergy(u){
  const types=['acid','cold','fire','lightning','thunder'],count={};
  for(const e of enemies(u)){
   for(const a of [...(e.attacks||[]),...(e.special||[])])for(const p of a.damage||[])if(types.includes(p.type))count[p.type]=(count[p.type]||0)+(terms(p.dice)?avg(p.dice):3);
   for(const id of e.casting?.spells||[]){
    const s=D.spells[id];if(!s||!s.scales)continue;
    const first=Object.values(s.scales)[0]||[];
    for(const p of first)if(types.includes(p.type))count[p.type]=(count[p.type]||0)+avg(p.dice)/2;
   }
  }
  return Object.keys(count).sort((a,b)=>count[b]-count[a])[0]||null;
 }
 function weaponPower(v){
  if(!v.attacks||!v.attacks.length)return 0;
  const a=v.attacks[0];
  return a.damage.reduce((n,p)=>n+avg(p.dice),0)*(v.side==='heroes'?(v.attackCount||1):1);
 }
 function evaluateCombo(u,s,pay,primary){
  if(round>4||u.used['combo:'+s.id])return null;
  if(s.concentration&&u.concentration)return null;
  const foes=enemies(u);if(!foes.length)return null;
  const allies=friends(u).filter(v=>alive(v)&&dist(u,v)<=(s.range===5?s.range+Math.max(0,u.move||0):s.range));
  const nearest=[...foes].sort((a,b)=>dist(u,a)-dist(u,b));
  let target=null,extra={};
  const martial=[...allies].sort((a,b)=>weaponPower(b)-weaponPower(a)||dist(u,a)-dist(u,b));
  const needsDefense=[...allies].sort((a,b)=>{
   const da=Math.min(...foes.map(f=>dist(f,a))),db=Math.min(...foes.map(f=>dist(f,b)));
   return da-db||a.ac-b.ac;
  });
  switch(s.id){
   case 'hunters-mark':{
    if(!u.attacks.length)return null;
    const list=foes.filter(f=>dist(u,f)<=s.range);
    target=primary&&list.includes(primary)?primary:list.sort((a,b)=>dist(u,a)-dist(u,b))[0];
    break;
   }
   case 'divine-favor':case 'branding-smite':
    if(u.attacks.length)target=u;break;
   case 'magic-weapon':
    target=martial.find(v=>v.attacks.length&&v.attacks.some(a=>!a.magical)&&!has(v,'magic weapon'));break;
   case 'faerie-fire':{
    let best=-Infinity;
    for(const f of foes){
     if(dist(u,f)>s.range)continue;
     const area=faerieArea(f);
     let value=0;
     for(const v of area){
      if(v.side!==u.side){if(!has(v,'faerie fire'))value+=1-saveProbability(v,'dex',statsFor(u,s,pay).dc);}
      else value-=1.5;
     }
     if(value>best){best=value;target=f;}
    }
    if(best<.7&&!(foes.length===1&&best>.35))return null;
    break;
   }
   case 'aid':
    target=allies.filter(v=>!has(v,'aided')).sort((a,b)=>dist(u,a)-dist(u,b))[0];break;
   case 'false-life':
    if(!(u.tempHP>0))target=u;break;
   case 'barkskin':
    target=needsDefense.find(v=>v.ac<16&&!has(v,'barkskin'));break;
   case 'heroism':
    if(statsFor(u,s,pay).mod>0)target=needsDefense.find(v=>!has(v,'heroic'));break;
   case 'protection-from-energy':{
    const energy=comboEnergy(u);if(!energy)return null;
    target=needsDefense.find(v=>!v.resist.includes(energy)&&!v.immune.includes(energy)&&!has(v,'protected from energy'));
    extra.energy=energy;break;
   }
   case 'greater-invisibility':
    target=martial.find(v=>!has(v,'invisible'));break;
   case 'protection-from-evil-and-good':
    if(foes.some(f=>['aberration','celestial','elemental','fey','fiend','undead'].includes(f.type)))
     target=needsDefense.find(v=>!has(v,'warded'));
    break;
  }
  if(!target)return null;
  const plan=u.attacks.length?weaponPlan(u,primary&&primary.hp>0?primary:nearest[0]):null;
  const weapon=plan&&plan.reachable?plan.value:0;
  // Use support spells early when several rounds of benefit are likely.
  let score=(s.id==='greater-invisibility'?18:s.id==='aid'?12:9);
  if(round===1)score=Math.max(score,weapon*1.15+1);
  else if(round===2)score=Math.max(score,weapon*.9);
  return {s,pay,target,score,support:true,...extra};
 }
 function faerieArea(center){
  return units.filter(v=>alive(v)&&dist(center,v)<=10);
 }
 function grantTemp(u,v,amount,source,math){
  const before=v.tempHP||0;
  if(amount>before){
   v.tempHP=amount;v.tempSource=source;
  }
  log(v.name+' has '+(v.tempHP||0)+' temporary HP.',math+' Temporary HP do not add together; use the higher amount.',u,v,'condition');
 }
 function castCombo(u,choice){
  const {s,pay,target:t}=choice,st=statsFor(u,s,pay);
  if(dist(u,t)>s.range){
   moveToward(u,t,s.range);
   if(dist(u,t)>s.range)return;
  }
  u.used['combo:'+s.id]=true;
  beginSpell(u,s,pay,t===u?null:t);
  const long=['aid','false-life','barkskin','protection-from-energy','magic-weapon','protection-from-evil-and-good','hunters-mark'].includes(s.id);
  const add=(v,name,explain,extra={})=>addEffect(u,v,name,{concentrating:s.concentration,turns:long?100:10,explain,comboEnd:true,...extra});
  switch(s.id){
   case 'hunters-mark':
    add(t,'hunter’s mark','Hunter’s Mark: '+u.name+' deals an extra 1d6 damage when hitting '+t.name+' with a weapon.');
    u.concentration.readyRound=round;break;
   case 'divine-favor':add(u,'divine favor','Divine Favor: weapon hits deal an extra 1d4 radiant damage.');break;
   case 'branding-smite':{
    const dice=(2+pay.slot-s.level)+'d6';
    add(u,'branding smite','Branding Smite: the next weapon hit deals an extra '+dice+' radiant damage.',{dice});break;
   }
   case 'magic-weapon':{
    const bonus=pay.slot>=6?3:pay.slot>=4?2:1;
    add(t,'magic weapon','Magic Weapon: +'+bonus+' to weapon attack rolls and damage, and the weapon counts as magical.',{bonus});break;
   }
   case 'faerie-fire':
    for(const v of faerieArea(t))if(!save(v,'dex',st.dc,u,{magic:true}))
     add(v,'faerie fire','Faerie Fire: attack rolls against this creature have advantage.');
    break;
   case 'aid':{
    const n=5+5*(pay.slot-s.level);
    const list=friends(u).filter(v=>alive(v)&&dist(u,v)<=s.range&&!has(v,'aided'))
     .sort((a,b)=>dist(u,a)-dist(u,b)).slice(0,3);
    for(const v of list){
     v.maxHP+=n;v.hp+=n;
     add(v,'aided','Aid: current and maximum HP each increase by '+n+'.');
     log(v.name+' gains '+n+' HP from Aid.',v.name+': '+v.hp+' / '+v.maxHP+' HP.',u,v,'heal');
    }
    break;
   }
   case 'false-life':{
    const expr=joinDice('1d4',4+5*(pay.slot-s.level));
    const r=roll(expr,rng,record);
    grantTemp(u,u,r.total,'false-life',r.text+'.');break;
   }
   case 'barkskin':add(t,'barkskin','Barkskin: AC is at least 16 before Shield of Faith.');break;
   case 'heroism':
    t.effects=t.effects.filter(e=>e.name!=='frightened');
    add(t,'heroic','Heroism: immune to being frightened; gains '+Math.max(0,st.mod)+' temporary HP at the start of each turn.',{amount:Math.max(0,st.mod)});break;
   case 'protection-from-energy':
    add(t,'protected from energy','Protection from Energy: resistance to '+choice.energy+' damage.',{energy:choice.energy});
    log(u.name+' chooses '+choice.energy+' for Protection from Energy.','The chosen damage type is the one the opposing creatures use most.',u,t,'info');break;
   case 'greater-invisibility':
    add(t,'invisible','Greater Invisibility: this creature attacks with advantage, and attacks against it have disadvantage.');break;
   case 'protection-from-evil-and-good':
    add(t,'warded','Protection from Evil and Good: aberrations, celestials, elementals, fey, fiends, and undead attack this creature with disadvantage and cannot charm or frighten it.');break;
  }
 }
 function evaluateSpell(u,s,primary){
  const pay=castPayment(u,s);if(!pay)return null;
  if(s.kind==='combo')return evaluateCombo(u,s,pay,primary);
  const st=statsFor(u,s,pay);
  if(s.kind==='heal')return null;
  if(s.kind==='buff'){
   if(round>2)return null;
   if(s.id==='bané')return null;
   const list=s.id==='bane'?enemies(u):friends(u).filter(alive);
   const candidates=list.filter(t=>dist(u,t)<=s.range);
   if(!candidates.length)return null;
   if(s.concentration&&u.concentration)return null;
   if(candidates.some(t=>has(t,s.id==='bless'?'blessed':s.id==='bane'?'baned':'shielded')))return null;
   const foes=enemies(u).length;
   if(foes<2&&s.id!=='shield-of-faith')return null;
   return {s,pay,target:candidates[0],score:foes>=2?7+foes:5,support:true};
  }
  let best=null;
  for(const t of enemies(u)){
   if(!inRange(u,t,s)||!eligible(u,t,s))continue;
   let score=0;
   const targets=areaFor(u,t,s);
   if(s.kind==='control'){
    if(s.concentration&&u.concentration)continue;
    if(t.effects.some(e=>['paralyzed','restrained','stunned','unconscious','incapacitated','blinded'].includes(e.name)))continue;
    for(const v of targets){
     if(!eligible(u,v,s))continue;
     let value=4;
     if(s.id==='sleep'){
      value=v.hp<=avg((5+2*(pay.slot-1))+'d8')?8:0;
     }else if(s.save)value*=1-saveProbability(v,s.save,st.dc);
     if(v.side===u.side)score-=value*2;else score+=value;
    }
    // Control remains optional and is chosen when it offers a reasonable tactical benefit.
    score*= .85;
   }else{
    const parts=partsFor(u,s,pay);
    const n=beams(u,s,pay.slot);
    for(const v of targets){
     let value=parts.reduce((sum,p)=>sum+Math.max(0,avg(p.dice))*multiplier(v,p.type,{spell:true,magical:true}),0);
     if(s.kind==='attack'){
      const p=hitChance(st.attack,acOf(v));
      value*=p;
     }else if(s.kind==='save'){
      const p=saveProbability(v,s.save,st.dc);
      value*=(1-p)+(s.half?p/2:0);
     }
     value*=n;
     if(v.side===u.side)score-=value*2.5;
     else score+=Math.min(value,v.hp+3);
    }
   }
   if(u.side==='monsters'&&primary===t)score+=.1;
   if(!best||score>best.score)best={s,pay,target:t,score};
  }
  return best;
 }
 function spend(u,s,pay){
  const c=u.casting;
  if(pay.innate)c.innate[s.id]--;
  else if(pay.slot>0)c.slots[pay.slot]--;
  if(s.bonus)u.bonusUsed=true;else u.actionUsed=true;
  if(pay.slot>0||s.bonus)u.spellTurn=s.bonus?'bonus':s.level>0?'leveled':u.spellTurn;
  if(s.bonus)u.bonusSpell=true;
  if(!s.bonus)u.actionSpell=s.level===0?'cantrip':'leveled';
 }
 function canCast(u,s){
  if(u.armorPenalty)return false;
  if(s.bonus){
   if(u.bonusUsed||u.bonusSpell)return false;
   if(u.actionSpell&&u.actionSpell!=='cantrip')return false;
  }else{
   if(u.actionUsed)return false;
   if(u.bonusSpell&&s.level>0)return false;
  }
  return !!castPayment(u,s);
 }
 function beginSpell(u,s,pay,t){
  spend(u,s,pay);
  if(s.concentration)endConcentration(u,u.concentration?'A new concentration spell replaces the previous one.':'');
  if(s.concentration)u.concentration={name:s.name,key:++effectKey};
  log(u.name+' casts '+s.name+(t?' at '+t.name:'')+'!',
   (pay.innate?'Innate spell, limited by its own uses.':pay.slot===0?'Cantrip: no spell slot used.':'Uses one level '+pay.slot+' spell slot.')+
   (s.bonus?' Bonus action.':' Action.')+(s.concentration?' Requires concentration.':''),u,t,'spell');
 }
 function castSpell(u,choice){
  const {s,pay,target:t}=choice,st=statsFor(u,s,pay);
  if(s.kind==='combo'){castCombo(u,choice);return;}
  beginSpell(u,s,pay,t);
  if(s.kind==='buff'){
   const n=s.id==='shield-of-faith'?1:3+(pay.slot-s.level);
   const list=(s.id==='bane'?enemies(u):friends(u).filter(alive)).filter(v=>dist(u,v)<=s.range)
    .sort((a,b)=>dist(u,a)-dist(u,b)).slice(0,n);
   for(const v of list){
    if(s.id==='bane'){
     if(!save(v,'cha',st.dc,u,{magic:true}))addEffect(u,v,'baned',{concentrating:true});
    }else addEffect(u,v,s.id==='bless'?'blessed':'shielded',{concentrating:true});
   }
   return;
  }
  if(s.kind==='attack'){
   const n=beams(u,s,pay.slot);
   let current=t;
   for(let i=0;i<n;i++){
    if(!current||current.hp<=0)current=enemies(u).filter(v=>inRange(u,v,s)).sort((a,b)=>dist(u,a)-dist(u,b))[0];
    if(!current)break;
    attackOutcome(u,current,{name:s.name,bonus:st.attack,damage:partsFor(u,s,pay),
      kind:s.attack==='melee'?'melee':'ranged',range:s.range,long:s.range},{spell:true,magical:true,id:s.id});
   }
   return;
  }
  let targets=areaFor(u,t,s);
  if(s.id==='sleep'){
   const r=roll((5+2*(pay.slot-1))+'d8',rng,record);
   let remaining=r.total;
   log(u.name+' rolls '+r.total+' for Sleep.',r.text+' Sleep affects targets from lowest HP to highest.',u,t,'spell');
   for(const v of targets.sort((a,b)=>a.hp-b.hp)){
    if(!eligible(u,v,s)||has(v,'unconscious'))continue;
    if(v.hp>remaining)break;
    remaining-=v.hp;
    addEffect(u,v,'unconscious',{saveKind:'none',turns:10});
   }
   return;
  }
  const parts=s.scales?partsFor(u,s,pay):[];
  // Area damage is rolled once and shared by all targets.
  const shared=parts.map(p=>roll(p.dice,rng,record));
  for(const v of targets){
   if(v.hp<=0||!eligible(u,v,s))continue;
   if(s.id==='power-word-stun'){
    addEffect(u,v,'stunned',{save:'con',dc:0,saveKind:'power',turns:10});continue;
   }
   if(s.id==='web'){
    // Web first checks when a creature starts its turn inside the web.
    const ok=save(v,'dex',st.dc,u,{magic:true});
    if(!ok)addEffect(u,v,'webbed',{save:'dex',dc:st.dc,saveKind:'none',concentrating:true,turns:10});
    continue;
   }
   let ok=false;
   if(s.save)ok=save(v,s.save,st.dc,u,{magic:true,condition:s.condition,
       dis:s.id==='sunburst'&&['undead','ooze'].includes(v.type),disReason:'undead or ooze'});
   if(parts.length&&(!ok||s.half))applyDamage(u,v,parts,{spell:true,magical:true,id:s.id,noKnockout:s.id==='harm'},ok&&s.half,false,shared);
   if(!ok&&v.hp>0){
    if(s.kind==='control')applyCondition(u,v,{...s,save:s.save,dc:st.dc,concentrating:s.concentration,laughter:s.id==='hideous-laughter',repeat:s.repeat});
    if(s.id==='vicious-mockery')addEffect(u,v,'mocked',{turns:2});
    if(s.id==='sunbeam')addEffect(u,v,'blinded',{saveKind:'none',concentrating:true,expiresStart:u.id});
    if(s.id==='sunburst')addEffect(u,v,'blinded',{save:'con',dc:st.dc,saveKind:'save',turns:10});
   }
  }
 }
 function healingAmount(u,s,slot){
  if(s.id==='heal')return String(70+10*(slot-6));
  if(s.id==='mass-heal')return '700';
  const m=s.dice.match(/(\d+)d(\d+)/);
  return (Number(m[1])+(slot-s.level))+'d'+m[2];
 }
 function tryHeal(u,bonus){
  if(!u.casting||incapacitated(u))return false;
  const needy=friends(u).filter(t=>(t.hp===0||t.hp<=t.maxHP*.35)&&!['undead','construct'].includes(t.type)&&!has(t,'chilled'));
  if(!needy.length)return false;
  let best=null;
  for(const id of u.casting.spells){
   const s=D.spells[id];if(!s||s.kind!=='heal'||s.bonus!==bonus||!canCast(u,s))continue;
   const pay=castPayment(u,s),st=statsFor(u,s,pay);
   for(const t of needy){
    const range=dist(u,t);
    // Allow movement toward a touch-healing target, using remaining movement.
    if(range>s.range+u.move)continue;
    const amount=avg(healingAmount(u,s,pay.slot))+(s.addMod?st.mod:0);
    let value=Math.min(amount,t.maxHP-t.hp)+(t.hp===0?8:0);
    if(s.targets>1){
     value=needy.filter(v=>dist(v,t)<= (s.id==='mass-cure-wounds'?30:60))
       .slice(0,s.targets).reduce((sum,v)=>sum+Math.min(amount,v.maxHP-v.hp)+(v.hp===0?8:0),0);
    }
    if(!best||value>best.value)best={s,pay,target:t,value};
   }
  }
  if(!best)return false;
  const {s,pay,target:t}=best;
  if(dist(u,t)>s.range)moveToward(u,t,s.range);
  if(dist(u,t)>s.range)return false;
  beginSpell(u,s,pay,t);
  const st=statsFor(u,s,pay);
  const list=s.targets===1?[t]:friends(u).filter(v=>v.hp<v.maxHP&&!['undead','construct'].includes(v.type)&&!has(v,'chilled')&&
    (s.id==='mass-cure-wounds'?dist(v,t)<=30:dist(u,v)<=60)).sort((a,b)=>a.hp/a.maxHP-b.hp/b.maxHP).slice(0,s.targets);
  if(s.id==='mass-heal'){
   let pool=700;
   for(const v of list){const n=Math.min(pool,v.maxHP-v.hp);pool-=n;heal(u,v,n,'', 'Mass Heal shares up to 700 HP.');v.effects=v.effects.filter(e=>e.name!=='blinded');}
  }else{
   const expr=joinDice(healingAmount(u,s,pay.slot),s.addMod?st.mod:0);
   for(const v of list){
    const r=roll(expr,rng,record);
    heal(u,v,Math.max(0,r.total),'',r.text);
    if(s.id==='heal')v.effects=v.effects.filter(e=>e.name!=='blinded');
   }
  }
  return true;
 }

 function expectedWeapon(u,a,t){
  let p=hitChance(a.bonus,acOf(t),critChance(u));
  let value=a.damage.reduce((s,d)=>s+avg(d.dice)*multiplier(t,d.type,{magical:a.magical}),0);
  if(u.raging&&a.kind==='melee'&&u.strengthMelee)value+=(u.level>=16?4:u.level>=9?3:2)*multiplier(t,a.damage[0]?.type||'bludgeoning');
  if(u.cls==='rogue'&&u.finesse)value+=Math.ceil(u.level/2)*3.5*.65;
  if(a.kind==='ranged'){
   if(u.side&&enemies(u).some(e=>!incapacitated(e)&&dist(u,e)<=5))p=p*p;
   if(dist(u,t)>a.range&&dist(u,t)<=a.long)p=p*p;
  }
  return Math.max(0,value)*p;
 }
 function initialPrepare(u){
  if(u.side!=='heroes')return;
  const melee=u.attacks.find(a=>a.kind==='melee');
  if(u.cls==='barbarian'){
   // The barbarian's primary attack ability is encoded by matching the attack bonus.
   u.strengthMelee=!!melee && melee.bonus === u.mods.str + (DattackProf(u,melee));
  }
 }
 function DattackProf(u,a){return u.weaponProfBonus||0;}

 function weaponPlan(u,t){
  if(!u.attacks.length)return null;
  const modes=[];
  const seen=new Set();
  function add(seq){
   const key=seq.map(a=>a.name+':'+a.kind).join('|');
   if(!key||seen.has(key))return;seen.add(key);
   modes.push(seq);
  }
  for(const a of u.attacks){
   const n=u.side==='heroes'?(u.attackCount||1):1;
   add(Array(n).fill(a));
  }
  for(const seq of u.multi||[]){
   const arr=[];
   for(const item of seq){
    const choices=u.attacks.filter(a=>a.name===item.name);
    if(!choices.length){
     const sp=u.special.find(a=>a.name===item.name);
     if(sp)arr.push({...sp,isSpecial:true});
     continue;
    }
    arr.push(choices.find(a=>a.kind===item.kind)||choices[0]);
   }
   if(arr.length)add(arr);
  }
  let best=null;
  for(const seq of modes){
   const attacks=seq.filter(a=>!a.isSpecial);
   if(!attacks.length)continue;
   // A sequence should be usable from one position. Melee sequences may need to approach to the shortest reach.
   const ranged=attacks.every(a=>a.kind==='ranged');
   let reach;
   if(ranged)reach=Math.min(...attacks.map(a=>a.range));
   else if(attacks.some(a=>a.kind==='ranged'))continue;
   else reach=Math.min(...attacks.map(a=>a.range));
   let required=Math.max(0,dist(u,t)-reach);
   let reachable=required<=u.move;
   let effective=attacks;
   if(!reachable&&ranged){
    const long=Math.min(...attacks.map(a=>a.long||a.range));
    required=Math.max(0,dist(u,t)-long);
    reachable=required<=u.move;
    reach=long;
   }
   if(!reachable){
    // Close enough to use at least the longest individual attack after moving.
    const longest=Math.max(...attacks.map(a=>a.range));
    if(dist(u,t)-longest<=u.move){reachable=true;reach=longest;}
   }
   const endDistance=Math.max(reach,dist(u,t)-u.move);
   const virtual={...t};
   // Evaluate range from the position the attacker would occupy.
   const oldX=u.x,oldY=u.y;
   let value=attacks.reduce((sum,a)=>sum+expectedWeapon(u,a,virtual),0);
   if(ranged&&dist(u,t)>reach&&reachable&&reach>Math.min(...attacks.map(a=>a.range))){
    // Long-range disadvantage is handled below by estimating the post-move distance.
   }
   if(reachable&&ranged){
    const normal=Math.min(...attacks.map(a=>a.range));
    if(dist(u,t)>normal){
     // Recompute only if the attacker would still be beyond normal range.
     value=attacks.reduce((sum,a)=>sum+expectedWeapon(u,{...a}, {...t}),0);
    }
   }
   if(endDistance<0)value=0;
   const plan={seq,reach,reachable,value,required};
   if(!best||(plan.reachable&&!best.reachable)||(plan.reachable===best.reachable&&plan.value>best.value))best=plan;
  }
  return best;
 }

 function monsterSpecial(u,s,t){
  const uuid=s.name;
  u.used[uuid]=(u.used[uuid]||0)+1;
  if(s.recharge)u.recharging[uuid]=true;
  log(u.name+' uses '+s.name+'!',s.recharge?'Recharges at the start of a later turn on a d6 roll of '+s.recharge+' or higher.':'',u,t,'spell');
  let targets;
  if(s.shape==='single')targets=[t];
  else if(s.shape==='radius')targets=units.filter(v=>alive(v)&&v!==u&&dist(u,v)<=s.range&&(!s.selective||v.side!==u.side));
  else targets=areaFor(u,t,{range:s.range,size:s.range,shape:s.shape,selective:s.selective});
  // Monsters may avoid striking their own allies; retain geometry and disclose this simplification.
  const shared=(s.damage||[]).map(p=>roll(p.dice,rng,record));
  for(const v of targets){
   const ok=save(v,s.save,s.dc,u,{condition:s.condition});
   if(s.damage&&s.damage.length&&(!ok||s.half))applyDamage(u,v,s.damage,{magical:false},ok&&s.half,false,shared);
   if(!ok&&s.condition&&v.hp>0)applyCondition(u,v,s);
  }
 }
 function specialAvailable(u,s){
  if(u.recharging[s.name])return false;
  if(s.uses&&(u.used[s.name]||0)>=s.uses)return false;
  return true;
 }
 function chooseSpecial(u,t){
  let best=null;
  for(const s of u.special||[]){
   if(!specialAvailable(u,s)||dist(u,t)>s.range)continue;
   if(!s.damage.length){
    if(u.used[s.name] && s.name==='Frightful Presence')continue;
    const affected=enemies(u).filter(v=>v.effects.some(e=>e.name===s.condition&&e.source===u.id));
    if(affected.length)continue;
   }
   const targets=s.shape==='single'?[t]:s.shape==='radius'?
     units.filter(v=>alive(v)&&v!==u&&dist(u,v)<=s.range&&(!s.selective||v.side!==u.side)):
     areaFor(u,t,{range:s.range,size:s.range,shape:s.shape,selective:s.selective});
   let score=0;
   for(const v of targets){
    const p=saveProbability(v,s.save,s.dc);
    let value=s.damage.reduce((sum,d)=>sum+avg(d.dice)*multiplier(v,d.type),0)*((1-p)+(s.half?p/2:0));
    if(s.condition&&!v.conditions.includes(s.condition))value+=3*(1-p);
    score+=v.side===u.side?-2.5*value:value;
   }
   if(!best||score>best.score)best={s,score};
  }
  return best;
 }

 function endTurn(u){
  for(const e of u.effects.slice()){
   if(!u.effects.includes(e))continue;
   e.turns--;
   let removed=false;
   if(u.hp>0&&e.saveKind==='save'&&e.save){
    if(save(u,e.save,e.dc,units[e.source],{important:false,magic:!!e.concentration}))removed=true;
   }else if(u.hp>0&&e.saveKind==='power'){
    // Power Word Stun repeats a Constitution save; the caster's spell DC is stored on the effect.
    const src=units[e.source],dc=src?.casting?.dc||10;
    if(save(u,'con',dc,src,{important:false,magic:true}))removed=true;
   }
   if(e.turns<=0)removed=true;
   if(removed){
    u.effects=u.effects.filter(x=>x!==e);
    if(e.name==='incapacitated'&&e.laughter)u.effects=u.effects.filter(x=>!(x.name==='prone'&&x.laughter&&x.source===e.source));
    if(e.name!=='hunter’s mark'&&e.concentration&&e.comboEnd&&units[e.source]?.concentration?.key===e.concentration&&!units.some(v=>v.effects.some(x=>x.concentration===e.concentration)))endConcentration(units[e.source],'');
    if(u.hp>0)log(u.name+' is no longer '+({mocked:'flustered',guided:'outlined by guiding light',chilled:'blocked from healing'}[e.name]||e.name)+'.','',u,u,'condition');
   }
  }
 }
 function startTurn(u){
  u.actionUsed=false;u.bonusUsed=false;u.bonusSpell=false;u.actionSpell=null;u.sneak=false;
  for(const name of Object.keys(u.recharging)){
   if(!u.recharging[name])continue;
   const s=u.special.find(x=>x.name===name),r=1+Math.floor(rng()*6);
   if(s&&r>=s.recharge){u.recharging[name]=false;log(u.name+' recharges '+name+'.','Rolled '+r+' on d6; needs '+s.recharge+'–6.',u,null,'info');}
  }
  for(const v of units)v.effects=v.effects.filter(e=>e.expiresStart!==u.id);
  if(u.hp<=0){
   if(u.side==='heroes'&&!u.dead&&!u.death.stable){
    const r=d20();
    if(r===20){
     heal(u,u,1,u.name+' rolls a natural 20 on a death save','Natural 20: regain 1 HP.');
     u.death={s:0,f:0,stable:false};
    }else{
     if(r===1)u.death.f+=2;else if(r>=10)u.death.s++;else u.death.f++;
     const ds=u.death;
     if(ds.s>=3)ds.stable=true;
     if(ds.f>=3)u.dead=true;
     log(u.name+' rolls '+r+' for a death save: '+(u.dead?'dies.':ds.stable?'is stable.':r>=10?'success.':'failure.'),'10 or higher succeeds. Successes: '+ds.s+'; failures: '+ds.f+'.',u,u,'save');
    }
   }
  }
  const heroic=u.effects.find(e=>e.name==='heroic');
  if(heroic&&u.hp>0)grantTemp(units[heroic.source],u,heroic.amount,'heroism:'+heroic.concentration,'Heroism: '+heroic.amount+' temporary HP.');
  u.move=incapacitated(u)?0:spellSpeedMod(u);
  const web=u.effects.find(e=>e.name==='webbed');
  if(web&&u.hp>0){
   u.effects=u.effects.filter(e=>e!==web);
   const src=units[web.source];
   if(!save(u,'dex',web.dc,src,{magic:true,condition:'restrained'}))
    addEffect(src,u,'restrained',{...web,name:'restrained',saveKind:'strength',concentrating:true});
   u.move=incapacitated(u)?0:spellSpeedMod(u);
  }
 }
 function takeTurn(u,extraAction=false){
  if(u.hp<=0||incapacitated(u)){
   if(u.hp>0)log(u.name+' cannot act because '+u.name+' is '+u.effects.filter(e=>['incapacitated','paralyzed','stunned','unconscious'].includes(e.name)).map(e=>e.name).join(' and ')+'.','',u,null,'condition');
   return;
  }
  if(has(u,'prone')){
   // Laughter prevents standing up.
   if(u.effects.some(e=>e.name==='prone'&&e.laughter))return;
   u.effects=u.effects.filter(e=>e.name!=='prone');
   u.move=Math.floor(u.move/2);
   log(u.name+' stands up, using half of its movement.','',u,null,'move');
  }
  const restrained=u.effects.find(e=>e.name==='restrained'&&e.saveKind==='strength');
  if(restrained&&u.attacks.length&&!u.attacks.some(a=>a.kind==='ranged')&&!enemies(u).some(t=>dist(u,t)<=10)){
   u.actionUsed=true;
   if(abilityCheck(u,'str',restrained.dc)){
    u.effects=u.effects.filter(e=>e!==restrained);
    log(u.name+' breaks free!','',u,null,'condition');
   }
   return;
  }
  let t=targetForMonsterOrHero(u);
  if(!t)return;

  if(u.cls==='fighter'&&u.secondWind&&u.hp<=u.maxHP*.35){
   u.secondWind=false;u.bonusUsed=true;
   const r=roll(joinDice('1d10',u.level),rng,record);
   heal(u,u,r.total,u.name+' uses Second Wind',r.text);
  }
  if(u.customHeal&&u.hp<=u.maxHP/2){
   u.customHeal=false;
   const r=roll('1d4',rng,record);u.actionUsed=true;
   heal(u,u,r.total,u.name+' eats a Seed snack',r.text);return;
  }
  if(u.casting){
   tryHeal(u,true);
   if(finishCheck())return;
   if(tryHeal(u,false))return;
  }
  if(u.cls==='barbarian'&&!u.raging&&u.rages>0&&u.strengthMelee&&!u.bonusUsed){
   u.rages--;u.raging=true;u.bonusUsed=true;
   log(u.name+' starts raging!','Rage adds '+(u.level>=16?4:u.level>=9?3:2)+' to Strength melee damage and gives resistance to bludgeoning, piercing, and slashing damage.',u,null,'condition');
  }

  // Monster targeting stays consistent with the selected nearest/weakest rule.
  let plan=weaponPlan(u,t);
  if(u.side==='heroes'&&u.attacks.length){
   // Prefer a reachable enemy when the nearest sleeping enemy was excluded.
   if(!plan||!plan.reachable){
    for(const other of enemies(u)){
     const p=weaponPlan(u,other);
     if(p&&p.reachable&&(!plan||!plan.reachable||p.value>plan.value)){t=other;plan=p;}
    }
   }
  }
  const weaponScore=plan&&plan.reachable?plan.value:0;

  if(u.casting){
   if(!u.bonusUsed&&u.concentration&&u.concentration.name===D.spells['hunters-mark']?.name&&u.concentration.readyRound<round&&
      !enemies(u).some(v=>v.effects.some(e=>e.name==='hunter’s mark'&&e.source===u.id))){
    const next=[t,...enemies(u).sort((a,b)=>dist(u,a)-dist(u,b))].find(v=>v&&v.hp>0&&dist(u,v)<=90);
    if(next){
     u.bonusUsed=true;
     log(u.name+' moves Hunter’s Mark to '+next.name+'.','Moving Hunter’s Mark to a new target uses a bonus action and no additional spell slot.',u,next,'spell');
     addEffect(u,next,'hunter’s mark',{concentrating:true,turns:100,comboEnd:true,explain:'Hunter’s Mark: '+u.name+' deals an extra 1d6 damage on a weapon hit.'});
    }
   }
   // Bonus-action Spiritual Weapon or Shield of Faith.
   if(!u.bonusUsed){
    if(u.spiritual&&u.spiritual.turns>0){
     const sw=u.spiritual;
     const target=enemies(u).filter(v=>dist(u,v)<=60).sort((a,b)=>dist(u,a)-dist(u,b))[0];
     if(target){
      u.bonusUsed=true;
      attackOutcome(u,target,{name:'Spiritual Weapon',bonus:sw.attack,damage:sw.damage,kind:'melee',range:60},{spell:true,magical:true,id:'spiritual-weapon'});
     }
    }else{
     for(const id of u.casting.spells){
      const s=D.spells[id];
      if(!s||!s.bonus||s.kind==='heal'||!canCast(u,s))continue;
      if(id==='spiritual-weapon'){
       const target=enemies(u).filter(v=>dist(u,v)<=s.range).sort((a,b)=>dist(u,a)-dist(u,b))[0];
       if(target){
        const pay=castPayment(u,s),st=statsFor(u,s,pay);
        beginSpell(u,s,pay,target);
        u.spiritual={damage:partsFor(u,s,pay),attack:st.attack,turns:10};
        attackOutcome(u,target,{name:s.name,bonus:st.attack,damage:partsFor(u,s,pay),kind:'melee',range:s.range},{spell:true,magical:true,id:id});
       }
      }else{
       const choice=evaluateSpell(u,s,t);
       if(choice)castSpell(u,choice);
      }
      if(u.bonusUsed)break;
     }
    }
   }
   let best=null;
   for(const id of u.casting.spells){
    const s=D.spells[id];
    if(!s||s.bonus||s.kind==='heal'||!canCast(u,s))continue;
    let choice=evaluateSpell(u,s,t);
    if(choice&&(!best||choice.score>best.score))best=choice;
   }
   if(best&&best.score>0){
    const dedicated=u.side==='monsters'||['bard','cleric','druid','sorcerer','warlock','wizard'].includes(u.cls);
    if(best.score>weaponScore*(dedicated?.8:1)){
     castSpell(u,best);return;
    }
   }
  }

  if(u.concentration&&u.concentration.name==='Hunter’s Mark'){
   const marked=enemies(u).find(v=>v.effects.some(e=>e.name==='hunter’s mark'&&e.source===u.id)&&!has(v,'unconscious'));
   if(marked){const mp=weaponPlan(u,marked);if(mp&&mp.reachable)t=marked;}
  }
  t=t&&t.hp>0?t:targetForMonsterOrHero(u);
  if(!t)return;
  if(u.side==='monsters'){
   const sp=chooseSpecial(u,t);
   if(sp&&sp.score>0){
    const noDamage=!sp.s.damage.length;
    if((!noDamage&&sp.score>weaponScore)||(noDamage&&round===1&&!u.used[sp.s.name])){
     // Frightful Presence embedded in multiattack happens together with attacks.
     const embedded=(u.multi||[]).some(seq=>seq.some(x=>x.name===sp.s.name));
     if(!embedded||!plan||!plan.reachable){monsterSpecial(u,sp.s,t);return;}
    }
   }
  }
  if(u.breath&&!u.actionUsed){
   const range=15;
   const targets=areaFor(u,t,{shape:'cone',size:range,range:0});
   const level=u.level,dice=(level>=16?5:level>=11?4:level>=6?3:2)+'d6';
   const foes=targets.filter(v=>v.side!==u.side),allies=targets.filter(v=>v.side===u.side);
   if(foes.length>=2&&!allies.length&&dist(u,t)<=range){
    u.breath=false;
    const dc=8+u.mods.con+u.prof;
    log(u.name+' breathes fire!', 'Dragonborn breath: '+dice+' fire damage; DC '+dc+' Dexterity save.',u,t,'spell');
    const shared=[roll(dice,rng,record)];
    for(const v of foes){const ok=save(v,'dex',dc,u,{});applyDamage(u,v,[{dice,type:'fire'}],{magical:false},ok,false,shared);}
    // Dragonborn breath is an action that... The 2014 breath replaces one attack? 
    // In the original 2014 rules, breath weapon uses an action; later Tasha option replaces an attack.
    return;
   }
  }

  plan=weaponPlan(u,t);
  if(!plan){
   // Move toward an available spell target if possible, or wait if unable to attack.
   if(u.casting){
    const spells=u.casting.spells.map(id=>D.spells[id]).filter(s=>s&&s.kind!=='heal'&&s.kind!=='buff'&&canCast(u,s));
    if(spells.length&&u.move>0){
     const s=spells.sort((a,b)=>(b.range||b.size)-(a.range||a.size))[0];
     const range=s.shape==='cone'||s.shape==='cube'||s.shape==='line'?s.size:s.range;
     moveToward(u,t,range);
     let best=null;
     for(const sp of spells){const ch=evaluateSpell(u,sp,t);if(ch&&(!best||ch.score>best.score))best=ch;}
     if(best&&best.score>0){castSpell(u,best);return;}
    }
   }
   if(u.move>0&&dist(u,t)>5)moveToward(u,t,5);
   log(u.name+' has no usable attack and waits.','',u,null,'info');return;
  }
  if(!plan.reachable){
   // Casters that are barely out of range move to cast; martials approach their target.
   moveToward(u,t,plan.reach);
   if(u.casting){
    let best=null;
    for(const id of u.casting.spells){
     const s=D.spells[id];if(!s||s.bonus||s.kind==='heal'||!canCast(u,s))continue;
     const ch=evaluateSpell(u,s,t);if(ch&&(!best||ch.score>best.score))best=ch;
    }
    if(best&&best.score>weaponScore){castSpell(u,best);return;}
   }
   plan=weaponPlan(u,t);
   if(!plan.reachable){
    // Dash if still too far away.
    const extra=spellSpeedMod(u);
    u.move=extra;
    if(extra>0){
     log(u.name+' takes the Dash action to move farther.','',u,t,'move');
     moveToward(u,t,plan.reach);
    }
    return;
   }
  }
  moveToward(u,t,plan.reach);
  u.actionUsed=true;
  for(const a of plan.seq){
   if(!t||t.hp<=0||has(t,'unconscious')){
    // Do not redirect a monster to a different target mid-sequence unless needed.
    const next=targetForMonsterOrHero(u);
    if(!next)break;
    t=next;
   }
   if(a.isSpecial){
    if(specialAvailable(u,a))monsterSpecial(u,a,t);
    continue;
   }
   const max=a.kind==='ranged'?(a.long||a.range):a.range;
   if(dist(u,t)>max&&u.move>0)moveToward(u,t,a.range);
   if(dist(u,t)>max)continue;
   attackOutcome(u,t,a,{weapon:true,magical:!!a.magical});
   if(finishCheck())break;
  }
  if(!finishCheck()&&u.monk&&!u.bonusUsed&&plan.seq.some(a=>a.kind==='melee')){
   const next=enemies(u).filter(v=>dist(u,v)<=5).sort((a,b)=>dist(u,a)-dist(u,b))[0];
   if(next){
    u.bonusUsed=true;
    const md=u.level>=17?'1d10':u.level>=11?'1d8':u.level>=5?'1d6':'1d4';
    const ability=u.mods.dex>u.mods.str?'dex':'str';
    attackOutcome(u,next,{name:'Martial arts strike',bonus:u.mods[ability]+u.prof,
      damage:[{dice:joinDice(md,u.mods[ability]),type:'bludgeoning'}],kind:'melee',range:5},{weapon:true});
   }
  }
 }

 for(const u of units){
  if(u.side==='heroes'){
   initialPrepare(u);
   if(u.cls==='barbarian'){
    // Derive whether the equipped melee weapon uses Strength from the stored character data.
    const info=options.weaponInfo&&options.weaponInfo[u.id];
    if(info)u.strengthMelee=info;
   }
  }
 }
 const initiative=[];
 for(const u of units){
  const r=d20(),bonus=u.side==='monsters'&&u.source!=='custom'?u.mods.dex:u.source==='custom'?u.saves.dex:u.mods.dex;
  u.initiative=r+bonus;
  initiative.push({u,r,bonus,tie:bonus+(rng()/2)});
 }
 initiative.sort((a,b)=>b.u.initiative-a.u.initiative||b.tie-a.tie);
 log('Everyone rolls initiative!','d20 + Dexterity modifier. Highest total goes first.',null,null,'initiative');
 for(const x of initiative)log(x.u.name+' rolls '+x.r+' '+sign(x.bonus)+' = '+x.u.initiative+' for initiative.',
   'Initiative: '+x.r+' '+sign(x.bonus)+' = '+x.u.initiative+'. Ties go to the higher Dexterity modifier; any remaining ties are random.',x.u,null,'initiative');

 const maxRounds=options.maxRounds||30;
 for(round=1;round<=maxRounds&&!result;round++){
  if(record)log('Round '+round+' begins.','',null,null,'round');
  for(const entry of initiative){
   const u=entry.u;
   if(u.dead)continue;
   startTurn(u);
   if(finishCheck())break;
   if(u.hp>0)takeTurn(u);
   if(u.spiritual)u.spiritual.turns--;
   if(u.hp>0)endTurn(u);
   if(finishCheck())break;
  }
 }
 if(!result){
  round=maxRounds;result='draw';
  log('The practice battle ends after '+maxRounds+' rounds. It is a draw.','',null,null,'end');
 }else{
  round=Math.min(round,maxRounds);
  log(result==='heroes'?'The heroes win! ✨':'The monsters win this practice battle.','',null,null,'end');
 }
 return {result,rounds:round,events,units:units.map(u=>({id:u.id,name:u.name,side:u.side,hp:u.hp,maxHP:u.maxHP,
   dealt:u.dealt,taken:u.taken,healed:u.healed,drops:u.drops})),initiative:initiative.map(x=>x.u.id)};
 }
 const conditionText={
 prone:'Prone: attacks from within 5 feet have advantage; attacks from farther away have disadvantage. Standing up costs half the creature’s movement.',
 paralyzed:'Paralyzed: cannot move or act, automatically fails Strength and Dexterity saves. Hits from within 5 feet are critical hits.',
 restrained:'Restrained: speed is 0, its attacks and Dexterity saves have disadvantage, and attacks against it have advantage.',
 poisoned:'Poisoned: attack rolls and ability checks have disadvantage.',
 frightened:'Frightened: attacks have disadvantage while the source of fear is in sight.',
 blinded:'Blinded: its attacks have disadvantage, and attacks against it have advantage.',
 stunned:'Stunned: cannot move or act, automatically fails Strength and Dexterity saves.',
 unconscious:'Unconscious: cannot act, automatically fails Strength and Dexterity saves. Hits from within 5 feet are critical hits.',
 incapacitated:'Incapacitated: cannot take actions or reactions.',
 slowed:'Speed is reduced by 10 feet.',
 blessed:'Bless: add 1d4 to attack rolls and saving throws.',
 baned:'Bane: subtract 1d4 from attack rolls and saving throws.',
 shielded:'Shield of Faith: +2 AC.',
 webbed:'Web: makes a Dexterity saving throw at the start of its next turn.',
 mocked:'Disadvantage on the next attack roll.',
 aided:'Aid: increased current and maximum HP.'
 };

 function addSpellMetadata(D,list){
  return list;
 }
 function prepareHero(D,list,h){
  const u=character(D,list,h),c=D.classes[h.cls];
  const w=D.weapons[h.weapon]||D.weapons['unarmed-strike'];
  let ability=w.ranged?'dex':'str';
  const monkMode=h.cls==='monk'&&h.armor==='none'&&!h.shield;
  if(w.props.includes('finesse')||(monkMode&&(w.props.includes('monk')||h.weapon==='unarmed-strike')))
   ability=u.mods.dex>u.mods.str?'dex':'str';
  u.strengthMelee=ability==='str';
  u.borrowed=(h.spells||[]).filter(id=>{
   const s=findSpell(list,id);return s&&h.species==='high-elf'&&s.level===0&&!s.classes.includes(c.name);
  });
  if(u.casting&&h.species==='high-elf'){
   // If a different class also has the chosen wizard cantrip, keep its normal class ability.
  }
  return u;
 }
 function makeHero(D,list,h){
  const u=prepareHero(D,list,h);
  // Apply barbarian Strength calculation directly.
  if(u.cls==='barbarian')u.weaponProfBonus=(u.attackBonus-u.mods.str);
  return u;
 }
 function run(D,heroes,monsters,options={}){
  const hs=heroes.map(h=>clone(h));
  return battle(D,hs,monsters,{...options,weaponInfo:hs.map(h=>!!h.strengthMelee)});
 }
 function averageArray(values){return values.length?values.reduce((a,b)=>a+b,0)/values.length:0;}
 function summarize(results,heroes,monsters){
  const n=results.length;
  const drops=heroes.map((h,i)=>({name:h.name,side:'heroes',count:results.reduce((s,r)=>s+r.units[i].drops,0),
    battles:results.filter(r=>r.units[i].drops>0).length}));
  const monsterDrops=monsters.map((m,i)=>({name:m.name,side:'monsters',count:results.reduce((s,r)=>s+r.units[heroes.length+i].drops,0),
    battles:results.filter(r=>r.units[heroes.length+i].drops>0).length}));
  return {n,wins:results.filter(r=>r.result==='heroes').length/n,losses:results.filter(r=>r.result==='monsters').length/n,
   draws:results.filter(r=>r.result==='draw').length/n,rounds:averageArray(results.map(r=>r.rounds)),
   dealt:averageArray(results.map(r=>r.units.filter(u=>u.side==='heroes').reduce((s,u)=>s+u.dealt,0))),
   taken:averageArray(results.map(r=>r.units.filter(u=>u.side==='heroes').reduce((s,u)=>s+u.taken,0))),
   healing:averageArray(results.map(r=>r.units.filter(u=>u.side==='heroes').reduce((s,u)=>s+u.healed,0))),
   drops,monsterDrops};
 }

 function estimateDamage(D,u,targetAC=13,saveBonus=1){
  const dummy={id:-1,name:'Target',side:'monsters',type:'humanoid',ac:targetAC,hp:1000,maxHP:1000,x:0,y:0,
   saves:Object.fromEntries(AB.map(k=>[k,saveBonus])),resist:[],immune:[],vulnerable:[],conditions:[],abilities:{int:10}};
  let weapon=0;
  for(const a of u.attacks){
   let base=0;
   for(const p of a.damage)base+=avg(p.dice);
   const p=hitChance(a.bonus,targetAC,critChance(u));
   const pc= (21-critChance(u))/20;
   const dieAvg=a.damage.reduce((s,d)=>{
    const ts=terms(d.dice)||[];return s+ts.reduce((q,x)=>q+(x.d?x.k*x.n*(x.d+1)/2:0),0);
   },0);
   let v=p*Math.max(0,base)+pc*dieAvg;
   if(u.cls==='rogue'&&u.finesse){
    // Sneak Attack is listed separately below to count it only once.
   }
   v*=u.attackCount||1;
   if(u.cls==='rogue'&&u.finesse)v+=p*(Math.ceil(u.level/2)*3.5);
   if(u.cls==='barbarian'&&u.strengthMelee&&a.kind==='melee')v+=p*(u.attackCount||1)*(u.level>=16?4:u.level>=9?3:2);
   if(u.monk&&a.kind==='melee'){
    const md=u.level>=17?'1d10':u.level>=11?'1d8':u.level>=5?'1d6':'1d4';
    const m=Math.max(u.mods.str,u.mods.dex);
    v+=hitChance(m+u.prof,targetAC)*(avg(md)+m);
   }
   weapon=Math.max(weapon,v);
  }
  let best={name:u.weapon+' ('+(u.attackCount||1)+' attack'+((u.attackCount||1)>1?'s':'')+')',value:weapon};
  const rows=[best];
  if(u.casting)for(const id of u.casting.spells){
   const s=D.spells[id];if(!s||!['attack','save','auto'].includes(s.kind))continue;
   const pay=availableSlot(D,u,s);if(!pay)continue;
   const st=castStats(D,u,s);
   // Use the highest available slot for the opening estimate.
   let chosen=pay;
   if(s.level>0&&!pay.innate)chosen={slot:maxSlot(u.casting.slots)};
   const parts=(s.scales[String(s.level===0?u.level:chosen.slot)]||[]).map(p=>({...p,dice:p.dice.replace(/\+MOD$/,joinDice('',st.mod))}));
   let value=parts.reduce((sum,p)=>sum+avg(p.dice),0);
   if(s.kind==='attack'){
    const p=hitChance(st.attack,targetAC);
    const dice=parts.reduce((sum,part)=>sum+(terms(part.dice)||[]).reduce((q,x)=>q+(x.d?x.k*x.n*(x.d+1)/2:0),0),0);
    value=p*value+.05*dice;
   }else if(s.kind==='save'){
    const p=Math.max(0,Math.min(20,21-(st.dc-dummy.saves[s.save])))/20;value*=1-p+(s.half?p/2:0);
   }
   value*=beams(u,s,chosen.slot);
   rows.push({name:s.name+(chosen.slot?' (level '+chosen.slot+')':''),value});
  }
  best=rows.reduce((a,b)=>b.value>a.value?b:a,rows[0]);
  return {value:best.value,rows:rows.sort((a,b)=>b.value-a.value),best:best.name};
 }
 return {AB,FULL,PRIORITY,COST,clamp,clone,mod,sign,plus,seeded,terms,avg,joinDice,doubleDice,roll,pointCost,arrayFor,
 defaults,findSpell,spellAllowed,slotsFor,maxSlot,character:makeHero,monster,custom,CR,xpForCR,difficulty,
 run,summarize,estimateDamage};
});
