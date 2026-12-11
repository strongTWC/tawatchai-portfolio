// P1-R04: scroll position preservation when switching language (Chrome, Lenis active)
import { chromium } from "playwright-core"; import fs from "node:fs";
const NEW = process.argv[2] || "http://localhost:3002";
const b = await chromium.launch({ executablePath: "/usr/bin/google-chrome", args: ["--no-sandbox"] });
const rows = [];
for (const w of [1440, 390]) for (const r of ["/", "/toolkit", "/about", "/practice", "/planner", "/projects/skincare-sales-development-initiative", "/insights/ld-career-roadmap"]) {
  const c = await b.newContext({ viewport: { width: w, height: 900 } }); const p = await c.newPage();
  await p.goto(NEW + r, { waitUntil: "networkidle" });
  const H = await p.evaluate(() => document.documentElement.scrollHeight - innerHeight);
  const target = Math.round(H * 0.55);
  await p.mouse.move(w / 2, 450);
  // เลื่อนแบบผู้ใช้จริง (wheel ผ่าน Lenis)
  for (let y = 0; y < target; y += 400) { await p.mouse.wheel(0, Math.min(400, target - y)); await p.waitForTimeout(40); }
  await p.waitForTimeout(1500);
  const probe = () => {
    const el = document.elementFromPoint(innerWidth / 2, innerHeight / 2);
    const blk = el?.closest("section, article, li, div") || el;
    blk.dataset.probe = "1";
    return { y: Math.round(scrollY), top: Math.round(blk.getBoundingClientRect().top) };
  };
  const reprobe = () => { const e = document.querySelector('[data-probe="1"]'); return { y: Math.round(scrollY), top: e ? Math.round(e.getBoundingClientRect().top) : null }; };
  const s0 = await p.evaluate(probe);
  const sw = w >= 1024 ? "lang-switch-desktop" : "lang-switch-mobile";
  await p.click(`[data-testid="${sw}-th"]`); await p.waitForTimeout(1200);
  const s1 = await p.evaluate(reprobe);
  await p.click(`[data-testid="${sw}-en"]`); await p.waitForTimeout(1200);
  const s2 = await p.evaluate(reprobe);
  const atTop = s1.y < 50;
  rows.push({ route: r, w, before: s0, th: s1, backEn: s2, anchorDriftTh: s1.top - s0.top, anchorDriftBack: s2.top - s0.top, jumpedToTop: atTop, ok: !atTop && Math.abs(s1.top - s0.top) <= 8 && Math.abs(s2.top - s0.top) <= 8 });
  await c.close();
}
await b.close();
fs.writeFileSync("/home/user/qa/scroll.json", JSON.stringify(rows, null, 1));
for (const x of rows) console.log(`${x.ok ? "PASS" : "FAIL"} ${x.route}@${x.w} y ${x.before.y}→${x.th.y}→${x.backEn.y} anchorDrift th=${x.anchorDriftTh} back=${x.anchorDriftBack}`);
console.log(`${rows.filter((x) => x.ok).length}/${rows.length}`);
