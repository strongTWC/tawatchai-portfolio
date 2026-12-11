import { chromium } from "playwright-core";
const b = await chromium.launch({ executablePath: "/usr/bin/google-chrome", args: ["--no-sandbox"] });
for (const w of [1440, 390]) for (const l of ["th", "en"]) {
  const c = await b.newContext({ viewport: { width: w, height: 900 }, reducedMotion: "reduce" }); await c.addInitScript((x) => localStorage.setItem("tw-lang", x), l);
  const p = await c.newPage(); const errs = []; p.on("console", (m) => { if (m.type() === "warning" || m.type() === "error") errs.push(m.text()); });
  await p.goto("http://localhost:3002/about", { waitUntil: "networkidle" });
  const s = p.locator('[data-testid="about-education-section"]'); await s.scrollIntoViewIfNeeded(); await p.waitForTimeout(800);
  console.log(w, l, JSON.stringify(await s.evaluate((el) => [...el.querySelectorAll('[data-testid="education-entry"] p')].map((x) => `${x.getAttribute("lang")}:${x.textContent.trim()}`))), "warnings:", errs.length);
  await s.screenshot({ path: `/home/user/qa/edu-${l}-${w}.png` });
  await c.close();
}
await b.close();
