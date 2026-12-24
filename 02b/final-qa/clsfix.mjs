import { chromium } from "/tmp/suite/node_modules/playwright-core/index.mjs";
// experiment only: CSS injected into the served HTML of the final build, repo untouched
const b=await chromium.launch({executablePath:"/usr/bin/google-chrome",args:["--no-sandbox"]});
const css='<style>@media (max-width:639px){div:has(> [data-testid=hero-recruiter-button]){flex-direction:column;align-items:flex-start}}</style>';
async function run(w,fix,l="th"){const c=await b.newContext({viewport:{width:w,height:844}});if(fix)await c.route("http://localhost:3100/",async r=>{const x=await r.fetch();await r.fulfill({response:x,body:(await x.text()).replace("</head>",css+"</head>")})});
await c.addInitScript(l=>{localStorage.setItem("tw-lang",l);window.__c=0;new PerformanceObserver(x=>{for(const e of x.getEntries())if(!e.hadRecentInput)window.__c+=e.value}).observe({type:"layout-shift",buffered:true})},l);const p=await c.newPage();await p.goto("http://localhost:3100/",{waitUntil:"networkidle"});await p.waitForTimeout(1000);
const r=await p.evaluate(()=>{const q=s=>{const r=document.querySelector(s).getBoundingClientRect();return[Math.round(r.x),Math.round(r.y),Math.round(r.width)]};return{cls:+window.__c.toFixed(4),recruiter:q("[data-testid=hero-recruiter-button]"),explore:q("[data-testid=hero-explore-work-button]"),metrics:q("[data-testid=hero-metrics]")}});if(l==="th"&&w===390&&fix)await p.screenshot({path:"/mnt/project-files/home-ux-02b/final-qa/option-a-390-th.png"});await c.close();return r}
console.log("EN 390 now",JSON.stringify(await run(390,false,"en")));console.log("TH 390 now",JSON.stringify(await run(390,false)));
for(let i=1;i<=3;i++)console.log("TH 390 option A round",i,JSON.stringify(await run(390,true)));
for(const w of[336,375,430])console.log("TH",w,"now",(await run(w,false)).cls,"option A",(await run(w,true)).cls);console.log("EN 390 option A",JSON.stringify(await run(390,true,"en")));await b.close();
