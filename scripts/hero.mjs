// usage: node hero.mjs BASE OUTDIR
import { chromium } from "playwright-core";
import fs from "node:fs";
const [BASE, OUT] = process.argv.slice(2);
fs.mkdirSync(OUT, { recursive: true });
const browser = await chromium.launch({ executablePath: "/usr/bin/google-chrome", args: ["--no-sandbox"] });
const res = {};
for (const lang of ["en", "th"]) for (const w of [1440, 1024, 390]) {
  const ctx = await browser.newContext({ viewport: { width: w, height: 900 }, reducedMotion: "reduce", deviceScaleFactor: 1 });
  await ctx.addInitScript((l) => { try { localStorage.setItem("tw-lang", l); } catch {} }, lang);
  const page = await ctx.newPage(); const errs = [];
  page.on("pageerror", (e) => errs.push(e.message));
  page.on("console", (m) => { if (m.type() === "error") errs.push(m.text()); });
  await page.goto(BASE + "/", { waitUntil: "networkidle" });
  await page.addStyleTag({ content: "*,*::before,*::after{animation:none!important;transition:none!important}" });
  await page.waitForTimeout(1500);
  const info = await page.evaluate(() => {
    const hero = document.querySelector('[data-testid="home-hero"]');
    const h1 = hero.querySelector("h1");
    const pill = hero.querySelector('[data-testid="hero-status-pill"]');
    const lead = hero.querySelector('[data-testid="hero-supporting-statement"]');
    const ems = [...h1.querySelectorAll("em")].map((e) => ({ text: e.textContent, cls: e.className, lang: e.getAttribute("lang"), color: getComputedStyle(e).color }));
    const lh = parseFloat(getComputedStyle(lead).lineHeight);
    const pillSpan = pill.querySelector("span.font-mono");
    return {
      htmlLang: document.documentElement.lang,
      pill: pill.innerText.trim(), pillHeight: Math.round(pill.getBoundingClientRect().height), pillWidth: Math.round(pill.getBoundingClientRect().width),
      pillLines: Math.round(pillSpan.getBoundingClientRect().height / parseFloat(getComputedStyle(pillSpan).lineHeight)),
      h1Text: h1.innerText, h1Html: h1.innerHTML.replace(/ class="[^"]*"/g, "").replace(/ style="[^"]*"/g, ""),
      h1Height: Math.round(h1.getBoundingClientRect().height), ems,
      h1Color: getComputedStyle(h1).color,
      lead: lead.innerText, leadLines: Math.round(lead.getBoundingClientRect().height / lh),
      ampersandEscaped: hero.innerHTML.includes("&amp;amp;"),
      overflowX: document.documentElement.scrollWidth - window.innerWidth,
    };
  });
  await page.locator('[data-testid="home-hero"]').screenshot({ path: `${OUT}/hero-${lang}-${w}.png` });
  res[`${lang}@${w}`] = { ...info, errors: errs };
  await ctx.close();
}
fs.writeFileSync(`${OUT}/hero.json`, JSON.stringify(res, null, 1));
await browser.close();
console.log("done");
