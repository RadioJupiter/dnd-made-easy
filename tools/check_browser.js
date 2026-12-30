// Browser checks using Chrome's local debugging protocol. No dependencies.
const { spawn } = require('child_process');
const fs = require('fs');
const os = require('os');
const path = require('path');
const assert = require('assert');
const ROOT = path.resolve(__dirname, '..');
const shots = process.argv[2] || path.join(os.tmpdir(), 'dnd-made-easy-shots');
fs.mkdirSync(shots, {recursive:true});
const profile = fs.mkdtempSync(path.join(os.tmpdir(), 'dnd-chrome-'));
const chrome = spawn(process.env.CHROME || 'google-chrome', [
 '--headless=new','--no-sandbox','--disable-gpu','--remote-debugging-address=127.0.0.1',
 '--remote-debugging-port=0','--user-data-dir='+profile,'about:blank'
], {stdio:'ignore'});
const sleep = ms => new Promise(r => setTimeout(r, ms));
let ws;

(async () => {
 let port;
 for (let i=0;i<100;i++) {
   try { port=fs.readFileSync(path.join(profile,'DevToolsActivePort'),'utf8').split('\n')[0]; break; }
   catch { await sleep(100); }
 }
 if(!port) throw new Error('Chrome did not start');
 const targets=await (await fetch('http://127.0.0.1:'+port+'/json')).json();
 ws=new WebSocket(targets.find(t=>t.type==='page').webSocketDebuggerUrl);
 await new Promise((resolve,reject)=>{ws.onopen=resolve;ws.onerror=reject;});
 let id=0; const pending=new Map(); const errors=[];
 ws.onmessage=e=>{
   const m=JSON.parse(e.data);
   if(m.id && pending.has(m.id)){
     const {resolve,reject}=pending.get(m.id);pending.delete(m.id);
     if(m.error) reject(new Error(JSON.stringify(m.error))); else resolve(m.result);
   }
   if(m.method==='Runtime.exceptionThrown') errors.push(m.params.exceptionDetails.text+' '+(m.params.exceptionDetails.exception?.description||''));
 };
 function send(method,params={}){
   return new Promise((resolve,reject)=>{const n=++id;pending.set(n,{resolve,reject});ws.send(JSON.stringify({id:n,method,params}));});
 }
 async function ev(expression){
   const r=await send('Runtime.evaluate',{expression,returnByValue:true,awaitPromise:true});
   if(r.exceptionDetails) throw new Error(r.exceptionDetails.exception?.description||r.exceptionDetails.text);
   return r.result.value;
 }
 async function go(page){
   await send('Page.navigate',{url:'file://'+path.join(ROOT,page)});
   for(let i=0;i<100;i++){
     await sleep(50);
     try { if(await ev("location.pathname.endsWith("+JSON.stringify('/'+page)+") && document.readyState==='complete'")) return; } catch {}
   }
   throw new Error('Page load timeout: '+page);
 }
 async function viewport(width,height){
   await send('Emulation.setDeviceMetricsOverride',{width,height,deviceScaleFactor:1,mobile:width<600});
 }
 async function shot(name,full=false){
   const params={format:'png'};
   if(full){
     params.captureBeyondViewport=true;
     const size=await ev('({width:innerWidth,height:document.documentElement.scrollHeight})');
     params.clip={x:0,y:0,width:size.width,height:size.height,scale:1};
   }
   const r=await send('Page.captureScreenshot',params);
   fs.writeFileSync(path.join(shots,name+'.png'),Buffer.from(r.data,'base64'));
 }
 await send('Page.enable'); await send('Runtime.enable');
 const pages=fs.readdirSync(ROOT).filter(f=>f.endsWith('.html')).sort();
 for(const width of [320,390,1280]){
   await viewport(width,width<600?844:900);
   for(const p of pages){
     await go(p);
     const over=await ev([
       "(() => { document.querySelectorAll('article details').forEach(d=>d.open=true);",
       "const menu=document.querySelector('.menu'); menu.open=true;",
       "const width=document.documentElement.scrollWidth;",
       "const rect=document.querySelector('.menu nav').getBoundingClientRect();",
       "menu.open=false; return {width,inner:innerWidth,left:rect.left,right:rect.right}; })()"
     ].join('\n'));
     assert(over.width<=over.inner, p+' overflows at '+width+': '+JSON.stringify(over));
     assert(over.left>=0 && over.right<=width+1, p+' menu overflows at '+width+': '+JSON.stringify(over));
     if((width===390||width===1280) && ['index.html','dice.html','sample-character.html'].includes(p)){
       await ev("document.querySelectorAll('article details').forEach(d=>d.open=false)");
       await shot(p.replace('.html','')+'-'+width,p!=='index.html');
     }
   }
 }
 await go('dice.html');
 const dice=await ev(String.raw`(() => {
   const f=document.getElementById('dice-form'), count=document.getElementById('count'),
   mod=document.getElementById('modifier'), mode=document.getElementById('mode');
   let n=0;
   function roll(s,c,m,k='normal'){
     f.querySelector('input[value="'+s+'"][name="sides"]').checked=true;
     count.value=c;mod.value=m;f.dispatchEvent(new Event('change'));mode.value=k;
     f.requestSubmit();n++;
     return Number(document.querySelector('.total').textContent);
   }
   for(const s of [4,6,8,10,12,20,100]){
     for(let i=0;i<10;i++){
       const v=roll(s,3,-2);
       if(v<1||v>3*s-2) throw Error('Bad roll '+s+': '+v);
     }
   }
   for(const k of ['advantage','disadvantage']){
     const v=roll(20,1,5,k);
     const text=document.getElementById('roll-result').textContent;
     const match=text.match(/Rolled (\d+) and (\d+) with/);
     if(!match) throw Error(text);
     const pair=[Number(match[1]),Number(match[2])];
     if(v!==(k==='advantage'?Math.max(...pair):Math.min(...pair))+5) throw Error(text);
   }
   roll(6,2,0);
   if(!mode.disabled) throw Error('Mode should be disabled');
   if(document.querySelectorAll('#history li').length!==8) throw Error('History length');
   document.getElementById('clear-history').click();
   if(!document.getElementById('history-wrap').hidden) throw Error('History clear');
   return n;
 })()`);

 await go('character-sheet.html');
 await ev("localStorage.clear();(()=>{const e=document.querySelector('[name=name]');e.value='Test Hero';e.dispatchEvent(new Event('input',{bubbles:true}));})()");
 await send('Page.reload');await sleep(300);
 assert.equal(await ev("document.querySelector('[name=name]').value"),'Test Hero');
 const pdf=await send('Page.printToPDF',{printBackground:true,preferCSSPageSize:true});
 fs.writeFileSync(path.join(shots,'character-sheet.pdf'),Buffer.from(pdf.data,'base64'));
 await ev("window.confirm=()=>true;document.getElementById('clear-sheet').click()");
 assert.equal(await ev("document.querySelector('[name=name]').value"),'');

 await go('glossary.html');
 const glossary=await ev("(()=>{const s=document.getElementById('glossary-search');s.value='cantrip';s.dispatchEvent(new Event('input'));return [...document.querySelectorAll('.term')].filter(t=>!t.hidden).map(t=>t.querySelector('dt').textContent)})()");
 assert(glossary.includes('Cantrip'));

 await go('monster-card.html');
 await ev("(()=>{const e=document.querySelector('.extra-form [name=name]');e.value='Olli Test';e.dispatchEvent(new Event('input',{bubbles:true}));const c=document.getElementById('monster-drawing');const r=c.getBoundingClientRect();c.dispatchEvent(new PointerEvent('pointerdown',{pointerId:1,clientX:r.left+20,clientY:r.top+20,bubbles:true}));c.dispatchEvent(new PointerEvent('pointermove',{pointerId:1,clientX:r.left+80,clientY:r.top+80,bubbles:true}));c.dispatchEvent(new PointerEvent('pointerup',{pointerId:1,bubbles:true}));})()");
 assert(await ev("(()=>{const d=JSON.parse(localStorage.getItem('dnd-made-easy-monster-card'));return d.fields.name==='Olli Test' && d.drawing.startsWith('data:image/png')})()"));
 await send('Page.reload');await sleep(300);
 assert.equal(await ev("document.querySelector('.extra-form [name=name]').value"),'Olli Test');

 for(const p of ['dm-cheat-sheet.html','dm-preparing.html','monster-card.html','dm-checklist.html']){
   await go(p);
   const out=await send('Page.printToPDF',{printBackground:true,preferCSSPageSize:true});
   fs.writeFileSync(path.join(shots,p.replace('.html','.pdf')),Buffer.from(out.data,'base64'));
 }
 await viewport(390,844);
 for(const p of ['monster-card.html','monster-tricks.html','dm-rules-checks.html','expert-encounters.html','final-quiz.html']){
   await go(p); await shot(p.replace('.html','')+'-390',false);
 }
 await go('final-quiz.html');
 await ev("(()=>{document.querySelectorAll('#final-quiz fieldset').forEach(f=>f.querySelector('input[value=\"'+f.dataset.answer+'\"]').checked=true);document.getElementById('final-quiz').requestSubmit();})()");
 assert((await ev("document.getElementById('final-score').textContent")).includes('18 out of 18'));
 await ev("document.getElementById('final-quiz').reset()");
 assert.equal(await ev("document.getElementById('final-score').textContent"),'');
 console.log('Expanded page checks passed: monster card, drawing, printing, and final quiz.');
 assert.deepEqual(errors,[]);
 console.log('Browser checks passed: '+pages.length+' pages at 320, 390, and 1280 px; '+dice+' dice rolls; character sheet and glossary.');
 console.log('Screenshots: '+shots);
})().catch(e=>{console.error(e);process.exitCode=1;}).finally(()=>{
 if(ws) ws.close();
 chrome.kill();
 setTimeout(()=>fs.rmSync(profile,{recursive:true,force:true}),300);
});
