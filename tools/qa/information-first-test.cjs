const assert = require("node:assert/strict");
const { chromium } = require(process.env.PLAYWRIGHT_MODULE || "playwright");
const BASE = process.env.BASE || "http://127.0.0.1:8765/";
const retail = u => /(^|\.)(amazon\.com|walmart\.com|dollartree\.com)$/.test(new URL(u).hostname);
(async () => {
 const browser = await chromium.launch({...(process.env.CHROMIUM_PATH?{executablePath:process.env.CHROMIUM_PATH}:{}),args:["--no-sandbox"]});
 const context = await browser.newContext({viewport:{width:390,height:844}});
 const page = await context.newPage();
 const errors=[]; page.on("pageerror",e=>errors.push(e.message));
 await page.goto(BASE+"#home"); await page.waitForSelector("#panel h2");
 const data = await page.evaluate(()=>{
   const ss=window.SOS_SECTIONS.filter(s=>!s.hidden);
   const by={}; const extra={};
   for (const s of ss) {
     const bs=[...(s.lead||[]),...(s.blocks||[])];
     by[s.id]=[...new Set(bs.flatMap(b=>[...(b.productIds||[]),...(b.productId?[b.productId]:[])]).concat((s.pilot?.topics||[]).flatMap(t=>t.products.map(p=>p.id))))].filter(id=>window.SOS_PRODUCT_MAP[id]);
     extra[s.id]=bs.filter(b=>b.type==="links").flatMap(b=>b.items).filter(l=>/(amazon\.com|walmart\.com|dollartree\.com)/.test(l.url));
   }
   return {by,extra,products:window.SOS_PRODUCTS,ids:window.SOS_META.sectionIds};
 });
 const activeIds=new Set(Object.values(data.by).flat());
 const expectedProducts=data.products.filter(p=>activeIds.has(p.id));
 const expectedLinks=expectedProducts.flatMap(p=>p.where.map(l=>l.url)).concat(Object.values(data.extra).flat().map(l=>l.url));
 let routes=0, guides=0;
 for (const id of data.ids.concat("guides").filter(id=>id!=="supplies")) {
   await page.goto(BASE+"#"+id);
   await page.waitForFunction(id=>location.hash==="#"+id&&!!document.querySelector("#panel h2"),id);
   assert.equal(await page.locator("#app .product-card").count(),0,id+" inline product cards");
   const links=await page.locator("#app a[href]").evaluateAll(as=>as.map(a=>a.href));
   assert.equal(links.filter(retail).length,0,id+" inline retailer links");
   const expected=(data.by[id]?.length||data.extra[id]?.length)?1:0;
   assert.equal(await page.locator("#app a[data-supply-from]").count(),expected,id+" catalog link count");
   if(expected)guides++;
   assert(await page.locator("#app a[href='tel:911']").count()>=1,id+" emergency link");
   assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),id+" viewport overflow");
   routes++;
 }
 await page.goto(BASE+"#supplies"); await page.waitForSelector("#app .catalog");
 const cards=await page.locator(".catalog .product-card").evaluateAll(cs=>cs.map(c=>({id:c.dataset.product,hold:c.dataset.hold,urls:[...c.querySelectorAll("a[href]")].map(a=>a.href)})));
 assert.deepEqual(cards.map(c=>c.id).sort(),[...activeIds].sort(),"each active product appears exactly once");
 for (const card of cards) {
   const p=expectedProducts.find(x=>x.id===card.id);
   assert.deepEqual(card.urls.sort(),p.where.map(x=>x.url).sort(),card.id+" retailer destinations");
   if(p.hold||p.links==="pending")assert.equal(card.urls.length,0,card.id+" restricted links");
 }
 const actualLinks=(await page.locator(".catalog a[href]").evaluateAll(as=>as.map(a=>a.href))).filter(retail);
 assert.deepEqual(actualLinks.sort(),expectedLinks.sort(),"all existing retailer destinations preserved");
 assert(await page.locator(".catalog-group:not([open])").count()>0);
 await page.goto(BASE+"#sos01"); await page.locator("a[data-supply-from]").click();
 assert.equal(await page.locator(".catalog .product-card").count(),data.by.sos01.length,"guide-specific catalog");
 assert(await page.locator(".catalog-group[open]").count()>0);
 await page.locator("[data-supply-all]").click();
 assert.equal(await page.locator(".catalog .product-card").count(),activeIds.size,"show all supplies");
 await page.locator("#searchBtn").click(); await page.locator("#searchInput").fill("radio");
 const result=page.locator("#searchResults button[data-product-target]").first(); const target=await result.getAttribute("data-product-target"); await result.click();
 assert(await page.locator("#product-"+target).isVisible(),"product search opens target");
 assert.equal(new URL(page.url()).hash,"#supplies");
 await page.goto(BASE+"#checklist"); await page.waitForSelector("#app [data-check]",{state:"attached"});
 assert.equal(await page.locator("#app input[data-check]").count(),156,"master checklist unchanged");
 const checkbox=page.locator("#app input[data-check]").first(); const key=await checkbox.getAttribute("data-check");
 await checkbox.evaluate(e=>{let d=e.closest("details");while(d){d.open=true;d=d.parentElement.closest("details");}});
 await checkbox.check(); await page.reload();
 assert(await page.locator('[data-check="'+key+'"]').isChecked(),"saved checklist retained after refresh");
 await page.evaluate(()=>navigator.serviceWorker.ready); await page.reload(); await page.waitForFunction(()=>!!navigator.serviceWorker.controller);
 await context.setOffline(true); await page.goto(BASE+"#supplies"); await page.waitForSelector(".catalog");
 assert.equal(await page.locator(".catalog .product-card").count(),activeIds.size,"catalog offline");
 await page.goto(BASE+"#sos01"); assert.equal(await page.locator("#app a[data-supply-from]").count(),1,"guide offline");
 await context.setOffline(false);
 for(const w of [320,390,820,1440]){
   await page.setViewportSize({width:w,height:900});await page.goto(BASE+"#supplies"); await page.waitForSelector(".catalog");
   await page.locator(".catalog-group summary").first().click();
   assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),"catalog overflow "+w);
 }
 assert.deepEqual(errors,[],"no JavaScript errors");
 console.log(JSON.stringify({routes,informationalPagesWithCatalogLink:guides,uniqueProducts:cards.length,retailerLinks:actualLinks.length,heldProducts:cards.filter(c=>c.hold==="true").length,checklist:156,offline:true,viewports:[320,390,820,1440],errors},null,2));
 await browser.close();
})().catch(e=>{console.error(e);process.exit(1)});
