const assert=require('assert'),path=require('path');
const {start}=require('./browser');
const ROOT=path.resolve(__dirname,'..');
(async()=>{
 const b=await start();
 try{
 const base=process.argv[2]||'';
 const set=async(id,value,event='change')=>{
   await b.ev("(()=>{const e=document.getElementById("+JSON.stringify(id)+");e.value="+JSON.stringify(value)+";e.dispatchEvent(new Event("+JSON.stringify(event)+",{bubbles:true}));})()");
   await b.sleep(200);
 };
 const reset=async()=>{await b.ev("document.getElementById('index-controls').reset()");await b.sleep(150);};
 const names=()=>b.ev("[...document.querySelectorAll('.index-card h2')].map(e=>e.textContent)");
 const found=()=>b.ev("parseInt(document.getElementById('index-count').textContent,10)");
 await b.viewport(390,844);
 await b.go(base+'spell-index.html');
 await b.wait("document.querySelectorAll('.index-card').length===18");
 assert.equal(await found(),319);
 await b.send('Emulation.setDeviceMetricsOverride',{width:390,height:844,deviceScaleFactor:1,mobile:true});
 await b.shot('/tmp/dnd-index/spells-mobile.png');
 await set('index-search','Fireball','input');
 assert.equal((await names())[0],'Fireball');
 await reset();
 const checks=[
  ['level','3'],['school','Evocation'],['class','Wizard'],['timing','Reaction'],
  ['concentration','yes'],['ritual','yes']
 ];
 for(const [k,v] of checks){
   await reset();await set('filter-'+k,v);
   const n=await found();assert(n>0&&n<319,k+' filter failed');
   console.log('Spell filter',k,v,n);
 }
 await reset();
 await set('filter-level','1');await set('filter-class','Wizard');await set('filter-ritual','yes');
 await set('index-search','Find Familiar','input');
 assert.equal((await names())[0],'Find Familiar');
 await b.ev("document.querySelector('.index-detail').open=true");
 await b.wait("document.querySelector('.index-detail').dataset.loaded==='yes'");
 assert((await b.ev("document.querySelector('.detail-body').textContent")).includes('familiar'));
 await set('index-search','zzzzzzzz','input');
 assert.equal(await found(),0);
 assert.equal(await b.ev("document.getElementById('index-empty').hidden"),false);
 await reset();
 await b.ev("document.getElementById('index-more').click()");
 assert.equal((await names()).length,36);

 await b.go(base+'monster-index.html');
 await b.wait("document.body.dataset.page==='monster-index' && document.querySelectorAll('.index-card').length===18");
 assert.equal(await found(),334);
 for(const [k,v] of [['cr','1/4'],['type','dragon'],['size','Tiny'],['environment','Caves']]){
   await reset();await set('filter-'+k,v);
   const n=await found();assert(n>0&&n<334,k+' filter failed');
   console.log('Monster filter',k,v,n);
 }
 await reset();await set('filter-type','humanoid');await set('index-search','Goblin','input');
 assert.equal((await names())[0],'Goblin');
 await b.ev("document.querySelector('.index-detail').open=true");
 await b.wait("document.querySelector('.index-detail').dataset.loaded==='yes'");
 assert((await b.ev("document.querySelector('.detail-body').textContent")).includes('Nimble Escape'));
 await b.ev("document.querySelector('.index-card').scrollIntoView()");
 await b.shot('/tmp/dnd-index/monsters-mobile.png');

 for(const page of ['spell-index.html','monster-index.html']){
   await b.go(base+page);
   await b.wait("document.body.dataset.page==="+JSON.stringify(page.replace('.html',''))+" && document.querySelectorAll('.index-card').length>0");
   await b.ev("(async()=>{while(!document.getElementById('index-more').hidden)document.getElementById('index-more').click();document.querySelectorAll('.index-detail').forEach(d=>d.open=true);await loadSRD(document.getElementById('reference-index').dataset.kind+'-detail');})()");
   await b.wait("[...document.querySelectorAll('.index-detail')].every(d=>d.dataset.loaded==='yes')");
   for(const width of [320,390,1280]){
     await b.viewport(width);
     const wh=await b.ev("[document.documentElement.scrollWidth,innerWidth]");
     assert(wh[0]<=wh[1],page+' overflow '+wh);
   }
   await b.ev("scrollTo(0,0)");
   await b.shot('/tmp/dnd-index/'+page+'-desktop.png');
 }
 if(!base){
   await b.go('file://'+path.join(ROOT,'spell-index.html#entry-fireball'));
   await b.wait("document.querySelector('#entry-fireball .index-detail')?.dataset.loaded==='yes'");
 }
 assert.deepEqual(b.errors,[]);
 console.log('Index checks passed: search, all filters, details, pagination, empty results, and mobile/desktop layouts.');
 }finally{await b.close();}
})().catch(e=>{console.error(e);process.exitCode=1;});
