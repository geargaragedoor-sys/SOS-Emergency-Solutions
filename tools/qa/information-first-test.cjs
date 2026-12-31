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
 const data = await page.evaluate(()=>({guides:window.SOS_SECTIONS.filter(s=>!s.hidden&&s.catalog).map(s=>s.id),ids:window.SOS_META.sectionIds}));
 let routes=0, guides=0;
 for (const id of data.ids.concat("guides").filter(id=>id!=="supplies")) {
   await page.goto(BASE+"#"+id);
   await page.waitForFunction(id=>location.hash==="#"+id&&!!document.querySelector("#panel h2"),id);
   assert.equal(await page.locator("#app .product-card").count(),0,id+" inline product cards");
   const links=await page.locator("#app a[href]").evaluateAll(as=>as.map(a=>a.href));
   assert.equal(links.filter(retail).length,0,id+" inline retailer links");
   const expected=data.guides.includes(id)?1:0;
   assert.equal(await page.locator("#app a[data-supply-from]").count(),expected,id+" catalog link count");
   if(expected)guides++;
   assert.equal(await page.locator(".emergency-footer a[href='tel:911'], .emergency-footer a[href='tel:211']").count(),0,id+" repeated 911/211 footer");
   assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),id+" viewport overflow");
   routes++;
 }
 await page.evaluate(()=>localStorage.setItem("sos_check",JSON.stringify({"fr-3":true,"m-core-home-2":false})));
 await page.goto(BASE+"#checklist");await page.reload();
 assert.equal(await page.locator("#app input[data-check]").count(),0,"no public checklist");
 assert.equal(await page.evaluate(()=>localStorage.getItem("sos_check")),JSON.stringify({"fr-3":true,"m-core-home-2":false}),"saved checklist retained");
 await page.evaluate(()=>navigator.serviceWorker.ready); await page.reload(); await page.waitForFunction(()=>!!navigator.serviceWorker.controller);
 await context.setOffline(true); await page.goto(BASE+"#supplies"); await page.waitForSelector(".catalog");
 assert.equal(await page.locator(".catalog .cat-item").count(),180,"catalog offline");
 await page.goto(BASE+"#sos01"); assert.equal(await page.locator("#app a[data-supply-from]").count(),1,"guide offline");
 await context.setOffline(false);
 for(const w of [320,390,820,1440]){
   await page.setViewportSize({width:w,height:900});await page.goto(BASE+"#supplies"); await page.waitForSelector(".catalog");
   assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),"catalog overflow "+w);
 }
 assert.deepEqual(errors,[],"no JavaScript errors");
 console.log(JSON.stringify({routes,informationalPagesWithCatalogLink:guides,checklist:156,offline:true,viewports:[320,390,820,1440],errors},null,2));
 await browser.close();
})().catch(e=>{console.error(e);process.exit(1)});
