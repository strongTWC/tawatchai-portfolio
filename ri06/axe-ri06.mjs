// RI-06: color-contrast หลังแอนิเมชันจบ (settled) และ reduced-motion, เทียบ baseline ทุก route หลัก
import { chromium } from "playwright-core";
import AxeBuilder from "@axe-core/playwright";
import fs from "node:fs";
const routes = ["/", "/about", "/projects", "/toolkit", "/practice", "/planner", "/insights/ld-career-roadmap", "/hr", "/contact", "/projects/skincare-sales-development-initiative"];
const b = await chromium.launch({ executablePath: "/usr/bin/google-chrome", args: ["--no-sandbox"] });
const out = {};
for (const w of [1440, 390]) for (const motion of ["no-preference", "reduce"]) for (const [base, mode, tag] of [["http://localhost:3001", null, "base"], ["http://localhost:3002", "en", "en"], ["http://localhost:3002", "th", "th"]]) {
  const c = await b.newContext({ viewport: { width: w, height: 900 }, reducedMotion: motion });
  if (mode) await c.addInitScript((l) => localStorage.setItem("tw-lang", l), mode);
  const p = await c.newPage();
  for (const r of routes) {
    await p.goto(base + r, { waitUntil: "networkidle" });
    const h = await p.evaluate(() => document.documentElement.scrollHeight);
    for (let y = 0; y < h; y += 600) { await p.evaluate((yy) => scrollTo(0, yy), y); await p.waitForTimeout(80); }
    await p.evaluate(() => scrollTo(0, 0)); await p.waitForTimeout(2500);
    const a = await new AxeBuilder({ page: p }).analyze();
    out[`${r}@${w}/${motion}/${tag}`] = a.violations.map((v) => `${v.id}:${v.nodes.length}`).sort();
  }
  await c.close();
}
await b.close();
fs.writeFileSync("/home/user/qa/axe-ri06.json", JSON.stringify(out, null, 1));
let newV = 0;
for (const k of Object.keys(out)) {
  if (!k.endsWith("/base")) continue;
  const stem = k.slice(0, -5);
  for (const tag of ["en", "th"]) {
    const bs = new Set(out[k].map((x) => x.split(":")[0]));
    const extra = out[`${stem}/${tag}`].filter((x) => !bs.has(x.split(":")[0]));
    const more = out[`${stem}/${tag}`].filter((x) => { const [id, n] = x.split(":"); const bb = out[k].find((y) => y.startsWith(id + ":")); return bb && +n > +bb.split(":")[1]; });
    if (extra.length || more.length) { newV++; console.log("NEW", stem, tag, "extra", extra, "more", more, "base", out[k]); }
  }
}
console.log("combos with new violations vs baseline:", newV, "of", Object.keys(out).length / 3 * 2);
