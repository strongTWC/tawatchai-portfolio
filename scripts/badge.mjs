import { chromium } from "playwright-core";
const b = await chromium.launch({ executablePath: "/usr/bin/google-chrome", args: ["--no-sandbox"] });
for (const w of [390, 800, 1024, 1440]) for (const l of ["en", "th"]) {
  const c = await b.newContext({ viewport: { width: w, height: 900 } }); await c.addInitScript((x) => localStorage.setItem("tw-lang", x), l);
  const p = await c.newPage(); await p.goto("http://localhost:3002/hr", { waitUntil: "networkidle" }); await p.waitForTimeout(500);
  const r = await p.evaluate(() => [...document.querySelectorAll('[data-testid="hr-validation"] > span.rounded-full')].map((s) => { const cs = getComputedStyle(s); const r = s.getBoundingClientRect(); const td = s.closest("td").getBoundingClientRect(); const tbl = s.closest("table").parentElement; return { t: s.innerText, lh: cs.lineHeight, h: Math.round(r.height), lines: Math.round(r.height / parseFloat(cs.lineHeight) - 0.3), clipX: s.scrollWidth > s.clientWidth + 1, clipY: s.scrollHeight > s.clientHeight + 1, outOfTd: r.right > td.right + 1 || r.bottom > td.bottom + 1, tableScroll: tbl.scrollWidth > tbl.clientWidth + 1 }; }));
  const u = [...new Map(r.map((x) => [x.t, x])).values()];
  console.log(w, l, JSON.stringify(u));
  await c.close();
}
await b.close();
