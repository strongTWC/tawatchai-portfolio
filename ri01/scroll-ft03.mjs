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
  // FT01 §4 RI-01: element ที่อยู่บนสุดของจอ (ใต้ header) + ตัวที่กลางจอเป็นข้อมูลเสริม
  const probe = (K = "probe") => {
    const hb = Math.max(0, document.querySelector("header")?.getBoundingClientRect().bottom || 0);
    const pick = (y) => { const el = document.elementFromPoint(innerWidth / 2, y); return el?.closest("p, li, h1, h2, h3, h4, dd, td, figure, img, a, button") || el; };
    // element ที่ชี้อยู่จริง + parent สำรอง (span ภาษาอาจถูกสร้างใหม่ ใช้ตัวที่ยังอยู่ใกล้ที่สุด)
    // element เล็กตัวแรกใกล้ขอบบน (สูง < 60% ของจอ) ตามที่ผู้ใช้เห็น ไม่ใช่ section ใหญ่ที่ชี้ตรง padding
    // ขอบบนของ element ต้องอยู่ใกล้ขอบบนของจอ (≤120px เหนือ header) ก่อน; ถ้าไม่มีใช้ตัวเล็กตัวแรก
    let t = null, fb = null;
    outer: for (let dy = 0; dy <= 320; dy += 16) for (const x of [innerWidth / 2, innerWidth * 0.25, innerWidth * 0.75, 24]) { const e = document.elementFromPoint(x, hb + 16 + dy); if (!e || e === document.body || document.querySelector("header").contains(e)) continue; const rr = e.getBoundingClientRect(); if (rr.height > innerHeight * 0.6) continue; fb = fb || e; if (rr.top >= hb - 120) { t = e; break outer; } }
    t = t || fb;
    t = t || document.elementFromPoint(innerWidth / 2, hb + 16); const c = pick(innerHeight / 2);
    for (let e = t, i = 0; e && e !== document.body && i < 10; e = e.parentElement, i++) { e.dataset[K + "D"] = String(i); e.dataset[K + "Top0"] = String(Math.round(e.getBoundingClientRect().top)); }
    if (c !== t) c.dataset.probeC = "1";
    return { y: Math.round(scrollY), top: 0, mid: Math.round(c.getBoundingClientRect().top), tag: t.tagName + ":" + (t.textContent || "").trim().slice(0, 30) };
  };
  const reprobe = (K = "probe") => {
    const all = [...document.querySelectorAll(`[data-${K}-d]`)].sort((x, y) => +x.dataset[K + "D"] - +y.dataset[K + "D"]);
    const e = all.find((x) => x.getClientRects().length > 0); const c = document.querySelector('[data-probe-c="1"]') || e;
    // ส่งค่า top เทียบกับ top เดิมของ element ตัวเดียวกัน (normalize ให้ drift = top ใหม่ - top เดิม)
    return { y: Math.round(scrollY), top: e ? Math.round(e.getBoundingClientRect().top) - +e.dataset[K + "Top0"] : null, depth: e ? +e.dataset[K + "D"] : null, mid: c ? Math.round(c.getBoundingClientRect().top) : null };
  };
  const s0 = await p.evaluate(probe);
  const sw = w >= 1024 ? "lang-switch-desktop" : "lang-switch-mobile";
  await p.click(`[data-testid="${sw}-th"]`); await p.waitForTimeout(1200);
  const s1 = await p.evaluate(reprobe);
  await p.evaluate(probe, "pq"); // เกณฑ์ข้อ 2 ทิศกลับ: element บนสุดของจอในสถานะ TH ก่อนกด EN
  await p.click(`[data-testid="${sw}-en"]`); await p.waitForTimeout(1200);
  const s2 = await p.evaluate(reprobe);
  const s2q = await p.evaluate(reprobe, "pq");
  const atTop = s1.y < 50;
  rows.push({ route: r, w, before: s0, th: s1, backEn: s2, anchorDriftTh: s1.top - s0.top, anchorDriftBack: s2.top - s0.top, backSwitchDrift: s2q.top, midDriftTh: s1.mid - s0.mid, midDriftBack: s2.mid - s0.mid, jumpedToTop: atTop, ok: !atTop && Math.abs(s1.top - s0.top) <= 8 && Math.abs(s2q.top) <= 8 && Math.abs(s2.top - s0.top) <= 8 });
  await c.close();
}
await b.close();
fs.writeFileSync("/home/user/qa/scroll.json", JSON.stringify(rows, null, 1));
for (const x of rows) console.log(`${x.ok ? "PASS" : "FAIL"} ${x.route}@${x.w} y ${x.before.y}→${x.th.y}→${x.backEn.y} (2) EN→TH ${x.anchorDriftTh} TH→EN ${x.backSwitchDrift} (3) round-trip ${x.anchorDriftBack} | mid (info) th=${x.midDriftTh} back=${x.midDriftBack} | ${x.before.tag}`);
console.log(`${rows.filter((x) => x.ok).length}/${rows.length}`);
