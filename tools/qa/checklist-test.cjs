// Reset regression: legacy saved checklists stay byte-for-byte intact; retired public controls cannot be reached.
const {chromium}=require(process.env.PLAYWRIGHT_MODULE||"playwright");
const assert=require("node:assert/strict"); const BASE=process.env.BASE||"http://127.0.0.1:8077/";
(async()=>{const b=await chromium.launch(process.env.CHROMIUM_PATH?{executablePath:process.env.CHROMIUM_PATH}:{});const p=await b.newPage();await p.goto(BASE);
const legacy=JSON.stringify({"fr-3":true,"s01-5":true,"m-core-home-2":true,"m-babies-6":false});
await p.evaluate(v=>localStorage.setItem("sos_check",v),legacy);
for(const id of ["checklist","skills","home","guides","prepared","babies","resources","supplies","contacts","medical"]){await p.goto(BASE+"#"+id);await p.reload();assert.equal(await p.locator("#app input[data-check]").count(),0,id);assert.equal(await p.evaluate(()=>localStorage.getItem("sos_check")),legacy,id);}
await p.goto(BASE+"#home");await p.click("#searchBtn");await p.fill("#searchInput","Master Preparedness Checklist");
assert.equal(await p.locator("#searchResults [data-s=checklist]").count(),0);
assert.equal(await p.locator("a[href='#checklist'],[data-s='checklist'],.plan-btn").count(),0);
await b.close();console.log("PASS: old ticks preserved, retired routes and public checklist navigation absent");})().catch(e=>{console.error(e);process.exit(1)});
