import { chromium } from "/tmp/suite/node_modules/playwright-core/index.mjs";import fs from "node:fs";
// same condition as the 02B check: Chrome, 390x844, returning Thai visitor (tw-lang=th), motion on, no throttling, cold context, one page at a time
const b=await chromium.launch({executablePath:"/usr/bin/google-chrome",args:["--no-sandbox"]});const V={main:3101,pr83before:3103,final:3100};const out=[];
async function run(v,round,{block=false,lang="th"}={}){const c=await b.newContext({viewport:{width:390,height:844}});if(block)await c.route("**/*.woff2",r=>r.abort());
await c.addInitScript(l=>{localStorage.setItem("tw-lang",l);window.__e=[];new PerformanceObserver(x=>{for(const e of x.getEntries())window.__e.push({t:Math.round(e.startTime),v:+e.value.toFixed(4),input:e.hadRecentInput,lang:document.documentElement.lang,src:(e.sources||[]).map(s=>[(s.node?.dataset?.testid||s.node?.nodeName||"?"),Math.round(s.previousRect.y),Math.round(s.currentRect.y),Math.round(s.previousRect.height),Math.round(s.currentRect.height)])})}).observe({type:"layout-shift",buffered:true});
document.addEventListener("DOMContentLoaded",()=>new MutationObserver(()=>window.__sw??=Math.round(performance.now())).observe(document.documentElement,{attributes:true,attributeFilter:["lang"]}))},lang);
const p=await c.newPage();await p.goto(`http://localhost:${V[v]}/`,{waitUntil:"networkidle"});await p.waitForTimeout(1200);
await p.evaluate(async()=>{for(let y=0;y<document.body.scrollHeight;y+=350){scrollTo({top:y,behavior:"instant"});await new Promise(r=>setTimeout(r,70))}});await p.waitForTimeout(500);
const m=await p.evaluate(()=>({e:window.__e,sw:window.__sw,fcp:Math.round(performance.getEntriesByName("first-contentful-paint")[0]?.startTime),fonts:performance.getEntriesByType("resource").filter(r=>/woff2/.test(r.name)).map(r=>Math.round(r.responseEnd))}));
const cls=+m.e.filter(x=>!x.input).reduce((a,x)=>a+x.v,0).toFixed(4);out.push({v,round,block,lang,cls,...m});console.log(v,"round",round,lang,block?"[fonts blocked]":"","CLS",cls,"FCP",m.fcp,"switch",m.sw,"fonts",m.fonts.join("/"),"shifts",m.e.map(x=>x.t+"ms:"+x.v).join(" "));await c.close()}
await run("main",0);out.length=0;console.log("(warm-up above, not counted)");
for(let r=1;r<=3;r++)for(const v of r%2?["main","pr83before","final"]:["final","pr83before","main"])await run(v,r);
for(const v in V){await run(v,"diag",{block:true});await run(v,"diag",{lang:"en"})}
for(const v of["main","final"])console.log(v,JSON.stringify(out.find(x=>x.v===v&&x.round===1).e,null,0));
fs.writeFileSync("/mnt/project-files/home-ux-02b/final-qa/cls-390-th.json",JSON.stringify(out,null,1));await b.close();
