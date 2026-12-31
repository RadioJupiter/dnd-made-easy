const assert=require('assert');
const {start}=require('./browser');

function browserRoll(prefix,o){
 const den=prefix==='den';
 const $=id=>document.getElementById(id);
 const change=(id,v)=>{const e=$(id);e.value=String(v);e.dispatchEvent(new Event('input',{bubbles:true}));};
 document.querySelector('#'+prefix+'-purpose [data-purpose="'+o.purpose+'"]').click();
 const special=o.mode&&o.mode!=='normal';
 const count=special?1:o.rolls.length;
 const queue=o.rolls.slice();
 const old=window.DiceDenArt.rollDie;
 const oldOwn=Object.prototype.hasOwnProperty.call(window.crypto,'getRandomValues');
 const oldCrypto=window.crypto.getRandomValues;
 try{
  if(den){
   window.DiceDenArt.rollDie=()=>queue.shift();
   document.querySelector('[data-sides="'+o.sides+'"]').click();
   change('den-count',count);
   change('den-mod',o.mod||0);
   document.querySelector('[data-mode="'+(o.mode||'normal')+'"]').click();
   $('den-roll').click();
  }else{
   window.crypto.getRandomValues=a=>{a[0]=queue.shift()-1;return a;};
   const f=$('dice-form');
   f.querySelector('input[name="sides"][value="'+o.sides+'"]').checked=true;
   $('count').value=count;
   $('modifier').value=o.mod||0;
   f.dispatchEvent(new Event('change'));
   $('mode').value=o.mode||'normal';
   f.requestSubmit();
  }
 }finally{
  window.DiceDenArt.rollDie=old;
  if(oldOwn)window.crypto.getRandomValues=oldCrypto;else delete window.crypto.getRandomValues;
 }
 const c=$(prefix+'-meaning');
 if(!c||c.hidden||!c.querySelector('svg'))throw Error('Missing meaning card');
 return c.textContent;
}

(async()=>{
 const b=await start();
 try{
  const base=process.argv[2]||'';
  for(const page of ['dice-den.html','dice.html']){
   const prefix=page==='dice-den.html'?'den':'dice-page';
   await b.viewport(390,1100);
   await b.go(base+page);
   await b.ev('localStorage.removeItem("dnd-made-easy-dice-purpose")');
   await b.go(base+page);
   await b.wait('!!document.getElementById("'+prefix+'-meaning")');
   assert.equal(await b.ev('document.getElementById("'+prefix+'-meaning").hidden'),true);
   assert.equal(await b.ev('document.querySelectorAll("#'+prefix+'-purpose [data-purpose]").length'),6);
   assert.equal(await b.ev('document.querySelector("#'+prefix+'-purpose [aria-pressed=true]").dataset.purpose'),'explore');
   const roll=async(purpose,sides,rolls,mod=0,mode='normal')=>{
    const text=await b.ev('('+browserRoll.toString()+')('+JSON.stringify(prefix)+','+JSON.stringify({purpose,sides,rolls,mod,mode})+')');
    assert(!/undefined|NaN|null/.test(text),text);
    return text;
   };
   const has=(text,...parts)=>{for(const p of parts)assert(text.includes(p),page+': Missing '+p+' in: '+text);};

   has(await roll('explore',20,[17]),'Your 17 meets or beats Very Easy 5 through Medium 15.','Hard 20','20%','goblin (AC 15)');
   has(await roll('explore',20,[3]),"doesn't reach any standard DC",'90%');
   has(await roll('explore',20,[20],10),'every standard DC','5%');
   const attack=await roll('attack',20,[17],2);
   has(attack,'Goblin (AC 15)','Knight in plate (AC 18)','Plate armor + shield (AC 20)','Your modifier added 2','20%');
   const chips=await b.ev('[...document.querySelectorAll("#'+prefix+'-meaning .meaning-chips li")].map(e=>e.className+":"+e.textContent)');
   assert(chips.some(c=>c.startsWith('yes:')&&c.includes('Knight in plate')),chips.join('|'));
   assert(chips.some(c=>c.startsWith('no:')&&c.includes('Plate armor + shield')),chips.join('|'));
   has(await roll('attack',20,[20],-3),'Critical hit','twice as many damage dice');
   has(await roll('attack',20,[1],10),'Automatic miss');
   has(await roll('attack',20,[1],10),'100%');
   has(await roll('check',20,[20],-2),'ability or skill check succeeds',"isn't an automatic success",'5%');
   has(await roll('save',20,[16]),'likely resist','mage','25%');
   has(await roll('save',20,[1]),"wouldn't resist","isn't an automatic failure",'100%');
   has(await roll('initiative',20,[19]),'go early','10%');
   has(await roll('initiative',20,[3]),'go late');
   has(await roll('damage',6,[3,2],3),'8 is below average','averages 10','from 5 to 15','8 damage would knock out a goblin','7 HP','dice add up to 5','Your modifier added 3');
   has(await roll('damage',6,[1]),'below average','averages 3.5');
   has(await roll('explore',6,[4]),'around average');
   has(await roll('damage',6,[2,3],-10),'took away 10','Damage can');
   for(const s of [4,6,8,10,12,100])has(await roll('explore',s,[1]),'average','anywhere from');
   has(await roll('check',20,[4,17],3,'advantage'),'Advantage rolled two d20s','kept the higher one: 17 instead of 4','36%','Your modifier added 3');
   has(await roll('attack',20,[4,17],0,'disadvantage'),'Disadvantage rolled two d20s','kept the lower one: 4 instead of 17','72.25%');
   has(await roll('explore',20,[5,6,7,8,9,10,11,12,13,14]),'Chance to roll 95 or higher');
   has(await roll('attack',6,[2]),'normally uses one d20','below average');

   await roll('save',20,[16],1);
   await b.go(base+page);
   await b.wait('!!document.getElementById("'+prefix+'-purpose")');
   assert.equal(await b.ev('localStorage.getItem("dnd-made-easy-dice-purpose")'),'save');
   assert.equal(await b.ev('document.querySelector("#'+prefix+'-purpose [aria-pressed=true]").dataset.purpose'),'save');
   const other=page==='dice-den.html'?'dice.html':'dice-den.html';
   const otherPrefix=prefix==='den'?'dice-page':'den';
   await b.go(base+other);
   await b.wait('!!document.getElementById("'+otherPrefix+'-purpose")');
   assert.equal(await b.ev('document.querySelector("#'+otherPrefix+'-purpose [aria-pressed=true]").dataset.purpose'),'save');

   for(const width of [320,390]){
    await b.viewport(width,1100);
    await b.go(base+page);
    await b.wait('!!document.getElementById("'+prefix+'-meaning")');
    for(const purpose of ['explore','attack','check','save','damage','initiative']){
     await roll(purpose,20,[17],-2);
     const overflow=await b.ev('document.documentElement.scrollWidth-document.documentElement.clientWidth');
     assert(overflow<=1,page+' overflow '+overflow+' at '+width+' for '+purpose);
    }
    await roll('attack',20,[17],1);
    await b.ev('document.getElementById("'+prefix+'-meaning").scrollIntoView({block:"start"})');
    await b.sleep(350);
    await b.shot('/tmp/meaning-'+prefix+'-'+width+'.png');
   }
  }
  await b.viewport(1280,1000);
  await b.go(base+'dice-den.html');
  await b.ev('('+browserRoll.toString()+')("den",'+JSON.stringify({purpose:'explore',sides:20,rolls:[17],mod:0})+')');
  await b.ev('document.getElementById("den-meaning").scrollIntoView({block:"center"})');
  await b.sleep(350);
  await b.shot('/tmp/meaning-desktop.png');
  assert.deepEqual(b.errors,[]);
  console.log('Dice meaning checks passed on both pages, including 320 and 390 px.');
 }finally{await b.close();}
})().catch(e=>{console.error(e);process.exit(1)});
