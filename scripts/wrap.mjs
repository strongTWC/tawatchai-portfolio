import { chromium } from "playwright-core";
const [BASE] = process.argv.slice(2);
const browser = await chromium.launch({ executablePath: "/usr/bin/google-chrome", args: ["--no-sandbox"] });
const out = [];
const widths = []; for (let w = 320; w <= 1920; w += 8) widths.push(w);
const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 }, reducedMotion: "reduce" });
await ctx.addInitScript(() => localStorage.setItem("tw-lang", "th"));
const page = await ctx.newPage();
await page.goto(BASE + "/", { waitUntil: "networkidle" }); await page.waitForTimeout(1200);
for (const w of widths) {
  await page.setViewportSize({ width: w, height: 900 }); await page.waitForTimeout(80);
  const r = await page.evaluate(() => {
    const h1 = document.querySelector('[data-testid="home-hero"] h1');
    const fs = parseFloat(getComputedStyle(h1).fontSize);
    const lines = h1.children[0] ? null : null;
    // นับบรรทัดจริงด้วย Range rects
    const rg = document.createRange(); rg.selectNodeContents(h1);
    const tops = new Set([...rg.getClientRects()].filter(r=>r.width>2).map(r => Math.round(r.top)));
    return { fs, lines: tops.size, h: Math.round(h1.getBoundingClientRect().height), cw: Math.round(h1.getBoundingClientRect().width) };
  });
  out.push([w, r.lines, r.fs, r.cw]);
}
let prev=null; for (const o of out) { if (!prev || prev[1]!==o[1]) console.log(o.join(" ")); prev=o; }
console.log("last", out.at(-1).join(" "));
await browser.close();
