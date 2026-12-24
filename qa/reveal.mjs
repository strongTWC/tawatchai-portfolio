// จำลองการเลื่อนหน้าแบบคนใช้จริง (wheel) และแบบกระโดดเร็ว แล้ววัด opacity จริงของหัวข้อ/ปุ่ม
import { chromium } from "/tmp/suite/node_modules/playwright-core/index.mjs";
const b=await chromium.launch({executablePath:"/usr/bin/google-chrome",args:["--no-sandbox"]});
const op=`(s)=>{const e=document.querySelector(s);if(!e)return null;let o=1;for(let n=e;n;n=n.parentElement)o*=+getComputedStyle(n).opacity;return +o.toFixed(2)}`;
const jobs=[];for(const P of [3101,3100])for(const w of [390,1440])for(const l of ["en","th"])for(const m of ["reduce","no-preference"])for(const how of ["wheel","jump","fast"])jobs.push({P,w,l,m,how});
const res=[];
await Promise.all([1,2,3,4].map(async()=>{while(jobs.length){const j=jobs.shift();const c=await b.newContext({viewport:{width:j.w,height:j.w<700?844:900},reducedMotion:j.m});await c.addInitScript(l=>localStorage.setItem("tw-lang",l),j.l);const p=await c.newPage();await p.goto(`http://localhost:${j.P}/`);await p.waitForTimeout(500);
const T='[data-testid="view-all-projects-button"]',H='[data-testid="featured-projects-section"] h2';
if(j.how==="wheel"){for(let i=0;i<40;i++){await p.mouse.wheel(0,120);await p.waitForTimeout(25);if(await p.evaluate(s=>document.querySelector(s).getBoundingClientRect().top<innerHeight*.6,T))break}}
else if(j.how==="jump")await p.evaluate(s=>document.querySelector(s).scrollIntoView({block:"center",behavior:"instant"}),T);
else{await p.evaluate(async()=>{scrollTo({top:document.body.scrollHeight,behavior:"instant"});await new Promise(r=>setTimeout(r,100));scrollTo({top:0,behavior:"instant"})})}
await p.waitForTimeout(1500);res.push({...j,h:await p.evaluate(`(${op})('${H}')`),b:await p.evaluate(`(${op})('${T}')`)});await c.close()}}));
res.sort((a,b)=>JSON.stringify(a)<JSON.stringify(b)?-1:1);for(const r of res)console.log(Object.values(r).join(" "));
await b.close();
