import { chromium } from "/tmp/suite/node_modules/playwright-core/index.mjs";
const b=await chromium.launch({executablePath:"/usr/bin/google-chrome",args:["--no-sandbox"]});const p=await(await b.newContext({viewport:{width:1440,height:900}})).newPage();const B="http://localhost:3100";
for(const r of ["/","/projects","/hr"]){await p.goto(B+r);const hs=await p.evaluate(()=>[...new Set([...document.querySelectorAll("main a[href^='/']")].map(a=>a.getAttribute("href").split("#")[0]))]);const st=await Promise.all(hs.map(async h=>[h,(await p.request.get(B+h)).status()]));console.log(r,hs.length,"bad:",JSON.stringify(st.filter(x=>x[1]!==200)))}
await p.goto(B+"/projects");await p.waitForTimeout(800);const ids=()=>p.locator('[data-testid^="project-card-link-"],[data-testid="toolkit-link-card"]').evaluateAll(e=>e.map(x=>x.dataset.testid.replace("project-card-link-","").slice(0,26)));
const all=await ids();console.log("order",all.join(" > "),"unique",new Set(all).size===all.length);
await p.fill('[data-testid="project-search-input"]',"canva");await p.waitForTimeout(900);console.log("search canva",await ids());
await p.fill('[data-testid="project-search-input"]',"ส่วนผสม");await p.waitForTimeout(900);console.log("search TH",await ids());
await p.goto(B+"/projects");await p.focus('[data-testid="toolkit-link-card"] a');await p.keyboard.press("Enter");await p.waitForURL("**/toolkit");console.log("toolkit ok");await b.close();
