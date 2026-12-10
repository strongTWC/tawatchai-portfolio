// P1-R05: computed Thai typography in TH mode (incl. parents of localized spans)
import { chromium } from "playwright-core"; import fs from "node:fs";
const NEW = process.argv[2] || "http://localhost:3002", OUT = process.argv[3] || "/home/user/qa/typo.json";
const b = await chromium.launch({ executablePath: "/usr/bin/google-chrome", args: ["--no-sandbox"] });
const routes = ["/", "/about", "/projects", "/toolkit", "/practice", "/planner", "/hr", "/contact", "/x404", "/projects/product-knowledge-development-programme", "/insights/ld-career-roadmap"];
const all = {};
for (const w of [1440, 390]) {
  const c = await b.newContext({ viewport: { width: w, height: 900 } });
  await c.addInitScript(() => localStorage.setItem("tw-lang", "th"));
  const p = await c.newPage();
  for (const r of routes) {
    await p.goto(NEW + r, { waitUntil: "networkidle" }); await p.waitForTimeout(300);
    if (r === "/practice") { await p.locator("main ul li button").first().click(); await p.locator("section button").nth(1).click(); await p.locator("main section > ul li button").first().click(); await p.waitForTimeout(200); }
    if (w === 390 && r === "/") { await p.click('[data-testid="mobile-menu-toggle"]'); await p.waitForTimeout(500); }
    all[`${r}@${w}`] = await p.evaluate(() => {
      const TH = /[฀-๿]/; const fails = []; let checked = 0;
      const BLOCK = (el) => { let e = el; while (e && getComputedStyle(e).display.startsWith("inline")) e = e.parentElement; return e; };
      const w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT); let n;
      while ((n = w.nextNode())) {
        const t = n.textContent.trim(); if (!t || !TH.test(t)) continue;
        const el = n.parentElement;
        if (el.closest("script,style,.sr-only,[aria-hidden='true'],svg,.lang-switch,dialog:not([open])")) continue;
        const cs = getComputedStyle(el); if (cs.display === "none" || cs.visibility === "hidden" || !el.getClientRects().length) continue;
        checked++;
        const blk = BLOCK(el), bs = getComputedStyle(blk);
        const fs = parseFloat(cs.fontSize);
        const ls = cs.letterSpacing === "normal" ? 0 : parseFloat(cs.letterSpacing);
        const lhBlk = bs.lineHeight === "normal" ? 1.2 : parseFloat(bs.lineHeight) / parseFloat(bs.fontSize);
        const lhEl = cs.lineHeight === "normal" ? 1.2 : parseFloat(cs.lineHeight) / fs;
        const heading = blk.closest("h1,h2,h3,h4"); const body = !heading && blk.matches("p,li,dd,blockquote,td");
        const issue = [];
        if (fs < 13) issue.push(`font-size ${fs}px`);
        if (ls > 0.01) issue.push(`letter-spacing ${cs.letterSpacing}`);
        if (cs.textTransform !== "none") issue.push(`text-transform ${cs.textTransform}`);
        if (heading && Math.min(lhBlk, lhEl) < 1.349) issue.push(`heading line-height ${lhBlk.toFixed(2)} (el ${lhEl.toFixed(2)}) on <${blk.tagName.toLowerCase()}>`);
        if (body && Math.min(lhBlk, lhEl) < 1.699) issue.push(`body line-height ${lhBlk.toFixed(2)} (el ${lhEl.toFixed(2)}) on <${blk.tagName.toLowerCase()}>`);
        if (issue.length) fails.push({ text: t.slice(0, 30), el: el.tagName.toLowerCase() + "." + [...el.classList].slice(0, 4).join("."), block: blk.tagName.toLowerCase() + "." + [...blk.classList].slice(0, 5).join("."), issue: issue.join("; ") });
      }
      return { checked, fails };
    });
  }
  await c.close();
}
await b.close();
fs.writeFileSync(OUT, JSON.stringify(all, null, 1));
let tot = 0, f = 0;
for (const [k, v] of Object.entries(all)) { tot += v.checked; f += v.fails.length; if (v.fails.length) { console.log(`${k}: ${v.fails.length}/${v.checked}`); for (const x of v.fails.slice(0, 6)) console.log("   ", x.issue, "|", x.text, "|", x.el, "<", x.block); } }
console.log(`Thai text nodes checked: ${tot}, failing: ${f}`);
