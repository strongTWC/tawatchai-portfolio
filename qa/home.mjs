import { chromium } from "/tmp/suite/node_modules/playwright-core/index.mjs";import fs from "node:fs";
const b=await chromium.launch({executablePath:"/usr/bin/google-chrome",args:["--no-sandbox"]});
const jobs=[];for(const s of ["before","after"])for(const l of ["en","th"])for(const w of [336,375,390,768,1024,1440])jobs.push({s,l,w});const out=[];
async function work(){while(jobs.length){const j=jobs.shift();const c=await b.newContext({viewport:{width:j.w,height:j.w<700?844:900},reducedMotion:"reduce"});await c.addInitScript(l=>localStorage.setItem("tw-lang",l),j.l);const p=await c.newPage();
await p.goto("http://localhost:"+(j.s==="before"?3101:3100)+"/",{waitUntil:"load"});await p.evaluate(async()=>{for(let y=0;y<document.body.scrollHeight;y+=500){scrollTo(0,y);await new Promise(r=>setTimeout(r,40))}scrollTo(0,0)});await p.waitForTimeout(700);
const m=await p.evaluate(()=>{const q=s=>{const e=document.querySelector(s);if(!e)return null;const r=e.getBoundingClientRect();return[Math.round(r.top+scrollY),Math.round(r.bottom+scrollY)]};
const lines=[...new Set(document.querySelector("main").innerText.split("\n").map(x=>x.trim()).filter(Boolean))].sort();
return{overflow:document.documentElement.scrollWidth-innerWidth,h:document.body.scrollHeight,clip:[...document.querySelectorAll("main h1,main h2,main h3,main dt,main dd")].filter(e=>!e.closest('.sr-only')&&e.scrollWidth>e.clientWidth+1).map(e=>e.textContent.slice(0,30)),cta:q('[data-testid=hero-recruiter-button]'),metrics:q('[data-testid=hero-metrics]'),img:q('[data-testid=hero-image-frame]'),work:q('[data-testid=featured-projects-section] h2'),card1:q('[data-testid=project-card-product-knowledge-development-programme]'),lines,links:[...document.querySelectorAll("main a")].map(a=>a.getAttribute("href")).sort(),buttons:document.querySelectorAll("main button").length,heads:[...document.querySelectorAll("main h1,main h2,main h3")].map(h=>h.tagName+" "+h.textContent.trim().slice(0,30))}});
if([390,768,1440].includes(j.w)){await p.screenshot({path:`/tmp/hx/shots/${j.s}-${j.w}-${j.l}.png`,fullPage:true});if(j.w===1440)await p.screenshot({path:`/tmp/hx/shots/fold-${j.s}-${j.l}.png`})}
out.push({...j,...m});await c.close()}}
await Promise.all([1,2,3].map(work));await b.close();
const g=(s,l,w)=>out.find(x=>x.s===s&&x.l===l&&x.w===w);
for(const l of ["en","th"])for(const w of [336,375,390,768,1024,1440]){const a=g("before",l,w),n=g("after",l,w);const d=(x,y)=>x.filter(t=>!y.includes(t));
console.log(l,w,`h ${a.h}->${n.h}`,`overflow ${n.overflow}`,`cta ${n.cta}`,`metrics ${a.metrics}->${n.metrics}`,`img ${a.img}->${n.img}`,`card1 ${a.card1[0]}->${n.card1[0]}`,"clip",n.clip,"lost",d(a.lines,n.lines),"added",d(n.lines,a.lines),"links",JSON.stringify(a.links)===JSON.stringify(n.links),"btn",a.buttons,n.buttons)}
console.log(g("after","en",1440).heads);fs.writeFileSync("/tmp/hx/home.json",JSON.stringify(out,null,1));
