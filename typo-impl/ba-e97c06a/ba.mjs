// usage: node ba.mjs BEFORE_BASE AFTER_BASE OUT
import { chromium } from "playwright-core"; import fs from "node:fs";
const [B, A, OUT] = process.argv.slice(2); fs.mkdirSync(OUT, { recursive: true });
const br = await chromium.launch({ executablePath: "/usr/bin/google-chrome", args: ["--no-sandbox"] });
const res = {};
for (const [tag, base] of [["before", B], ["after", A]]) for (const lang of ["th", "en"]) for (const w of [320, 335, 336, 359, 1024, 1039]) {
  const ctx = await br.newContext({ viewport: { width: w, height: 900 }, reducedMotion: "reduce", deviceScaleFactor: 2 });
  await ctx.addInitScript((l) => localStorage.setItem("tw-lang", l), lang);
  const p = await ctx.newPage(); await p.goto(base + "/", { waitUntil: "networkidle" });
  await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(1500);
  const info = await p.evaluate(() => {
    const h1 = document.querySelector('[data-testid="home-hero"] h1');
    const rows = [...h1.querySelectorAll(".mask-line > span")].map((s) => { const r = document.createRange(); r.selectNodeContents(s); return new Set([...r.getClientRects()].filter((x) => x.width > 1).map((x) => Math.round(x.top))).size; }).reduce((a, c) => a + c, 0);
    const css = [...document.styleSheets].map((s) => { try { return [...s.cssRules].map((r) => r.cssText).join(""); } catch { return ""; } }).join("");
    return { lang: document.documentElement.dataset.lang, fs: +parseFloat(getComputedStyle(h1).fontSize).toFixed(2), rows, h1: h1.innerText.replace(/\n/g, " / "), ox: document.documentElement.scrollWidth - innerWidth, hasRule: css.includes("8.65") };
  });
  res[`${tag}/${lang}@${w}`] = info;
  const box = await p.locator('[data-testid="home-hero"] h1').boundingBox();
  await p.screenshot({ path: `${OUT}/${tag}-${lang}-${w}.png`, clip: { x: 0, y: Math.max(0, box.y - 100), width: w, height: Math.min(600, box.height + 260) } });
  await ctx.close();
}
await br.close(); fs.writeFileSync(`${OUT}/ba.json`, JSON.stringify(res, null, 1));
for (const [k, v] of Object.entries(res)) console.log(k, v.fs, "rows", v.rows, "ox", v.ox, "rule", v.hasRule);
