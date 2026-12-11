import { chromium } from "playwright-core";
const b = await chromium.launch({ executablePath: "/usr/bin/google-chrome", args: ["--no-sandbox"] });
const c = await b.newContext({ viewport: { width: 1440, height: 900 } }); const p = await c.newPage();
await p.goto("http://localhost:3002/projects/skincare-sales-development-initiative", { waitUntil: "networkidle" });
const H = await p.evaluate(() => document.documentElement.scrollHeight - innerHeight);
const target = Math.round(H * 0.55); await p.mouse.move(720, 450);
for (let y = 0; y < target; y += 400) { await p.mouse.wheel(0, Math.min(400, target - y)); await p.waitForTimeout(40); }
await p.waitForTimeout(1500);
const pick = () => { const hb = document.querySelector("header").getBoundingClientRect().bottom; let t = null, fb = null;
  outer: for (let dy = 0; dy <= 320; dy += 16) for (const x of [innerWidth / 2, innerWidth * 0.25, innerWidth * 0.75, 24]) { const e = document.elementFromPoint(x, hb + 16 + dy); if (!e || e === document.body || document.querySelector("header").contains(e)) continue; const rr = e.getBoundingClientRect(); if (rr.height > innerHeight * 0.6) continue; fb = fb || e; if (rr.top >= hb - 120) { t = e; break outer; } }
  return t || fb; };
const desc = (k) => p.evaluate((k) => { const e = window[k]; const r = e.getBoundingClientRect(); return `${k} ${e.tagName}.${String(e.className).slice(0, 40)} "${(e.textContent || "").trim().slice(0, 40)}" top=${Math.round(r.top)} h=${Math.round(r.height)} conn=${e.isConnected} y=${Math.round(scrollY)}`; }, k);
await p.evaluate(`window.E = (${pick})()`); console.log("EN pick", await desc("E"));
await p.click('[data-testid="lang-switch-desktop-th"]'); await p.waitForTimeout(1200);
console.log("after TH", await desc("E"));
await p.evaluate(`window.X = (${pick})()`); console.log("TH pick", await desc("X"));
await p.click('[data-testid="lang-switch-desktop-en"]'); await p.waitForTimeout(1200);
console.log("after EN", await desc("E")); console.log("after EN", await desc("X"));
await b.close();
