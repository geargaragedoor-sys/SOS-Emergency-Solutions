// Usage: node tools/qa/upgrade-test.cjs <folder with the live version> <folder with the new version>
// (make the first with: git archive <live commit> | tar -x -C <folder>)
// Visitor on the live version with saved data -> site updated -> data kept, new cache active, other apps' caches untouched, offline works
const { chromium } = require('playwright'); const http=require('http'),fs=require('fs'),path=require('path');
let ROOT=process.argv[2]; const NEW=process.argv[3];
const cacheOf=d=>fs.readFileSync(path.join(d,'sw.js'),'utf8').match(/const CACHE = "([^"]+)"/)[1]; const OLD_C=cacheOf(ROOT), NEW_C=cacheOf(NEW);
const types={'.html':'text/html','.js':'text/javascript','.css':'text/css','.svg':'image/svg+xml','.webp':'image/webp','.png':'image/png','.jpg':'image/jpeg','.woff2':'font/woff2','.json':'application/json'};
const srv=http.createServer((q,r)=>{let p=decodeURIComponent(new URL(q.url,'http://x').pathname);if(p.endsWith('/'))p+='index.html';const f=path.join(ROOT,p);fs.readFile(f,(e,d)=>{if(e){r.writeHead(404);r.end();return;}r.writeHead(200,{'content-type':types[path.extname(f)]||'application/octet-stream','cache-control':'no-cache'});r.end(d);});});
srv.listen(0,'127.0.0.1',async()=>{const B=`http://127.0.0.1:${srv.address().port}/`;const b=await chromium.launch();const c=await b.newContext();const p=await c.newPage();const res=[];const ok=(n,v)=>{res.push([n,v]);console.log(v?'PASS':'FAIL',n)};
 await p.goto(B+'index.html#home');await p.evaluate(async()=>{await navigator.serviceWorker.ready});await p.reload();await p.waitForFunction(()=>!!navigator.serviceWorker.controller);
 const seed={sos_own:'{"LP-01":true}',sos_check:'{"ff-1":true}',sos_c:'[{"id":"t1","name":"TEST Contact","phone":"555-0100"}]',sos_inv:'[{"id":"i1","name":"TEST water","qty":"4"}]',sos_med:'{"name":"TEST Person","allergies":"none"}',sos_water:'{"people":2,"days":7}',sos_large:'1',sos_textsize:'1',sos_contrast:'0'};
 await p.evaluate(s=>{for(const k in s)localStorage.setItem(k,s[k])},seed);
 const before=await p.evaluate(()=>caches.keys());ok('production cache present: '+before.join(','),before.includes(OLD_C));
 ROOT=NEW; // site updated
 await p.reload();await p.evaluate(async()=>{const r=await navigator.serviceWorker.getRegistration();await r.update();});
 await p.waitForFunction(async(c)=>(await caches.keys()).includes(c),NEW_C,{timeout:20000});
 await p.waitForFunction(async(c)=>!(await caches.keys()).includes(c),OLD_C,{timeout:20000});
 await p.reload();await p.waitForTimeout(800);await p.reload();await p.waitForTimeout(800);
 const after=await p.evaluate(()=>caches.keys());ok('old SOS cache removed, new one active: '+after.join(','),after.includes(NEW_C)&&!after.includes(OLD_C)&&after.filter(k=>/^sos-/.test(k)).length===1);
 const mark=process.env.NEW_CSS_MARK||'Revision 10';const css=await p.evaluate(m=>fetch('css/site.css').then(r=>r.text()).then(t=>t.includes(m)),mark);ok('new stylesheet served after update',css);
 const kept=await p.evaluate(s=>Object.keys(s).every(k=>localStorage.getItem(k)===s[k]),seed);ok('all nine saved-data keys unchanged',kept);
 await p.goto(B+'index.html#contacts');await p.waitForTimeout(500);ok('saved contact shown after update',await p.evaluate(()=>document.body.innerText.includes('TEST Contact')));
 await c.setOffline(true);await p.goto(B+'index.html#pantry');await p.waitForTimeout(800);
 ok('offline after update: pantry page loads',await p.evaluate(()=>document.body.innerText.includes('after 4 hours without power')));
 await p.goto(B+'index.html#home');await p.waitForTimeout(800);
 ok('offline after update: new apartment photo loads',await p.evaluate(()=>{const i=document.querySelector('.hh-card img');return i&&i.complete&&i.naturalWidth>0}));
 await p.goto(B+'index.html#babies');await p.waitForTimeout(800);ok('offline after update: Babies & Littles guide loads',await p.evaluate(()=>document.querySelector('#app h2')?.textContent.includes('Babies & Littles')));
 // New version only, fresh browser: another app's cache on the same origin must survive this site's page loads.
 { const c2=await b.newContext();const q=await c2.newPage();await q.goto(B+'index.html#home');await q.evaluate(async()=>{await navigator.serviceWorker.ready});await q.reload();await q.waitForFunction(()=>!!navigator.serviceWorker.controller);
   await q.evaluate(()=>caches.open('other-app-cache-v1').then(c=>c.put('/other-app/test.txt',new Response('other app'))));
   for(const h of ['#home','#babies','#pantry']){await q.goto(B+'index.html'+h);await q.waitForTimeout(500);await q.reload();await q.waitForTimeout(500);}
   const k=await q.evaluate(()=>caches.keys());ok("new worker keeps another app's cache on the same origin: "+k.join(','),k.includes('other-app-cache-v1')&&k.includes(NEW_C));await c2.close(); }
 console.log(res.filter(r=>r[1]).length+'/'+res.length+' passed');await b.close();srv.close();});
