// Minimal Chrome driver for local and live browser checks.
const {spawn}=require('child_process');
const fs=require('fs'),os=require('os'),path=require('path');
const http=require('http');
const ROOT=path.resolve(__dirname,'..');
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
async function start(){
 const profile=fs.mkdtempSync(path.join(os.tmpdir(),'dnd-check-'));
 const chrome=spawn(process.env.CHROME||'google-chrome',['--headless=new','--no-sandbox','--disable-gpu','--remote-debugging-address=127.0.0.1','--remote-debugging-port=0','--user-data-dir='+profile,'about:blank'],{stdio:'ignore'});
 const types={'.html':'text/html','.js':'application/javascript','.css':'text/css','.json':'application/json','.svg':'image/svg+xml'};
 const server=http.createServer((req,res)=>{
   const u=new URL(req.url,'http://localhost');
   const f=path.join(ROOT,decodeURIComponent(u.pathname==='/'?'/index.html':u.pathname));
   if(!f.startsWith(ROOT+path.sep)){res.writeHead(403);res.end();return;}
   fs.readFile(f,(e,d)=>{if(e){res.writeHead(404);res.end();return;}res.writeHead(200,{'Content-Type':types[path.extname(f)]||'application/octet-stream'});res.end(d);});
 });
 await new Promise(r=>server.listen(0,'127.0.0.1',r));
 const base='http://127.0.0.1:'+server.address().port+'/';
 let port;
 for(let i=0;i<100;i++){try{port=fs.readFileSync(path.join(profile,'DevToolsActivePort'),'utf8').split('\n')[0];break;}catch{await sleep(50);}}
 const targets=await(await fetch('http://127.0.0.1:'+port+'/json')).json();
 const ws=new WebSocket(targets.find(t=>t.type==='page').webSocketDebuggerUrl);
 await new Promise(r=>ws.onopen=r);
 let id=0;const pending=new Map(),errors=[];
 ws.onmessage=e=>{
   const m=JSON.parse(e.data);
   if(m.id){const p=pending.get(m.id);if(p){pending.delete(m.id);m.error?p.reject(Error(JSON.stringify(m.error))):p.resolve(m.result);}}
   if(m.method==='Runtime.exceptionThrown')errors.push(m.params.exceptionDetails.text+' '+(m.params.exceptionDetails.exception?.description||''));
 };
 const send=(method,params={})=>new Promise((resolve,reject)=>{const n=++id;pending.set(n,{resolve,reject});ws.send(JSON.stringify({id:n,method,params}));});
 async function ev(expression){
   const r=await send('Runtime.evaluate',{expression,returnByValue:true,awaitPromise:true});
   if(r.exceptionDetails)throw Error(r.exceptionDetails.exception?.description||r.exceptionDetails.text);
   return r.result.value;
 }
 async function wait(expression,timeout=15000){
   const end=Date.now()+timeout;
   while(Date.now()<end){try{if(await ev(expression))return;}catch{}await sleep(80);}
   throw Error('Timed out: '+expression);
 }
 async function go(page){
   await send('Page.navigate',{url:/^(https?|file):/.test(page)?page:base+page});
   await sleep(100);
   await wait('document.readyState==="complete"');
 }
 const viewport=(width,height=900)=>send('Emulation.setDeviceMetricsOverride',{width,height,deviceScaleFactor:1,mobile:width<600});
 async function shot(file){
   const r=await send('Page.captureScreenshot',{format:'png'});
   fs.writeFileSync(file,Buffer.from(r.data,'base64'));
 }
 async function close(){ws.close();chrome.kill();server.close();await sleep(300);fs.rmSync(profile,{recursive:true,force:true});}
 await send('Page.enable');await send('Runtime.enable');
 return {send,ev,wait,go,viewport,shot,close,errors,sleep};
}
module.exports={start};
