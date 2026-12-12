import { chromium } from "playwright-core"; import fs from "node:fs";
const [BASE, CSS, OUT] = process.argv.slice(2); fs.mkdirSync(OUT, { recursive: true });
const css = fs.readFileSync(CSS, "utf8");
const b = await chromium.launch({ executablePath: "/usr/bin/google-chrome", args: ["--no-sandbox"] });
for (const lang of ["th", "en"]) for (const w of [336, 344, 354, 1024, 1032]) for (const v of ["before", "after"]) {
  const ctx = await b.newContext({ viewport: { width: w, height: 900 }, reducedMotion: "reduce", deviceScaleFactor: 2 });
  await ctx.addInitScript((l) => localStorage.setItem("tw-lang", l), lang);
  const p = await ctx.newPage(); await p.goto(BASE + "/", { waitUntil: "networkidle" });
  if (v === "after") await p.addStyleTag({ content: css });
  await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(1500);
  const h1 = p.locator('[data-testid="home-hero"] h1');
  const box = await h1.boundingBox();
  await p.screenshot({ path: `${OUT}/${lang}-${w}-${v}.png`, clip: { x: 0, y: Math.max(0, box.y - 120), width: w, height: Math.min(560, box.height + 300) } });
  await ctx.close();
}
await b.close(); console.log("ok");
