import { chromium } from "playwright-core";
const b = await chromium.launch({ executablePath: "/usr/bin/google-chrome", args: ["--no-sandbox"] });
const O = "/home/user/qa/evidence/";
for (const lang of ["en", "th"]) for (const w of [1440, 390]) {
  const c = await b.newContext({ viewport: { width: w, height: w > 500 ? 900 : 844 }, reducedMotion: "reduce", deviceScaleFactor: w > 500 ? 1 : 2 });
  await c.addInitScript((l) => localStorage.setItem("tw-lang", l), lang);
  const p = await c.newPage(); const tag = `${w === 1440 ? "desktop1440" : "mobile390"}-${lang}`;
  const go = async (r) => { await p.goto("http://localhost:3002" + r, { waitUntil: "networkidle" }); await p.addStyleTag({ content: "*,*::before,*::after{animation:none!important;transition:none!important}" }); await p.waitForTimeout(900); };
  await go("/"); await p.screenshot({ path: `${O}home-${tag}.png` });
  await go("/practice"); await p.screenshot({ path: `${O}practice-library-${tag}.png` });
  await p.locator("main ul li button").first().click(); await p.locator("section button").nth(1).click(); await p.locator("main section > ul li button").nth(0).click(); await p.waitForTimeout(300);
  await p.locator("div[aria-live]").first().scrollIntoViewIfNeeded(); await p.screenshot({ path: `${O}practice-feedback-${tag}.png` });
  await go("/toolkit"); await p.locator('[data-testid="toolkit-modules"]').scrollIntoViewIfNeeded(); await p.waitForTimeout(600); await p.screenshot({ path: `${O}toolkit-modules-${tag}.png` });
  await go("/x404"); await p.screenshot({ path: `${O}404-${tag}.png` });
  if (w === 390) { await go("/"); await p.click('[data-testid="mobile-menu-toggle"]'); await p.waitForTimeout(900); await p.screenshot({ path: `${O}menu-open-${tag}.png` }); }
  await c.close();
}
for (const lang of ["en", "th"]) for (const w of [1024, 1280]) {
  const c = await b.newContext({ viewport: { width: w, height: 200 } });
  await c.addInitScript((l) => localStorage.setItem("tw-lang", l), lang);
  const p = await c.newPage(); await p.goto("http://localhost:3002/practice", { waitUntil: "networkidle" }); await p.waitForTimeout(500);
  await p.screenshot({ path: `${O}header-${w}-${lang}.png`, clip: { x: 0, y: 0, width: w, height: 80 } });
  await c.close();
}
await b.close(); console.log("ok");
