// usage: node sweep.mjs BASE [cssFile]  -> lines + font-size per width, TH and EN
import { chromium } from "playwright-core"; import fs from "node:fs";
const [BASE, CSS] = process.argv.slice(2);
const css = CSS ? fs.readFileSync(CSS, "utf8") : "";
const b = await chromium.launch({ executablePath: "/usr/bin/google-chrome", args: ["--no-sandbox"] });
const widths = []; for (let w = 320; w <= 1920; w += (w < 400 || (w >= 1000 && w < 1060) || (w >= 630 && w < 650)) ? 1 : 8) widths.push(w);
const out = {};
for (const lang of ["th", "en"]) {
  const ctx = await b.newContext({ viewport: { width: 1440, height: 900 }, reducedMotion: "reduce" });
  await ctx.addInitScript((l) => localStorage.setItem("tw-lang", l), lang);
  const p = await ctx.newPage(); await p.goto(BASE + "/", { waitUntil: "networkidle" });
  if (css) await p.addStyleTag({ content: css });
  await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(1000);
  for (const w of widths) {
    await p.setViewportSize({ width: w, height: 900 }); await p.waitForTimeout(40);
    out[`${lang}@${w}`] = await p.evaluate(() => {
      const h1 = document.querySelector('[data-testid="home-hero"] h1');
      const lines = [...h1.querySelectorAll(".mask-line > span")].map((s) => { const r = document.createRange(); r.selectNodeContents(s); return new Set([...r.getClientRects()].filter((x) => x.width > 1).map((x) => Math.round(x.top))).size; });
      return { fs: +parseFloat(getComputedStyle(h1).fontSize).toFixed(2), rows: lines.reduce((a, c) => a + c, 0), h: Math.round(h1.getBoundingClientRect().height), ox: document.documentElement.scrollWidth - innerWidth };
    });
  }
  await ctx.close();
}
await b.close(); console.log(JSON.stringify(out));
