// Pure renderer regression: no browser binary required. The browser test covers navigation and offline use.
const assert=require("node:assert/strict"),fs=require("node:fs"),vm=require("node:vm");
const storage={};
const c=vm.createContext({window:{},document:{addEventListener(){}},localStorage:{getItem(k){return storage[k]??null},setItem(k,v){storage[k]=v}},URL,navigator:{},console});
for(const f of ["js/config.js","js/products.js","js/catalog.js","js/sections.js","js/master-checklist.js"])vm.runInContext(fs.readFileSync(f,"utf8"),c,{filename:f});
const app=fs.readFileSync("js/app.js","utf8");
vm.runInContext(app.replace(/\}\)\(\);\s*$/, 'window.__renderTest={SECTIONS,renderSection,renderGuides,buildSearchIndex,MASTER_LISTS};})();'),c,{filename:"js/app.js"});
const t=c.window.__renderTest;
const literal=x=>String(x).replace(/&amp;/g,"&").replace(/&quot;/g,'"').replace(/&lt;/g,"<").replace(/&gt;/g,">");
const links=h=>Array.from(h.matchAll(/href="([^"]+)"/g),m=>literal(m[1])).filter(u=>/^https:\/\/(www\.)?(amazon\.com|walmart\.com|dollartree\.com)\//.test(u));
let guideCount=0, routeCount=0;
for(const sec of t.SECTIONS.filter(s=>s.id!=="supplies")){
 const html=t.renderSection(sec);routeCount++;
 assert(!html.includes('class="product-card'),sec.id+" cards");
 assert(!/href="#checklist"|data-check=|Next Steps in Your App|Master Preparedness Checklist/.test(html),sec.id+" retired content");
 for(const b of (sec.blocks||[]).filter(b=>b.type==="warn")) assert(literal(html).includes(b.text),sec.id+" warning");
 assert.equal(links(html).length,0,sec.id+" retailer links");
 const hasSupply=!!sec.catalog;
 assert.equal((html.match(/data-supply-from=/g)||[]).length,hasSupply?1:0,sec.id+" catalog links");
 if(hasSupply)guideCount++;
}
const catalog=t.SECTIONS.find(s=>s.id==="supplies");const html=t.renderSection(catalog);
assert.equal((html.match(/class="cat-item"/g)||[]).length,180);assert.equal(links(html).length,180);
const productSearch=t.buildSearchIndex().filter(x=>x.kind==="product");
assert.equal(productSearch.length,180);assert(productSearch.every(x=>x.id==="supplies"));
const checkCount=t.MASTER_LISTS.reduce((n,l)=>n+l.items.length,0);assert.equal(checkCount,156);
for(const file of fs.readdirSync("guides").filter(x=>x.endsWith(".html"))){
 const h=fs.readFileSync("guides/"+file,"utf8");assert.equal(links(h).length,0,file+" retailer links");
}
const sw=fs.readFileSync("sw.js","utf8");
assert(/sos-content-v(3[7-9]|[4-9]\d)"/.test(sw));
for(const match of sw.matchAll(/"(\.\/[^"]+)"/g))assert(fs.existsSync(match[1]),match[1]+" missing cached file");
console.log(JSON.stringify({interactiveRoutes:routeCount,guideCount,products:180,checklistItems:checkCount,staticPages:fs.readdirSync("guides").filter(x=>x.endsWith(".html")).length,cacheFilesPresent:true,productSearch:true,guideFilter:true},null,2));
