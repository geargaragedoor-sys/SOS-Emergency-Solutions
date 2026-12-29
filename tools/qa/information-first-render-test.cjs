// Pure renderer regression: no browser binary required. The browser test covers navigation and offline use.
const assert=require("node:assert/strict"),fs=require("node:fs"),vm=require("node:vm");
const storage={};
const c=vm.createContext({window:{},document:{addEventListener(){}},localStorage:{getItem(k){return storage[k]??null},setItem(k,v){storage[k]=v}},URL,navigator:{},console});
for(const f of ["js/config.js","js/products.js","js/sections.js","js/master-checklist.js"])vm.runInContext(fs.readFileSync(f,"utf8"),c,{filename:f});
const app=fs.readFileSync("js/app.js","utf8");
vm.runInContext(app.replace(/\}\)\(\);\s*$/, 'window.__renderTest={SECTIONS,CATALOG_IDS,CATALOG_EXTRAS,renderSection,renderGuides,buildSearchIndex,sectionProductIds,sectionRetailerLinks,productWarnings,MAP,MASTER_LISTS};})();'),c,{filename:"js/app.js"});
const t=c.window.__renderTest,p=c.window.SOS_PRODUCTS;
const literal=x=>String(x).replace(/&amp;/g,"&").replace(/&quot;/g,'"').replace(/&lt;/g,"<").replace(/&gt;/g,">");
const links=h=>Array.from(h.matchAll(/href="([^"]+)"/g),m=>literal(m[1])).filter(u=>/^https:\/\/(www\.)?(amazon\.com|walmart\.com|dollartree\.com)\//.test(u));
let guideCount=0, routeCount=0;
for(const sec of t.SECTIONS.filter(s=>s.id!=="supplies")){
 const html=t.renderSection(sec);routeCount++;
 assert(!html.includes('class="product-card'),sec.id+" cards");
 assert(!/href="#checklist"|data-check=|Next Steps in Your App|Master Preparedness Checklist/.test(html),sec.id+" retired content");
 for(const b of (sec.blocks||[]).filter(b=>b.type==="warn")) assert(literal(html).includes(b.text),sec.id+" warning");
 assert.equal(links(html).length,0,sec.id+" retailer links");
 const hasSupply=!!(t.sectionProductIds(sec).length||t.sectionRetailerLinks(sec).length);
 assert.equal((html.match(/data-supply-from=/g)||[]).length,hasSupply?1:0,sec.id+" catalog links");
 if(hasSupply)guideCount++;
 // Cautions previously visible in primary product cards stay in the guide. Explicit pilot cautions stay in its text.
 for(const id of t.sectionProductIds(sec)){
   const x=t.MAP[id];
   if(x.hold)assert(!links(html).length,sec.id+" hold "+id);
 }
}
const catalog=t.SECTIONS.find(s=>s.id==="supplies");const html=t.renderSection(catalog);
const ids=Array.from(html.matchAll(/data-product="([^"]+)"/g),m=>m[1]);
assert.deepEqual(ids.sort(),Array.from(t.CATALOG_IDS).sort());
assert.equal(new Set(ids).size,ids.length);assert.equal(ids.length,139);
const ps=p.filter(x=>t.CATALOG_IDS.has(x.id));const expected=Array.from(ps.flatMap(x=>x.where.map(l=>l.url))).concat(Array.from(t.CATALOG_EXTRAS, l=>l.url)).sort();
assert.deepEqual(links(html).sort(),expected);assert.equal(expected.length,273);
for(const match of html.matchAll(/<article class="product-card[^"]*"[^>]*data-product="([^"]+)"[^>]*>([\s\S]*?)<\/article>/g)){
 const x=t.MAP[match[1]];
 assert.deepEqual(links(match[2]).sort(),Array.from(x.where,l=>l.url).sort(),x.id);
 if(x.hold||x.links==="pending")assert.equal(links(match[2]).length,0,x.id);
}
const filtered=t.renderSection(catalog,"sos01");
const used=Array.from(t.sectionProductIds(t.SECTIONS.find(s=>s.id==="sos01"))).sort();
assert.deepEqual(Array.from(filtered.matchAll(/data-product="([^"]+)"/g),m=>m[1]).sort(),used);
const productSearch=t.buildSearchIndex().filter(x=>x.kind==="product");
assert.equal(productSearch.length,ids.length);assert(productSearch.every(x=>x.id==="supplies"));
const checkCount=t.MASTER_LISTS.reduce((n,l)=>n+l.items.length,0);assert.equal(checkCount,156);
for(const file of fs.readdirSync("guides").filter(x=>x.endsWith(".html"))){
 const h=fs.readFileSync("guides/"+file,"utf8");assert.equal(links(h).length,0,file+" retailer links");
}
const sw=fs.readFileSync("sw.js","utf8");
assert(sw.includes("sos-content-v29"));
for(const match of sw.matchAll(/"(\.\/[^"]+)"/g))assert(fs.existsSync(match[1]),match[1]+" missing cached file");
console.log(JSON.stringify({interactiveRoutes:routeCount,guideCount,uniqueProducts:ids.length,retailerLinks:expected.length,heldProducts:ps.filter(x=>x.hold).length,checklistItems:checkCount,staticPages:fs.readdirSync("guides").filter(x=>x.endsWith(".html")).length,cacheFilesPresent:true,productSearch:true,guideFilter:true},null,2));
