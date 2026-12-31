
const assert=require('assert');
const {start}=require('./browser');
(async()=>{
 const b=await start();
 try{
  const base=process.argv[2]||'';
  await b.viewport(1280,1000);
  await b.go(base+'practice-arena.html');
  await b.wait("!document.getElementById('arena').hidden");
  await b.ev("localStorage.removeItem('dnd-made-easy-arena')");
  await b.go(base+'practice-arena.html');
  await b.wait("!document.getElementById('arena').hidden");
  const click=id=>b.ev("document.getElementById("+JSON.stringify(id)+").click()");
  const set=(id,value,event='change')=>b.ev("(()=>{const e=document.getElementById("+JSON.stringify(id)+");if(!e)throw Error('Missing '+ "+JSON.stringify(id)+");e.value="+JSON.stringify(String(value))+";e.dispatchEvent(new Event("+JSON.stringify(event)+",{bubbles:true}));})()");
  const text=id=>b.ev("document.getElementById("+JSON.stringify(id)+").textContent");

  assert.equal(await b.ev("document.querySelectorAll('.party-chip').length"),3);
  await click('a-add-hero');await click('a-add-hero');await click('a-add-hero');
  assert.equal(await b.ev("document.querySelectorAll('.party-chip').length"),6);
  assert(await b.ev("document.getElementById('a-add-hero').disabled"));
  await click('a-remove-hero');await click('a-remove-hero');await click('a-remove-hero');
  await b.ev("document.querySelector('[data-hero=\"0\"]').click()");
  await set('h-level',5);await set('h-cls','fighter');
  await set('h-weapon','greataxe');
  assert((await text('a-stats')).includes('2d6')===false);
  assert((await text('a-stats')).includes('1d12'));
  await set('h-method','pointbuy');
  await set('h-ab-str',14);
  assert((await text('a-builder')).includes('Points used:'));
  await set('h-method','standard');
  await set('h-ab-str',8);
  assert.equal(await b.ev("document.getElementById('h-ab-str').value"),'8');
  await click('h-recommend');

  await b.ev("document.querySelector('[data-hero=\"2\"]').click()");
  await set('h-level',5);
  await set('h-spell-add','fireball');await click('h-add-spell');
  assert((await text('a-builder')).includes('Fireball'));

  await click('tab-encounter');
  await set('a-monster-search','owlbear','input');
  assert.equal(await b.ev("document.getElementById('a-monster-select').value"),'owlbear');
  await click('a-add-monster');
  assert((await text('a-encounter')).includes('Owlbear'));
  await b.ev("localStorage.setItem('dnd-made-easy-monster-card',JSON.stringify({fields:{name:'Test Puff',hp:'12',ac:'14',speed:'30 ft',attack:'+4',damage:'1d6 + 2 fire, range 30 ft',tricks:'Seed snack'},drawing:''}))");
  await click('a-import-custom');
  await click('a-add-custom');
  assert((await text('a-encounter')).includes('Test Puff'));
  await click('a-sample-custom');await click('a-add-custom');
  assert((await text('a-encounter')).includes('Olli Puffcap'));
  await b.ev("(()=>{const buttons=[...document.querySelectorAll('[data-remove-monster]')];buttons[3].click();})()");
  console.log('Encounter:',await b.ev("document.querySelector('.difficulty').textContent"));

  await click('a-start');
  await click('a-next');
  assert(await b.ev("document.querySelectorAll('.fighter').length===8"));
  await b.shot('/tmp/dnd-index/arena-battle-desktop.png');
  await click('a-finish');
  assert(await b.ev("document.getElementById('a-next').disabled"));
  console.log('Battle:',await text('a-current-text'));

  await click('tab-simulate');await click('a-simulate');
  await b.wait("document.querySelector('#a-sim-result .sim-grid')!==null",30000);
  console.log('Simulation:',await b.ev("[...document.querySelectorAll('#a-sim-result .sim-metric')].map(e=>e.textContent).join(' | ')"));

  await click('tab-compare');
  for(const kind of ['weapon','ability','armor','level','shield','spell']){
    await set('w-hero',2);await set('w-kind',kind);
    if(kind==='spell'&&await b.ev("!document.getElementById('w-value').value"))continue;
    await click('w-run');
    await b.wait("document.querySelector('#w-result .compare-table')!==null",30000);
  }
  await b.shot('/tmp/dnd-index/arena-compare-desktop.png');
  await b.ev("document.getElementById('w-apply').click()");

  await click('tab-checks');
  await set('c-roll','save:dex');await set('c-mode','advantage');await click('c-go');
  assert((await text('c-result')).includes('with advantage'));

  for(const width of [320,390,1280]){
   await b.viewport(width,width<600?844:1000);
   for(const tab of ['heroes','encounter','battle','simulate','compare','checks']){
    await click('tab-'+tab);
    await b.ev("document.querySelectorAll('#arena details').forEach(d=>d.open=true)");
    const size=await b.ev("[document.documentElement.scrollWidth,innerWidth]");
    assert(size[0]<=size[1],'Arena '+tab+' overflows at '+width+': '+size);
   }
   if(width===390){
    await click('tab-battle');
    await b.ev("document.getElementById('a-stage').scrollIntoView()");
    await b.shot('/tmp/dnd-index/arena-battle-mobile.png');
    await click('tab-heroes');await b.ev("window.scrollTo(0,0)");
    await b.shot('/tmp/dnd-index/arena-heroes-mobile.png');
   }
  }
  await b.go(base+'practice-arena.html');
  await b.wait("!document.getElementById('arena').hidden");
  assert((await text('a-party')).includes('Miso'));
  assert.deepEqual(b.errors,[]);
  console.log('Arena checks passed: building, party limits, monsters, custom cards, battle, simulation, comparisons, checks, saving, and responsive layout.');
 }finally{await b.close();}
})().catch(e=>{console.error(e);process.exitCode=1;});
