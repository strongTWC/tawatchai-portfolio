import { chromium } from "/tmp/suite/node_modules/playwright-core/index.mjs";
const b=await chromium.launch({executablePath:"/usr/bin/google-chrome",args:["--no-sandbox"]});let fail=0;const ck=(n,ok,d="")=>{if(!ok)fail++;console.log(ok?"PASS":"FAIL",n,d)};
const V={main:3101,pr83:3103,new:3100},R={};const jobs=[];for(const v in V)for(const l of["en","th"])for(const w of[390,768,1024,1440])jobs.push([v,l,w]);
await Promise.all([1,2,3].map(async()=>{while(jobs.length){const[v,l,w]=jobs.shift();const c=await b.newContext({viewport:{width:w,height:w<700?844:900}});
await c.addInitScript(l=>{localStorage.setItem("tw-lang",l);window.__cls=0;window.__src=[];new PerformanceObserver(x=>{for(const e of x.getEntries())if(!e.hadRecentInput){window.__cls+=e.value;for(const s of e.sources||[])window.__src.push(s.node?.nodeName+"."+(s.node?.dataset?.testid||""))}}).observe({type:"layout-shift",buffered:true})},l);
const p=await c.newPage();await p.goto(`http://localhost:${V[v]}/`,{waitUntil:"networkidle"});await p.waitForTimeout(1200);
await p.evaluate(async()=>{for(let y=0;y<document.body.scrollHeight;y+=350){scrollTo({top:y,behavior:"instant"});await new Promise(r=>setTimeout(r,70))}scrollTo({top:0,behavior:"instant"})});await p.waitForTimeout(1300);
const m=await p.evaluate(()=>{const n=e=>getComputedStyle(e);const bg={};for(const e of document.querySelectorAll("body,main *")){const c=n(e).backgroundColor;if(c!=="rgba(0, 0, 0, 0)")bg[c]=1}
const lum=c=>{const[r,g,b]=c.match(/[\d.]+/g).map(Number).map(v=>{v/=255;return v<=.03928?v/12.92:((v+.055)/1.055)**2.4});return .2126*r+.7152*g+.0722*b};const cr=(a,b)=>{const[x,y]=[lum(a),lum(b)].sort((a,b)=>b-a);return+((x+.05)/(y+.05)).toFixed(2)};
const d=document.querySelector("[data-testid=hero-metrics]"),h=document.querySelector("h1"),page=n(document.body).backgroundColor;
const moved=[...document.querySelectorAll(".rise,.reveal")].filter(e=>{const t=n(e).transform;return t!=="none"&&t!=="matrix(1, 0, 0, 1, 0, 0)"}).length;
return{cls:+window.__cls.toFixed(4),src:[...new Set(window.__src)].slice(0,5),bg:Object.keys(bg).sort(),moved,num:cr(n(d.querySelector("dd")).color,n(d).backgroundColor==="rgba(0, 0, 0, 0)"?page:n(d).backgroundColor),lab:cr(n(d.querySelector("dt")).color,n(d).backgroundColor==="rgba(0, 0, 0, 0)"?page:n(d).backgroundColor),em:cr(n(h.querySelector("em")).color,page),font:n(h).fontWeight,wideWords:[...d.querySelectorAll("dt")].filter(e=>e.scrollWidth>e.clientWidth).length,
seq:[...document.querySelectorAll("[data-testid=featured-projects-section] article")].map(e=>[e.dataset.testid,Math.round(e.querySelector("img").getBoundingClientRect().width*e.querySelector("img").getBoundingClientRect().height/1000),n(e.querySelector("h3")).fontSize])}});
await p.screenshot({path:`/tmp/hx/02b/${v}-${w}-${l}.png`,fullPage:true});if(w===1440)await p.screenshot({path:`/tmp/hx/02b/fold-${v}-${l}.png`});R[[v,l,w]]=m;await c.close()}}));
for(const l of["en","th"])for(const w of[390,768,1024,1440]){const a=R[["main",l,w]],o=R[["pr83",l,w]],n=R[["new",l,w]];
ck(`CLS ${l} ${w}`,n.cls<.1&&n.cls<=o.cls+.01,`main ${a.cls} pr83 ${o.cls} new ${n.cls} ${n.src}`);ck(`animation finished, backgrounds same as PR #83 ${l} ${w}`,!n.moved&&JSON.stringify(n.bg)===JSON.stringify(o.bg),n.moved);
ck(`contrast ${l} ${w}`,n.num>=4.5&&n.lab>=4.5&&n.em>=4.5,`numbers ${n.num} labels ${n.lab} headline teal ${n.em} weight ${n.font}`);
const z=n.seq,x=z.find(s=>s[0].includes("ojt"));ck(`order same, OJT largest ${l} ${w}`,JSON.stringify(z.map(s=>s[0]))===JSON.stringify(a.seq.map(s=>s[0]))&&z.every(s=>s===x||(parseFloat(x[2])>parseFloat(s[2])&&x[1]>=s[1])),JSON.stringify(z.map(s=>s.slice(1))))}
console.log("failures",fail);await b.close();
