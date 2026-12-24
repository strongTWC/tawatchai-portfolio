import { chromium } from "/tmp/suite/node_modules/playwright-core/index.mjs";
import fs from "node:fs";
const b=await chromium.launch({executablePath:"/usr/bin/google-chrome",args:["--no-sandbox"]});
const D="/tmp/p6/cmp";fs.mkdirSync(D,{recursive:true});
const S={home:['/'],about:['/about'],projects:['/projects'],hr:['/hr'],contact:['/contact'],planner:['/planner'],roadmap:['/insights/ld-career-roadmap'],'case-skincare':['/projects/skincare-sales-development-initiative'],practice:['/practice']};
const jobs=[];for(const [n,[r,s]] of Object.entries(S))for(const w of [390,1440])for(const l of ["en","th"])for(const v of ["before","after"])if(!(n==="playground"&&v==="before"))jobs.push({n,r,s,w,l,v});
await Promise.all([1,2,3,4,5,6].map(async()=>{while(jobs.length){const j=jobs.shift();const c=await b.newContext({viewport:{width:j.w,height:j.w<700?844:900},reducedMotion:"no-preference"});await c.addInitScript(l=>localStorage.setItem("tw-lang",l),j.l);const p=await c.newPage();await p.goto(`http://localhost:${j.v==="after"?3100:3101}${j.r}`,{waitUntil:"load"});
await p.evaluate(async()=>{for(let y=0;y<document.body.scrollHeight;y+=250){scrollTo({top:y,behavior:'instant'});await new Promise(r=>setTimeout(r,90))}scrollTo({top:0,behavior:'instant'})});await p.waitForTimeout(1300);
const f=`${D}/${j.n}-${j.w}-${j.l}-${j.v}.png`;if(j.s)await p.locator(j.s).screenshot({path:f});else await p.screenshot({path:f,fullPage:true});await c.close()}}));
const B2=v=>`http://localhost:${v==="after"?3100:3101}`;
await Promise.all(["before","after"].flatMap(v=>[[390,"th"],[1440,"en"]].map(async([w,l])=>{const c=await b.newContext({viewport:{width:w,height:w<700?844:900}});await c.addInitScript(l=>localStorage.setItem("tw-lang",l),l);const p=await c.newPage();await p.goto(B2(v)+"/practice",{waitUntil:"networkidle"});await p.locator("main ul li button").first().click();await p.locator("main section button").nth(1).click();await p.locator("main section > ul li button").nth(1).click();await p.waitForTimeout(500);await p.screenshot({path:`${D}/practice-feedback-${w}-${l}-${v}.png`,fullPage:true});
for(let i=0;i<4;i++){await p.locator("section div[aria-live] button").click();await p.waitForTimeout(120);if(i<3)await p.locator("main section > ul li button").nth(1).click()}await p.screenshot({path:`${D}/practice-result-${w}-${l}-${v}.png`,fullPage:true});
const n=await(await b.newContext({viewport:{width:w,height:900},javaScriptEnabled:false})).newPage();await n.goto(B2(v)+"/",{waitUntil:"load"});await n.screenshot({path:`${D}/home-first-html-${w}-en-${v}.png`})})));
await b.close();process.exit()
for(const [v,pt] of [["before",3101],["after",3100]]){const p=await (await b.newContext({viewport:{width:390,height:844}})).newPage();await p.goto(`http://localhost:${pt}/`);await p.click('[data-testid="mobile-menu-toggle"]');await p.waitForTimeout(1300);await p.screenshot({path:`${D}/menu-390-en-${v}.png`})}
await b.close();
