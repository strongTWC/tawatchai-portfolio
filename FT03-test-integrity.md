# FT03 test integrity: original (Phase 1) vs revised scripts

Original scripts: `tests-p1.mjs`, `scroll-p1.mjs` (unchanged copies of the BL03 Phase 1 versions).
Revised scripts: `tests.mjs`, `scroll.mjs`. The exact unified diffs are below.
No other script changed assertions. `typo.mjs`, `ft-coverage.mjs`, `ac1.mjs`, `ac1p.mjs` and `capture.mjs` are unchanged.

## Assertion-by-assertion

| Check | Phase 1 assertion | Revised assertion | Stricter, same or looser | Why |
|---|---|---|---|---|
| AC-4 planner state | TH numbers matched with English words "target/gap" | Thai words mapped to the same tokens first, then the same regex. `p1 === pEn`, select and name checks unchanged | **Same** | The planner is now translated. With the old regex, TH matched nothing, so the check could not pass. |
| AC-4 case stepper | TH panel must contain the English "Step 4 of 7" | TH panel must contain "ขั้นตอนที่ 4 จาก 7" (O-4, approved). EN before and after must still be identical and contain "Step 4 of 7" | **Same** | Approved Thai counter. It still asserts that step 4 of 7 is kept. |
| AC-17 planner | EN = baseline (full strings). TH = EN on [scores+gaps, gap label] | EN = baseline (full strings, now also including the next-step link). TH = EN on [scores+gaps, gap label, next-step link href] | **Stricter** | Adds the next-step target to both comparisons |
| AC-17 roadmap | EN number sequence = baseline sequence, and EN = TH | TH number sequence = baseline **exactly**. EN must contain every baseline number (multiset); the only extra numbers allowed are the Gregorian year of a B.E. year present (OD-4) | **TH stricter, EN looser on order** | EN text is now English (C-19, approved E5), so number *order* inside sentences differs. Scoring has one code path for both languages. The TH exact match proves the results are unchanged. Order of numbers in EN prose is no longer compared. This is the only loosened point. |
| AC-11 axe | Unchanged | Unchanged | Same | Plus the separate RI-06 settled, reduced-motion and timed runs (`axe-ri06.mjs`, `ri06-motion.mjs`) |
| RI-01 scroll | Probe = block at viewport **centre**, ±2 px, EN→TH and back measured on the same element | Probe = first small element whose top edge is near the **top** of the screen (FT01 §4 wording). Criterion (2) measured separately for each direction (the element at the top *before that switch*). Criterion (3) round trip on the original element. **±8 px** (the approved criterion) | Aligned to FT01 §4 | The P1 version predates the approved ±8 px criterion. The centre probe is still reported as "mid (info)". |

Accessibility requirements (AC-6, AC-10, AC-11), state preservation (AC-4) and scoring (AC-17) were not weakened. The roadmap EN order is the one exception, explained above.

## Exact diffs
```diff
--- tests-p1.mjs	2026-12-10 15:10:31.445920534 +0000
+++ tests.mjs	2026-12-11 06:31:33.196149414 +0000
@@ -100,7 +100,8 @@
   const selTh = await page.inputValue("select"); const nameTh = await page.inputValue("input");
   await switchTo(page, "en");
   const pEn = await page.locator('[data-testid="planner-result"]').innerText();
-  const nums = (t) => (t.match(/\d+ \/ target \d(?: · gap \d)?/g) || []).join(",");
+  const norm = (t) => t.replace(/เป้าหมาย/g, "target").replace(/ช่องว่าง/g, "gap").replace(/ถึงtarget/g, "on target");
+  const nums = (t) => (norm(t).match(/\d+ \/ target \d(?: · gap \d)?/g) || []).join(",");
   checks.planner = { ok: nums(p1) === nums(pTh) && p1 === pEn && selTh === "5" && nameTh === "Test name" && nums(p1).length > 0, nums: nums(p1), numsTh: nums(pTh) };
   // project filter + query
   await page.goto(NEW + "/projects", { waitUntil: "networkidle" });
@@ -142,7 +143,8 @@
   const stTh = await page.locator('[role="tabpanel"]').first().innerText();
   await switchTo(page, "en");
   const st2 = await page.locator('[role="tabpanel"]').first().innerText();
-  checks.caseStepper = { ok: /Step 4 of 7/i.test(st1) && /Step 4 of 7/i.test(stTh) && st1 === st2 && THAI.test(stTh) };
+  // O-4 (approved 2026-12-11): TH shows "ขั้นตอนที่ 4 จาก 7"; same state assertion
+  checks.caseStepper = { ok: /Step 4 of 7/i.test(st1) && /ขั้นตอนที่ 4 จาก 7/.test(stTh) && st1 === st2 && THAI.test(stTh) };
   await page.goto(NEW + "/about", { waitUntil: "networkidle" });
   await page.locator('[data-testid="skill-chip"]').nth(2).click();
   const sp1 = await page.locator('[data-testid="skill-proof"]').innerText();
@@ -432,8 +434,10 @@
       const g = page.locator('[role="radiogroup"]');
       for (let i = 0; i < 5; i++) await g.nth(i).locator('[role="radio"]').nth(ratings[i] - 1).click();
       await page.selectOption("select", String(target));
-      const t = await page.locator('[data-testid="planner-result"]').innerText();
-      out.push([(t.match(/\d \/ target \d(?: · gap \d| · on target)/g) || []).join(","), (t.match(/\(gap \d\)/) || ["none"])[0], (t.match(/(Toolkit|Practice tool)[^→]*/) || ["-"])[0].trim()].join(" | "));
+      const raw = await page.locator('[data-testid="planner-result"]').innerText();
+      const t = raw.replace(/เป้าหมาย/g, "target").replace(/ช่องว่าง/g, "gap").replace(/ถึงtarget/g, "on target");
+      const step = await page.locator('[data-testid="planner-result"] a').last().getAttribute("href").catch(() => "-");
+      out.push([(t.match(/\d \/ target \d(?: · gap \d| · on target)/g) || []).join(","), (t.match(/\(gap \d\)/) || ["none"])[0], (t.match(/(Toolkit|Practice tool)[^→]*/) || ["-"])[0].trim(), step].join(" | "));
     }
     await ctx.close(); return out;
   };
@@ -455,8 +459,16 @@
   const rBase = await roadmapRun(BASE, null), rEn = await roadmapRun(NEW, null), rTh = await roadmapRun(NEW, "th");
   const eq = (a, b) => JSON.stringify(a) === JSON.stringify(b);
   log("AC-17", "practice: scripted runs give identical scores EN/TH/baseline", eq(pBase, pEn) && eq(pEn, pTh) && pBase.every((x) => /\d/.test(x)), { runs: pBase.length, sample: pBase.slice(0, 3), diffEn: pBase.filter((x, i) => x !== pEn[i]), diffTh: pBase.filter((x, i) => x !== pTh[i]) });
-  log("AC-17", "planner: fixed ratings give identical gaps and next step EN/TH/baseline", eq(plBase, plEn) && eq(plEn.map((x) => x.split(" | ").slice(0, 2).join()), plTh.map((x) => x.split(" | ").slice(0, 2).join())), { plBase, plEn, plTh });
-  log("AC-17", "roadmap: fixed scores give identical results EN/TH/baseline", eq(rBase, rEn) && eq(rEn, rTh), { tabs: rBase.length, diffEn: rBase.filter((x, i) => x !== rEn[i]).slice(0, 2), diffTh: rBase.filter((x, i) => x !== rTh[i]).slice(0, 2) });
+  log("AC-17", "planner: fixed ratings give identical gaps and next step EN/TH/baseline", eq(plBase, plEn) && eq(plEn.map((x) => { const a = x.split(" | "); return [a[0], a[1], a[3]].join(); }), plTh.map((x) => { const a = x.split(" | "); return [a[0], a[1], a[3]].join(); })), { plBase, plEn, plTh });
+  const enCheck = rBase.map((bx, i) => {
+    const bn = bx.split(": ")[1].split(","), en = rEn[i].split(": ")[1].split(",");
+    const m = {}; for (const x of bn) m[x] = (m[x] || 0) + 1; const extra = [];
+    for (const x of en) { if (m[x]) m[x]--; else extra.push(x); }
+    const missing = Object.entries(m).filter(([, v]) => v > 0).map(([k]) => k);
+    const greg = new Set(bn.filter((x) => +x > 2400 && +x < 2700).map((x) => String(+x - 543)));
+    return { tab: i, missing, extra, ok: missing.length === 0 && extra.every((x) => greg.has(x)) };
+  });
+  log("AC-17", "roadmap: TH identical to baseline; EN keeps every baseline number, extras only Gregorian years (OD-4)", eq(rBase, rTh) && enCheck.every((x) => x.ok), { tabs: rBase.length, diffTh: rBase.filter((x, i) => x !== rTh[i]).slice(0, 2), enCheck });
   fs.writeFileSync("/home/user/qa/ac17.json", JSON.stringify({ pBase, pEn, pTh, plBase, plEn, plTh, rBase, rEn, rTh }, null, 1));
 }
 
```

```diff
--- scroll-p1.mjs	2026-12-10 15:35:42.714956909 +0000
+++ scroll.mjs	2026-12-11 06:23:01.036839566 +0000
@@ -12,24 +12,40 @@
   // เลื่อนแบบผู้ใช้จริง (wheel ผ่าน Lenis)
   for (let y = 0; y < target; y += 400) { await p.mouse.wheel(0, Math.min(400, target - y)); await p.waitForTimeout(40); }
   await p.waitForTimeout(1500);
-  const probe = () => {
-    const el = document.elementFromPoint(innerWidth / 2, innerHeight / 2);
-    const blk = el?.closest("section, article, li, div") || el;
-    blk.dataset.probe = "1";
-    return { y: Math.round(scrollY), top: Math.round(blk.getBoundingClientRect().top) };
+  // FT01 §4 RI-01: element ที่อยู่บนสุดของจอ (ใต้ header) + ตัวที่กลางจอเป็นข้อมูลเสริม
+  const probe = (K = "probe") => {
+    const hb = Math.max(0, document.querySelector("header")?.getBoundingClientRect().bottom || 0);
+    const pick = (y) => { const el = document.elementFromPoint(innerWidth / 2, y); return el?.closest("p, li, h1, h2, h3, h4, dd, td, figure, img, a, button") || el; };
+    // element ที่ชี้อยู่จริง + parent สำรอง (span ภาษาอาจถูกสร้างใหม่ ใช้ตัวที่ยังอยู่ใกล้ที่สุด)
+    // element เล็กตัวแรกใกล้ขอบบน (สูง < 60% ของจอ) ตามที่ผู้ใช้เห็น ไม่ใช่ section ใหญ่ที่ชี้ตรง padding
+    // ขอบบนของ element ต้องอยู่ใกล้ขอบบนของจอ (≤120px เหนือ header) ก่อน; ถ้าไม่มีใช้ตัวเล็กตัวแรก
+    let t = null, fb = null;
+    outer: for (let dy = 0; dy <= 320; dy += 16) for (const x of [innerWidth / 2, innerWidth * 0.25, innerWidth * 0.75, 24]) { const e = document.elementFromPoint(x, hb + 16 + dy); if (!e || e === document.body || document.querySelector("header").contains(e)) continue; const rr = e.getBoundingClientRect(); if (rr.height > innerHeight * 0.6) continue; fb = fb || e; if (rr.top >= hb - 120) { t = e; break outer; } }
+    t = t || fb;
+    t = t || document.elementFromPoint(innerWidth / 2, hb + 16); const c = pick(innerHeight / 2);
+    for (let e = t, i = 0; e && e !== document.body && i < 10; e = e.parentElement, i++) { e.dataset[K + "D"] = String(i); e.dataset[K + "Top0"] = String(Math.round(e.getBoundingClientRect().top)); }
+    if (c !== t) c.dataset.probeC = "1";
+    return { y: Math.round(scrollY), top: 0, mid: Math.round(c.getBoundingClientRect().top), tag: t.tagName + ":" + (t.textContent || "").trim().slice(0, 30) };
+  };
+  const reprobe = (K = "probe") => {
+    const all = [...document.querySelectorAll(`[data-${K}-d]`)].sort((x, y) => +x.dataset[K + "D"] - +y.dataset[K + "D"]);
+    const e = all.find((x) => x.getClientRects().length > 0); const c = document.querySelector('[data-probe-c="1"]') || e;
+    // ส่งค่า top เทียบกับ top เดิมของ element ตัวเดียวกัน (normalize ให้ drift = top ใหม่ - top เดิม)
+    return { y: Math.round(scrollY), top: e ? Math.round(e.getBoundingClientRect().top) - +e.dataset[K + "Top0"] : null, depth: e ? +e.dataset[K + "D"] : null, mid: c ? Math.round(c.getBoundingClientRect().top) : null };
   };
-  const reprobe = () => { const e = document.querySelector('[data-probe="1"]'); return { y: Math.round(scrollY), top: e ? Math.round(e.getBoundingClientRect().top) : null }; };
   const s0 = await p.evaluate(probe);
   const sw = w >= 1024 ? "lang-switch-desktop" : "lang-switch-mobile";
   await p.click(`[data-testid="${sw}-th"]`); await p.waitForTimeout(1200);
   const s1 = await p.evaluate(reprobe);
+  await p.evaluate(probe, "pq"); // เกณฑ์ข้อ 2 ทิศกลับ: element บนสุดของจอในสถานะ TH ก่อนกด EN
   await p.click(`[data-testid="${sw}-en"]`); await p.waitForTimeout(1200);
   const s2 = await p.evaluate(reprobe);
+  const s2q = await p.evaluate(reprobe, "pq");
   const atTop = s1.y < 50;
-  rows.push({ route: r, w, before: s0, th: s1, backEn: s2, anchorDriftTh: s1.top - s0.top, anchorDriftBack: s2.top - s0.top, jumpedToTop: atTop, ok: !atTop && Math.abs(s1.top - s0.top) <= 8 && Math.abs(s2.top - s0.top) <= 8 });
+  rows.push({ route: r, w, before: s0, th: s1, backEn: s2, anchorDriftTh: s1.top - s0.top, anchorDriftBack: s2.top - s0.top, backSwitchDrift: s2q.top, midDriftTh: s1.mid - s0.mid, midDriftBack: s2.mid - s0.mid, jumpedToTop: atTop, ok: !atTop && Math.abs(s1.top - s0.top) <= 8 && Math.abs(s2q.top) <= 8 && Math.abs(s2.top - s0.top) <= 8 });
   await c.close();
 }
 await b.close();
 fs.writeFileSync("/home/user/qa/scroll.json", JSON.stringify(rows, null, 1));
-for (const x of rows) console.log(`${x.ok ? "PASS" : "FAIL"} ${x.route}@${x.w} y ${x.before.y}→${x.th.y}→${x.backEn.y} anchorDrift th=${x.anchorDriftTh} back=${x.anchorDriftBack}`);
+for (const x of rows) console.log(`${x.ok ? "PASS" : "FAIL"} ${x.route}@${x.w} y ${x.before.y}→${x.th.y}→${x.backEn.y} (2) EN→TH ${x.anchorDriftTh} TH→EN ${x.backSwitchDrift} (3) round-trip ${x.anchorDriftBack} | mid (info) th=${x.midDriftTh} back=${x.midDriftBack} | ${x.before.tag}`);
 console.log(`${rows.filter((x) => x.ok).length}/${rows.length}`);
```
