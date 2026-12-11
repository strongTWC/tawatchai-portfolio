// Capture text + full-page screenshots for every route at given widths.
// usage: node capture.mjs BASE OUTDIR [lang] [widths]
import { chromium } from "playwright-core";
import fs from "node:fs";

const [BASE, OUT, LANG = "", W = "390,800,1024,1440"] = process.argv.slice(2);
const widths = W.split(",").map(Number);
export const ROUTES = ["/", "/about", "/projects", "/toolkit", "/practice", "/planner",
  "/insights/ld-career-roadmap", "/hr", "/contact", "/this-page-does-not-exist",
  "/projects/product-knowledge-development-programme", "/projects/skincare-sales-development-initiative",
  "/projects/customer-discovery-training-workshop", "/projects/ojt-onboarding-coaching-support",
  "/projects/luxury-clienteling-playbook", "/projects/new-beauty-advisor-onboarding-curriculum",
  "/projects/team-engagement-recruitment-toolkit", "/projects/retail-performance-improvement-framework",
  "/projects/fragrance-storytelling-guide", "/projects/retail-coaching-observation-checklist",
  "/projects/level-up-ld-interactive-assessment-system"];

fs.mkdirSync(OUT + "/shots", { recursive: true });
const browser = await chromium.launch({ executablePath: "/usr/bin/google-chrome", args: ["--no-sandbox"] });
const text = {}; const errors = {}; const meta = {};
for (const w of widths) {
  const ctx = await browser.newContext({ viewport: { width: w, height: 900 }, reducedMotion: "reduce" });
  if (LANG) await ctx.addInitScript((l) => { try { localStorage.setItem("tw-lang", l); } catch {} }, LANG);
  const page = await ctx.newPage();
  const errs = [];
  page.on("pageerror", (e) => errs.push(e.message));
  page.on("console", (m) => { if (m.type() === "error" || m.type() === "warning") errs.push(`[${m.type()}] ${m.text()}`); });
  for (const r of ROUTES) {
    errs.length = 0;
    await page.goto(BASE + r, { waitUntil: "networkidle" });
    await page.addStyleTag({ content: "*,*::before,*::after{animation:none!important;transition:none!important;caret-color:transparent!important}" });
    // เลื่อนลงทีละช่วงเพื่อให้ Reveal ทำงาน
    const h = await page.evaluate(() => document.documentElement.scrollHeight);
    for (let y = 0; y < h; y += 600) { await page.evaluate((yy) => window.scrollTo(0, yy), y); await page.waitForTimeout(60); }
    await page.evaluate(() => window.scrollTo(0, 0));
    await page.waitForTimeout(1200);
    const key = `${r}@${w}`;
    text[key] = await page.evaluate(() => document.body.innerText);
    meta[key] = await page.evaluate(() => ({ lang: document.documentElement.lang, dataLang: document.documentElement.dataset.lang || null, overflowX: document.documentElement.scrollWidth - window.innerWidth }));
    const name = (r === "/" ? "home" : r.slice(1).replace(/\//g, "_")) + `-${w}.png`;
    await page.screenshot({ path: `${OUT}/shots/${name}`, fullPage: true });
    errors[key] = [...errs];
  }
  await ctx.close();
}
fs.writeFileSync(`${OUT}/text.json`, JSON.stringify(text, null, 1));
fs.writeFileSync(`${OUT}/errors.json`, JSON.stringify(errors, null, 1));
fs.writeFileSync(`${OUT}/meta.json`, JSON.stringify(meta, null, 1));
await browser.close();
console.log("done", Object.keys(text).length);
