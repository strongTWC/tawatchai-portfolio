import { chromium } from "/tmp/suite/node_modules/playwright-core/index.mjs";
import fs from "node:fs";
const B="http://localhost:3100", axe=fs.readFileSync("/tmp/audit/node_modules/axe-core/axe.min.js","utf8");
const R=["/","/about","/projects","/toolkit","/practice","/planner","/insights/ld-career-roadmap","/hr","/contact","/projects/skincare-sales-development-initiative","/projects/product-knowledge-development-programme","/projects/luxury-clienteling-playbook","/projects/ojt-onboarding-coaching-support"];
const jobs=[];for(const w of [336,375,390,768,1024,1440])for(const l of ["en","th"])for(const r of R)jobs.push({w,l,r});
const b=await chromium.launch({executablePath:"/usr/bin/google-chrome",args:["--no-sandbox"]});
const out=[];
async function work(){while(jobs.length){const j=jobs.shift();
 const c=await b.newContext({viewport:{width:j.w,height:j.w<700?844:900},reducedMotion:"reduce"});
 await c.addInitScript(l=>localStorage.setItem("tw-lang",l),j.l);
 const p=await c.newPage();const errs=[];p.on("pageerror",e=>errs.push(e.message.slice(0,120)));p.on("console",m=>m.type()==="error"&&errs.push(m.text().slice(0,120)));
 await p.goto(B+j.r,{waitUntil:"load"});
 await p.evaluate(async()=>{for(let y=0;y<document.body.scrollHeight;y+=500){scrollTo(0,y);await new Promise(r=>setTimeout(r,40))}scrollTo(0,0)});
 await p.waitForTimeout(1200);
 const m=await p.evaluate(()=>{const W=document.documentElement.clientWidth;const vis=e=>{const r=e.getBoundingClientRect();const s=getComputedStyle(e);return r.width>1&&r.height>1&&s.visibility!=="hidden"};
  const desc=e=>(e.dataset.testid||e.getAttribute("aria-label")||e.textContent.trim()).slice(0,45);
  const ctr=[...document.querySelectorAll("main button,main a,main input,main select,header a,header button,footer a")].filter(vis);
  const small=ctr.filter(e=>{const r=e.getBoundingClientRect();return r.height<43.5||r.width<43.5}).map(e=>{const r=e.getBoundingClientRect();return `${e.tagName.toLowerCase()} ${desc(e)} ${Math.round(r.width)}x${Math.round(r.height)}`});
  const y=s=>{const e=document.querySelector(s);if(!e)return null;const r=e.getBoundingClientRect();return [Math.round(r.top+scrollY),Math.round(r.bottom+scrollY)]};
  const clip=[...document.querySelectorAll("h1,h2,h3")].filter(e=>vis(e)&&e.scrollWidth>e.clientWidth+1).map(desc);
  return {overflow:document.documentElement.scrollWidth-W,height:document.body.scrollHeight,small,clip,pos:{h1:y("h1"),work:y('[data-testid="hero-explore-work-button"]'),hl:y('[data-testid="highlights-section"]'),img:y('[data-testid="hero-image-frame"]'),resume:y('[data-testid="hr-resume-button"]'),table:y('[data-testid="hr-evidence-table"]')}}});
 let ax=[];if([390,1440].includes(j.w)){await p.evaluate(axe);ax=await p.evaluate(async()=>(await axe.run(document,{runOnly:["wcag2a","wcag2aa","wcag21aa"]})).violations.map(v=>({id:v.id,n:v.nodes.length,ex:v.nodes.slice(0,3).map(n=>n.target.join(" ").slice(0,90)+" :: "+(n.any[0]?.data?.contrastRatio??""))})))}
 if([390,1440].includes(j.w)&&["/","/hr","/projects","/practice","/about","/toolkit"].includes(j.r))await p.screenshot({path:`/tmp/p6/shots/${j.r.slice(1)||"home"}-${j.w}-${j.l}.png`});
 out.push({...j,...m,axe:ax,errs});await c.close();}}
fs.mkdirSync("/tmp/p6/shots",{recursive:true});
await Promise.all([1,2,3].map(work));
fs.writeFileSync("/tmp/p6/out.json",JSON.stringify(out));
// motion + noJS
for(const r of ["/","/hr","/projects","/about","/practice"]){const p=await (await b.newContext({viewport:{width:1440,height:900}})).newPage();
 await p.addInitScript(()=>{const t0=performance.now();window.__v={};const f=()=>{for(const [k,s] of [["h1","h1"],["cta",'[data-testid="hero-explore-work-button"],[data-testid="hr-resume-button"]'],["lead",'[data-testid="hero-supporting-statement"]']]){const e=document.querySelector(s);if(!e||window.__v[k])continue;let o=1;for(let n=e;n;n=n.parentElement)o*=+getComputedStyle(n).opacity;const inner=e.querySelector(".mask-line:last-child > span");let ok=o>.95;if(inner){const a=inner.getBoundingClientRect(),q=inner.parentElement.getBoundingClientRect();ok=ok&&a.top-q.top<4}if(ok)window.__v[k]=Math.round(performance.now()-t0)}requestAnimationFrame(f)};f()});
 await p.goto(B+r,{waitUntil:"load"});await p.waitForTimeout(3500);console.log("visible ms",r,JSON.stringify(await p.evaluate(()=>window.__v)));
 const q=await (await b.newContext({viewport:{width:1440,height:900},javaScriptEnabled:false})).newPage();await q.goto(B+r);const h=await q.content();console.log(" SSR opacity:0 blocks",(h.match(/style="[^"]*opacity:0/g)||[]).length)}
await b.close();
const g=(f)=>out.filter(f);
console.log("pages",out.length,"overflow",g(x=>x.overflow>0).map(x=>[x.r,x.w,x.l,x.overflow]),"clip",g(x=>x.clip.length).map(x=>[x.r,x.w,x.l,x.clip]),"errs",g(x=>x.errs.length).map(x=>[x.r,x.w,x.l,x.errs]).slice(0,8));
const s={};out.forEach(x=>x.small.forEach(t=>{const k=t.replace(/ \d+x(\d+)$/," h$1");(s[k]??=new Set).add(x.r+"@"+x.w)}));
console.log("small targets, 390 en:");for(const x of g(x=>x.w===390&&x.l==="en"))console.log(x.r,x.small.length,x.small.slice(0,9));
const A={};out.forEach(x=>x.axe.forEach(v=>{(A[v.id]??=[]).push(`${x.r}@${x.w}${x.l}:${v.n}`)}));console.log(A);
console.log("contrast ex",g(x=>x.w===1440&&x.l==="en").map(x=>[x.r,x.axe.filter(a=>a.id!=="").map(a=>a.id+" "+a.ex.join(" | "))]));
console.log(g(x=>["/","/hr"].includes(x.r)).map(x=>`${x.r} ${x.w} ${x.l} h=${x.height} ${JSON.stringify(x.pos)}`).join("\n"));
