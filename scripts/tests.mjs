// BL03 Phase 1 functional checks against local `next start`.
// usage: node tests.mjs NEW_BASE BASELINE_BASE OUTFILE
import { chromium } from "playwright-core";
import AxeBuilder from "@axe-core/playwright";
import fs from "node:fs";
import crypto from "node:crypto";

const [NEW, BASE, OUT = "/home/user/qa/results.json"] = process.argv.slice(2);
const results = [];
const log = (id, name, ok, detail = "") => {
  results.push({ id, name, ok, detail });
  console.log(`${ok ? "PASS" : "FAIL"} | ${id} | ${name} | ${typeof detail === "string" ? detail : JSON.stringify(detail)}`);
};
const browser = await chromium.launch({ executablePath: "/usr/bin/google-chrome", args: ["--no-sandbox"] });
const THAI = /[฀-๿]/;

async function ctxWith(lang, opts = {}) {
  const ctx = await browser.newContext({ viewport: { width: opts.w || 1440, height: 900 }, reducedMotion: "reduce" });
  if (lang) await ctx.addInitScript((l) => { try { if (!sessionStorage.getItem("__init")) { localStorage.setItem("tw-lang", l); sessionStorage.setItem("__init", "1"); } } catch {} }, lang);
  return ctx;
}
const switchTo = async (page, l, w = 1440) => {
  const id = w >= 1024 ? "lang-switch-desktop" : "lang-switch-mobile";
  await page.click(`[data-testid="${id}-${l}"]`);
  await page.waitForTimeout(150);
};
const htmlLang = (page) => page.evaluate(() => ({ lang: document.documentElement.lang, data: document.documentElement.dataset.lang }));

// ---------- AC-2 new visitor = EN everywhere incl. /practice
{
  const ctx = await ctxWith(null); const page = await ctx.newPage();
  const bad = [];
  for (const r of ["/", "/practice", "/toolkit", "/planner", "/projects", "/about", "/hr", "/contact"]) {
    await page.goto(NEW + r, { waitUntil: "networkidle" });
    const l = await htmlLang(page);
    const nav = await page.locator('[data-testid="nav-link-projects"]').innerText();
    if (l.lang !== "en" || nav.toLowerCase() !== "01projects".toLowerCase().replace("01", "01")) {}
    if (l.lang !== "en" || THAI.test(nav)) bad.push(`${r}:${l.lang}:${nav}`);
  }
  await page.goto(NEW + "/practice", { waitUntil: "networkidle" });
  const h1 = await page.locator("h1").first().innerText();
  log("AC-2", "new visitor sees EN everywhere; /practice first view is English", bad.length === 0 && !THAI.test(h1), { bad, practiceH1: h1 });
  await ctx.close();
}

// ---------- AC-3 switching keeps path + hash, no navigation
{
  const ctx = await ctxWith(null); const page = await ctx.newPage();
  await page.goto(NEW + "/toolkit#toolkit-flow", { waitUntil: "networkidle" });
  await page.evaluate(() => { window.__marker = 42; });
  let navs = 0; page.on("framenavigated", (f) => { if (f === page.mainFrame()) navs++; });
  const before = page.url();
  await switchTo(page, "th");
  const afterTh = page.url(); const marker = await page.evaluate(() => window.__marker);
  await switchTo(page, "en");
  const afterEn = page.url();
  log("AC-3", "switch keeps path and hash, no navigation event", before === afterTh && before === afterEn && marker === 42 && navs === 0, { before, afterTh, afterEn, marker, navs });
  await ctx.close();
}

// ---------- AC-4 state survives EN→TH→EN
{
  const ctx = await ctxWith(null); const page = await ctx.newPage();
  const checks = {};
  // practice: mid-scenario with a picked reply
  await page.goto(NEW + "/practice", { waitUntil: "networkidle" });
  await page.locator("main ul li button").first().click();
  await page.locator("button", { hasText: "Start the conversation" }).click();
  await page.locator("main ul li button").nth(1).click();
  const s1 = await page.evaluate(() => ({ line: document.querySelector("main section p.font-mono, main section .font-mono")?.textContent, pressed: [...document.querySelectorAll('main ul li button')].findIndex((b) => b.getAttribute("aria-pressed") === "true"), score: [...document.querySelectorAll("main p.font-mono")].map((p) => p.textContent).join("|") }));
  await switchTo(page, "th");
  const sTh = await page.evaluate(() => ({ pressed: [...document.querySelectorAll('main ul li button')].findIndex((b) => b.getAttribute("aria-pressed") === "true"), score: [...document.querySelectorAll("main p.font-mono")].map((p) => p.textContent.replace(/[^\d/ ]/g, "").trim()).join("|"), thai: /[฀-๿]/.test(document.querySelector("main section").innerText) }));
  await switchTo(page, "en");
  const sEn = await page.evaluate(() => ({ pressed: [...document.querySelectorAll('main ul li button')].findIndex((b) => b.getAttribute("aria-pressed") === "true") }));
  checks.practiceMid = { ok: s1.pressed === 1 && sTh.pressed === 1 && sEn.pressed === 1 && sTh.thai, s1, sTh, sEn };
  // practice: result view
  for (let i = 0; i < 12; i++) {
    const next = page.locator("button", { hasText: /^(Next line|See result)$/ });
    if (await next.count()) { await next.click(); }
    if (await page.locator("h1", { hasText: "Your result" }).count()) break;
    await page.locator("main ul li button").first().click();
  }
  const r1 = await page.locator("main section").innerText();
  const n1 = (r1.match(/\d\.\d \/ 3/g) || []).join(",");
  await switchTo(page, "th");
  const rTh = await page.locator("main section").innerText();
  const nTh = (rTh.match(/\d\.\d \/ 3/g) || []).join(",");
  await switchTo(page, "en");
  const nEn = ((await page.locator("main section").innerText()).match(/\d\.\d \/ 3/g) || []).join(",");
  checks.practiceResult = { ok: n1.length > 0 && n1 === nTh && n1 === nEn && THAI.test(rTh), n1, nTh, nEn };
  // planner
  await page.goto(NEW + "/planner", { waitUntil: "networkidle" });
  const groups = page.locator('[role="radiogroup"]');
  for (let i = 0; i < 5; i++) await groups.nth(i).locator('[role="radio"]').nth([1, 2, 3, 4, 0][i]).click();
  await page.selectOption("select", "5");
  await page.fill("input", "Test name");
  const p1 = await page.locator('[data-testid="planner-result"]').innerText();
  await switchTo(page, "th");
  const pTh = await page.locator('[data-testid="planner-result"]').innerText();
  const selTh = await page.inputValue("select"); const nameTh = await page.inputValue("input");
  await switchTo(page, "en");
  const pEn = await page.locator('[data-testid="planner-result"]').innerText();
  const norm = (t) => t.replace(/เป้าหมาย/g, "target").replace(/ช่องว่าง/g, "gap").replace(/ถึงtarget/g, "on target");
  const nums = (t) => (norm(t).match(/\d+ \/ target \d(?: · gap \d)?/g) || []).join(",");
  checks.planner = { ok: nums(p1) === nums(pTh) && p1 === pEn && selTh === "5" && nameTh === "Test name" && nums(p1).length > 0, nums: nums(p1), numsTh: nums(pTh) };
  // project filter + query
  await page.goto(NEW + "/projects", { waitUntil: "networkidle" });
  const filterBtns = page.locator('[data-testid^="filter-"], [role="tab"], button[aria-pressed]');
  const fcount = await filterBtns.count();
  let filterInfo = "no filter buttons found";
  if (fcount > 1) {
    await filterBtns.nth(1).click();
    const inp = page.locator('input[type="search"], input[type="text"]');
    if (await inp.count()) await inp.first().fill("guide");
    const cards1 = await page.locator('[data-testid="project-type-badge"]').count();
    const pressed1 = await filterBtns.evaluateAll((els) => els.map((e) => e.getAttribute("aria-pressed") || e.getAttribute("aria-selected")).join(","));
    await switchTo(page, "th");
    const cardsTh = await page.locator('[data-testid="project-type-badge"]').count();
    const pressedTh = await filterBtns.evaluateAll((els) => els.map((e) => e.getAttribute("aria-pressed") || e.getAttribute("aria-selected")).join(","));
    const qTh = (await inp.count()) ? await inp.first().inputValue() : "";
    await switchTo(page, "en");
    filterInfo = { ok: cards1 === cardsTh && pressed1 === pressedTh && qTh === ((await inp.count()) ? "guide" : ""), cards1, cardsTh, pressed1, pressedTh, qTh };
  }
  checks.projectFilter = typeof filterInfo === "string" ? { ok: false, filterInfo } : filterInfo;
  // HR role filter
  await page.goto(NEW + "/hr", { waitUntil: "networkidle" });
  const roleBtns = page.locator('[data-testid="hr-evidence-table"] button, section button[aria-pressed]');
  if (await roleBtns.count() > 1) {
    await roleBtns.nth(1).click();
    const rows1 = await page.locator('[data-testid="hr-validation"]').count();
    const pr1 = await roleBtns.evaluateAll((els) => els.map((e) => e.getAttribute("aria-pressed")).join(","));
    await switchTo(page, "th");
    const rowsTh = await page.locator('[data-testid="hr-validation"]').count();
    const prTh = await roleBtns.evaluateAll((els) => els.map((e) => e.getAttribute("aria-pressed")).join(","));
    await switchTo(page, "en");
    checks.hrFilter = { ok: rows1 === rowsTh && pr1 === prTh, rows1, rowsTh, pr1, prTh };
  } else checks.hrFilter = { ok: false, note: "role buttons not found" };
  // toolkit: case stepper step + skill proof open (about)
  await page.goto(NEW + "/toolkit", { waitUntil: "networkidle" });
  await page.locator('[role="tab"]').nth(3).click();
  const st1 = await page.locator('[role="tabpanel"]').first().innerText();
  await switchTo(page, "th");
  const stTh = await page.locator('[role="tabpanel"]').first().innerText();
  await switchTo(page, "en");
  const st2 = await page.locator('[role="tabpanel"]').first().innerText();
  // O-4 (approved 2026-12-11): TH shows "ขั้นตอนที่ 4 จาก 7"; same state assertion
  checks.caseStepper = { ok: /Step 4 of 7/i.test(st1) && /ขั้นตอนที่ 4 จาก 7/.test(stTh) && st1 === st2 && THAI.test(stTh) };
  await page.goto(NEW + "/about", { waitUntil: "networkidle" });
  await page.locator('[data-testid="skill-chip"]').nth(2).click();
  const sp1 = await page.locator('[data-testid="skill-proof"]').innerText();
  await switchTo(page, "th");
  const spTh = await page.locator('[data-testid="skill-proof"]').innerText();
  await switchTo(page, "en");
  const sp2 = await page.locator('[data-testid="skill-proof"]').innerText();
  checks.skillProof = { ok: sp1 === sp2 && THAI.test(spTh) && !/[A-Za-z]{4,} [A-Za-z]{4,} [A-Za-z]{4,}/.test(spTh.split("\n").slice(1).join(" ")) };
  // roadmap tab + score
  await page.goto(NEW + "/insights/ld-career-roadmap", { waitUntil: "networkidle" });
  const tabs = page.locator('[role="tab"]');
  const tabInfo = {};
  if (await tabs.count() > 2) {
    await tabs.nth(1).click();
    const sel1 = await tabs.evaluateAll((els) => els.map((e) => e.getAttribute("aria-selected")).join(","));
    await switchTo(page, "th");
    const selTh = await tabs.evaluateAll((els) => els.map((e) => e.getAttribute("aria-selected")).join(","));
    await switchTo(page, "en");
    Object.assign(tabInfo, { ok: sel1 === selTh, sel1, selTh });
  }
  checks.roadmapTab = tabInfo;
  // stat card flip (home)
  await page.goto(NEW + "/", { waitUntil: "networkidle" });
  // การ์ดพลิกกลับเมื่อเสียโฟกัส (onBlur เดิม) จึงสลับภาษาจากอีกแท็บ (storage event) เพื่อไม่ให้โฟกัสหลุด
  const flip = page.locator('[data-testid="highlights-grid"] button').first();
  if (await flip.count()) {
    await flip.focus(); await page.keyboard.press("Enter"); await page.waitForTimeout(700);
    const a1 = await flip.getAttribute("aria-pressed");
    const other = await ctx.newPage(); await other.goto(NEW + "/contact", { waitUntil: "networkidle" });
    await switchTo(other, "th"); await page.waitForTimeout(500);
    const langNow = (await htmlLang(page)).lang;
    const aTh = await flip.getAttribute("aria-pressed");
    await switchTo(other, "en"); await page.waitForTimeout(500);
    const aEn = await flip.getAttribute("aria-pressed");
    await other.close();
    checks.statFlip = { ok: a1 === "true" && aTh === "true" && aEn === "true" && langNow === "th", a1, aTh, aEn, langNow };
  }
  await ctx.close();
  // mobile menu stays open
  const mctx = await ctxWith(null, { w: 390 }); const mp = await mctx.newPage();
  await mp.goto(NEW + "/", { waitUntil: "networkidle" });
  await mp.click('[data-testid="mobile-menu-toggle"]');
  await mp.waitForTimeout(400);
  await switchTo(mp, "th", 390);
  const openTh = await mp.locator('[data-testid="mobile-menu-overlay"]').count();
  const linkTh = openTh ? await mp.locator('[data-testid="mobile-nav-link-projects"]').innerText() : "";
  await switchTo(mp, "en", 390);
  const openEn = await mp.locator('[data-testid="mobile-menu-overlay"]').count();
  checks.mobileMenu = { ok: openTh === 1 && openEn === 1 && /ผลงาน/.test(linkTh), linkTh };
  await mctx.close();
  for (const [k, v] of Object.entries(checks)) log("AC-4", `state preserved: ${k}`, !!v.ok, v);
}

// ---------- AC-5 persistence, new tab, cross-tab, blocked storage
{
  const ctx = await ctxWith(null); const page = await ctx.newPage();
  await page.goto(NEW + "/about", { waitUntil: "networkidle" });
  await switchTo(page, "th");
  await page.reload({ waitUntil: "networkidle" }); await page.waitForTimeout(300);
  const afterReload = await htmlLang(page);
  const tab2 = await ctx.newPage(); await tab2.goto(NEW + "/toolkit", { waitUntil: "networkidle" }); await tab2.waitForTimeout(300);
  const newTab = await htmlLang(tab2);
  await switchTo(page, "en"); await tab2.waitForTimeout(500);
  const crossTab = await htmlLang(tab2);
  const navTab2 = await tab2.locator('[data-testid="nav-link-projects"]').innerText();
  log("AC-5", "persists across reload and new tab; cross-tab sync", afterReload.lang === "th" && newTab.lang === "th" && crossTab.lang === "en" && !THAI.test(navTab2), { afterReload, newTab, crossTab, navTab2 });
  await ctx.close();
  const bctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  await bctx.addInitScript(() => {
    const thrower = () => { throw new DOMException("blocked", "SecurityError"); };
    Storage.prototype.getItem = thrower; Storage.prototype.setItem = thrower;
  });
  const bp = await bctx.newPage(); const errs = [];
  bp.on("pageerror", (e) => errs.push(e.message));
  await bp.goto(NEW + "/practice", { waitUntil: "networkidle" });
  await switchTo(bp, "th");
  const l = await htmlLang(bp); const h1 = await bp.locator("h1").first().innerText();
  log("AC-5", "blocked storage: no error, switch works for the visit", errs.length === 0 && l.lang === "th" && THAI.test(h1), { errs, l, h1 });
  await bctx.close();
}

// ---------- AC-6 lang matches visible text (commit sampling + static scan)
{
  const scan = () => {
    const TH = /[฀-๿]/, LAT = /[A-Za-z]{2,}/;
    const out = { thaiNotTh: [], latinNotEn: [] };
    const html = document.documentElement.lang;
    const w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    let n;
    while ((n = w.nextNode())) {
      const t = n.textContent.trim(); if (!t) continue;
      const el = n.parentElement; if (!el || el.closest("script,style,noscript,[aria-hidden='true'],svg,.lang-switch")) continue;
      const cs = getComputedStyle(el); if (cs.display === "none" || cs.visibility === "hidden") continue;
      const lang = el.closest("[lang]")?.getAttribute("lang") || html;
      if (TH.test(t) && lang !== "th") out.thaiNotTh.push(t.slice(0, 40));
      else if (!TH.test(t) && LAT.test(t) && html === "th" && lang !== "en") out.latinNotEn.push(t.slice(0, 40));
    }
    return out;
  };
  const routes = ["/", "/about", "/projects", "/toolkit", "/practice", "/planner", "/insights/ld-career-roadmap", "/hr", "/contact", "/projects/product-knowledge-development-programme", "/this-page-does-not-exist"];
  const summary = {};
  for (const mode of ["en", "th"]) {
    const ctx = await ctxWith(mode); const page = await ctx.newPage();
    for (const r of routes) {
      await page.goto(NEW + r, { waitUntil: "networkidle" }); await page.waitForTimeout(200);
      const s = await page.evaluate(scan);
      summary[`${mode} ${r}`] = { thaiNotTh: s.thaiNotTh.length, latinNotEn: s.latinNotEn.length, samples: [...s.thaiNotTh.slice(0, 3), ...s.latinNotEn.slice(0, 3)] };
    }
    await ctx.close();
  }
  // baseline (EN only) for comparison of pre-existing issues
  const bctx = await ctxWith(null); const bp = await bctx.newPage(); const base = {};
  for (const r of routes) { await bp.goto(BASE + r, { waitUntil: "networkidle" }); const s = await bp.evaluate(scan); base[r] = s.thaiNotTh.length; }
  await bctx.close();
  const newIssues = Object.entries(summary).filter(([k, v]) => {
    const [mode, r] = k.split(" ");
    return mode === "en" ? v.thaiNotTh > base[r] : v.thaiNotTh + v.latinNotEn > 0;
  });
  log("AC-6", "static scan: Thai text has lang=th, English text in TH mode has lang=en (EN mode compared with baseline)", newIssues.length === 0, { newIssues: Object.fromEntries(newIssues), baselineThaiWithoutLang: base });
  fs.writeFileSync("/home/user/qa/ac6.json", JSON.stringify({ summary, base }, null, 1));

  // commit sampling on load with saved "th"
  const ctx = await ctxWith("th"); const page = await ctx.newPage();
  await page.addInitScript(() => {
    window.__samples = [];
    const sample = () => {
      const nav = document.querySelector('[data-testid="nav-link-projects"]');
      if (!nav) return;
      window.__samples.push({ lang: document.documentElement.lang, thai: /[฀-๿]/.test(nav.textContent) });
    };
    new MutationObserver(sample).observe(document, { subtree: true, childList: true, characterData: true, attributes: true, attributeFilter: ["lang"] });
  });
  await page.goto(NEW + "/practice", { waitUntil: "networkidle" });
  const samples = await page.evaluate(() => window.__samples);
  const mismatch = samples.filter((s) => (s.lang === "th") !== s.thai);
  // ช่วงเวลาสั้น ๆ ระหว่าง commit ข้อความไทย กับ layout effect ไม่มี paint คั่น; MutationObserver รวม batch ไว้ใน microtask เดียว
  log("AC-6", "commit sampling: html lang never 'th' while nav text is English (and vice versa)", mismatch.length === 0, { samples: samples.length, mismatch: mismatch.slice(0, 5), first: samples[0], last: samples[samples.length - 1] });
  await ctx.close();
}

// ---------- AC-7 zero hydration warnings/errors (production build)
{
  const bad = [];
  for (const mode of [null, "en", "th"]) {
    const ctx = await ctxWith(mode); const page = await ctx.newPage();
    page.on("console", (m) => { if ((m.type() === "error" || m.type() === "warning") && !/404 \(Not Found\)/.test(m.text())) bad.push(`${mode}: ${m.text().slice(0, 140)}`); });
    page.on("pageerror", (e) => bad.push(`${mode}: ${e.message.slice(0, 140)}`));
    for (const r of ["/", "/about", "/projects", "/toolkit", "/practice", "/planner", "/insights/ld-career-roadmap", "/hr", "/contact", "/projects/skincare-sales-development-initiative", "/x404"]) {
      await page.goto(NEW + r, { waitUntil: "networkidle" });
    }
    await ctx.close();
  }
  log("AC-7", "no hydration warnings or errors (prod build) for empty/en/th storage", bad.length === 0, bad.slice(0, 8));
}

// ---------- AC-9 header overflow/wrap at lg widths, both modes
{
  const rows = {};
  for (const w of [1024, 1152, 1280, 1440]) for (const mode of ["en", "th"]) {
    const ctx = await ctxWith(mode, { w }); const page = await ctx.newPage();
    await page.goto(NEW + "/practice", { waitUntil: "networkidle" }); await page.waitForTimeout(200);
    rows[`${w} ${mode}`] = await page.evaluate(() => {
      const nav = document.querySelector('nav[class*="lg:flex"]');
      const logo = document.querySelector('[data-testid="header-logo-link"]');
      const inner = nav.parentElement;
      const items = [...nav.children].map((c) => c.getBoundingClientRect());
      const tops = new Set(items.filter((r) => r.height > 0).map((r) => Math.round(r.top + r.height / 2)));
      const links = [...nav.querySelectorAll("a")].map((a) => a.getBoundingClientRect().height);
      return {
        navScroll: nav.scrollWidth - nav.clientWidth,
        innerScroll: inner.scrollWidth - inner.clientWidth,
        logoToNavGap: Math.round(nav.getBoundingClientRect().left - logo.getBoundingClientRect().right),
        navRight: Math.round(inner.getBoundingClientRect().right - parseFloat(getComputedStyle(inner).paddingRight) - nav.getBoundingClientRect().right),
        rows: tops.size, maxLinkH: Math.max(...links), gap: getComputedStyle(nav).columnGap, docOverflow: document.documentElement.scrollWidth - innerWidth,
      };
    });
    await ctx.close();
  }
  const over = Object.entries(rows).filter(([, v]) => v.navScroll > 0 || v.innerScroll > 0 || v.logoToNavGap < 1 || v.rows > 1 || v.maxLinkH > 40 || v.navRight < -1 || v.docOverflow > 0);
  log("AC-9", "header: no overflow or wrap at 1024/1152/1280/1440 in both modes", over.length === 0, { rows, over: over.map(([k]) => k) });
  fs.writeFileSync("/home/user/qa/ac9.json", JSON.stringify(rows, null, 1));
}

// ---------- AC-10 switcher a11y
{
  const out = {};
  for (const w of [1440, 390]) {
    const ctx = await ctxWith(null, { w }); const page = await ctx.newPage();
    await page.goto(NEW + "/", { waitUntil: "networkidle" });
    const id = w >= 1024 ? "lang-switch-desktop" : "lang-switch-mobile";
    out[w] = await page.evaluate((id) => {
      const g = document.querySelector(`[data-testid="${id}"]`);
      const bs = [...g.querySelectorAll("button")];
      return { role: g.getAttribute("role"), label: g.getAttribute("aria-label"), buttons: bs.map((b) => ({ t: b.textContent, visible: b.childNodes[0].textContent, lang: b.lang, label: b.getAttribute("aria-label") || b.querySelector(".sr-only")?.textContent.trim(), pressed: b.getAttribute("aria-pressed"), w: Math.round(b.getBoundingClientRect().width), h: Math.round(b.getBoundingClientRect().height) })) };
    }, id);
    // keyboard: focus TH button via Tab and press Enter
    await page.focus(`[data-testid="${id}-en"]`);
    await page.keyboard.press("Tab");
    const focused = await page.evaluate(() => ({ t: document.activeElement.childNodes[0].textContent, ring: getComputedStyle(document.activeElement).outlineStyle !== "none" }));
    await page.keyboard.press("Enter"); await page.waitForTimeout(200);
    const after = await page.evaluate((id) => ({ pressed: document.querySelector(`[data-testid="${id}-th"]`).getAttribute("aria-pressed"), live: document.querySelector(`[data-testid="${id}"] [aria-live]`).textContent, lang: document.documentElement.lang }), id);
    await page.keyboard.press("Shift+Tab"); await page.keyboard.press("Space"); await page.waitForTimeout(200);
    const back = await page.evaluate(() => document.documentElement.lang);
    out[w].keyboard = { focused, after, backWithSpace: back };
    await ctx.close();
  }
  const ok = Object.values(out).every((o) => o.role === "group" && o.buttons.every((b) => b.w >= 44 && b.h >= 44 && b.pressed !== null && b.label) && o.keyboard.focused.t === "TH" && o.keyboard.focused.ring && o.keyboard.after.pressed === "true" && o.keyboard.after.live && o.keyboard.backWithSpace === "en");
  log("AC-10", "switcher: 44px targets, focus ring, aria-pressed, keyboard, announcement", ok, out);
}

// ---------- AC-11 axe: no new violations vs baseline
{
  const routes = ["/", "/about", "/projects", "/toolkit", "/practice", "/planner", "/hr", "/contact", "/insights/ld-career-roadmap", "/projects/skincare-sales-development-initiative"];
  const run = async (base, mode, w) => {
    const ctx = await ctxWith(mode, { w }); const page = await ctx.newPage(); const set = {};
    for (const r of routes) {
      await page.goto(base + r, { waitUntil: "networkidle" }); await page.waitForTimeout(200);
      // AC-11 measures settled contrast. RI-06 separately samples motion.
      // Keep the existing startup window, then wait for finite animations
      // (including delays) to finish on both baseline and candidate.
      await page.waitForFunction(() => document.getAnimations().every(anim => {
        if (!anim.pending && anim.playState !== "running") return true;
        return anim.effect?.getComputedTiming().endTime === Infinity;
      }), undefined, { polling: "raf", timeout: 10000 });
      const a = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"]).analyze();
      for (const v of a.violations) set[`${r}@${w} ${v.id}`] = v.nodes.length;
    }
    await ctx.close(); return set;
  };
  const res = {};
  for (const w of [1440, 390]) {
    const b = await run(BASE, null, w), en = await run(NEW, null, w), th = await run(NEW, "th", w);
    res[w] = { base: b, en, th,
      newEn: Object.keys(en).filter((k) => !(k in b) || en[k] > b[k]),
      newTh: Object.keys(th).filter((k) => !(k in b) || th[k] > b[k]) };
  }
  const ok = Object.values(res).every((r) => r.newEn.length === 0 && r.newTh.length === 0);
  log("AC-11", "axe: no new violations vs baseline (EN and TH, 1440 + 390)", ok, Object.fromEntries(Object.entries(res).map(([w, r]) => [w, { newEn: r.newEn, newTh: r.newTh, baselineCount: Object.keys(r.base).length }])));
  fs.writeFileSync("/home/user/qa/axe.json", JSON.stringify(res, null, 1));
}

// ---------- AC-14 PDFs same URL + hash
{
  const urls = ["/resume.pdf", "/work-samples/skincare-30-minute-lesson-plan-v3.pdf", "/work-samples/skincare-floor-coaching-guide-v3.pdf"];
  const rows = [];
  for (const u of urls) {
    const h = async (b) => { const r = await fetch(b + u); return { s: r.status, h: crypto.createHash("sha256").update(Buffer.from(await r.arrayBuffer())).digest("hex").slice(0, 16) }; };
    const a = await h(BASE), n = await h(NEW); rows.push({ u, base: a, new: n, same: a.s === 200 && a.h === n.h && n.s === 200 });
  }
  log("AC-14", "PDFs/CV same URLs and same file hashes", rows.every((r) => r.same), rows);
}

// ---------- AC-15 font loading
{
  const res = {};
  for (const mode of [null, "th"]) {
    const ctx = await ctxWith(mode); const page = await ctx.newPage(); const fonts = new Set();
    page.on("request", (r) => { if (/\.(woff2?|ttf|otf)(\?|$)/.test(r.url())) fonts.add(r.url().split("/").pop()); });
    for (const r of ["/", "/toolkit", "/practice", "/about", "/insights/ld-career-roadmap"]) await page.goto(NEW + r, { waitUntil: "networkidle" });
    res[mode || "en"] = [...fonts];
    await ctx.close();
  }
  log("AC-15", "EN loads no Thai font; TH loads at most 2 Thai woff2", res.en.length === 0 && res.th.length > 0 && res.th.length <= 2, res);
}

// ---------- AC-17 assessment logic unchanged (practice, planner, roadmap) vs baseline
{
  const practiceRun = async (base, mode) => {
    const ctx = await ctxWith(mode); const page = await ctx.newPage(); const out = [];
    await page.goto(base + "/practice", { waitUntil: "networkidle" });
    const n = await page.locator("main ul li button").count();
    for (let s = 0; s < n; s++) for (const pick of [0, 1, 2]) {
      await page.goto(base + "/practice", { waitUntil: "networkidle" });
      await page.locator("main ul li button").nth(s).click();
      await page.locator("section button").nth(1).click(); // begin
      for (let i = 0; i < 12; i++) {
        if (await page.locator("main ul li button").count() === 0) break;
        const opts = page.locator("main section > ul li button");
        if (await opts.count() !== 3) break;
        await opts.nth(pick).click();
        await page.locator("section div[aria-live] button").click();
        await page.waitForTimeout(30);
      }
      const t = await page.locator("main section").innerText();
      out.push(`${s}/${pick}: ${(t.match(/\d\.\d \/ 3/g) || []).join(",")}`);
    }
    await ctx.close(); return out;
  };
  const pBase = await practiceRun(BASE, null), pEn = await practiceRun(NEW, null), pTh = await practiceRun(NEW, "th");
  const plannerRun = async (base, mode) => {
    const ctx = await ctxWith(mode); const page = await ctx.newPage(); const out = [];
    for (const [ratings, target] of [[[1, 2, 3, 4, 5], 4], [[3, 3, 3, 3, 3], 5], [[5, 5, 5, 5, 5], 3], [[2, 4, 1, 5, 3], 4]]) {
      await page.goto(base + "/planner", { waitUntil: "networkidle" });
      const g = page.locator('[role="radiogroup"]');
      for (let i = 0; i < 5; i++) await g.nth(i).locator('[role="radio"]').nth(ratings[i] - 1).click();
      await page.selectOption("select", String(target));
      const raw = await page.locator('[data-testid="planner-result"]').innerText();
      const t = raw.replace(/เป้าหมาย/g, "target").replace(/ช่องว่าง/g, "gap").replace(/ถึงtarget/g, "on target");
      const step = await page.locator('[data-testid="planner-result"] a').last().getAttribute("href").catch(() => "-");
      out.push([(t.match(/\d \/ target \d(?: · gap \d| · on target)/g) || []).join(","), (t.match(/\(gap \d\)/) || ["none"])[0], (t.match(/(Toolkit|Practice tool)[^→]*/) || ["-"])[0].trim(), step].join(" | "));
    }
    await ctx.close(); return out;
  };
  const plBase = await plannerRun(BASE, null), plEn = await plannerRun(NEW, null), plTh = await plannerRun(NEW, "th");
  const roadmapRun = async (base, mode) => {
    const ctx = await ctxWith(mode); const page = await ctx.newPage();
    await page.goto(base + "/insights/ld-career-roadmap", { waitUntil: "networkidle" });
    const tabs = page.locator('[role="tab"]'); const out = [];
    const tc = await tabs.count();
    for (let t = 0; t < tc; t++) {
      await tabs.nth(t).click(); await page.waitForTimeout(100);
      const radios = page.locator('main [role="radio"]');
      const rc = await radios.count();
      for (let i = 0; i < rc; i += 3) await radios.nth(i).click().catch(() => {});
      out.push(`tab${t}: ` + (await page.locator("main").innerText()).replace(/\s+/g, " ").match(/\d+(\.\d+)?/g)?.join(",").slice(0, 400));
    }
    await ctx.close(); return out;
  };
  const rBase = await roadmapRun(BASE, null), rEn = await roadmapRun(NEW, null), rTh = await roadmapRun(NEW, "th");
  const eq = (a, b) => JSON.stringify(a) === JSON.stringify(b);
  log("AC-17", "practice: scripted runs give identical scores EN/TH/baseline", eq(pBase, pEn) && eq(pEn, pTh) && pBase.every((x) => /\d/.test(x)), { runs: pBase.length, sample: pBase.slice(0, 3), diffEn: pBase.filter((x, i) => x !== pEn[i]), diffTh: pBase.filter((x, i) => x !== pTh[i]) });
  log("AC-17", "planner: fixed ratings give identical gaps and next step EN/TH/baseline", eq(plBase, plEn) && eq(plEn.map((x) => { const a = x.split(" | "); return [a[0], a[1], a[3]].join(); }), plTh.map((x) => { const a = x.split(" | "); return [a[0], a[1], a[3]].join(); })), { plBase, plEn, plTh });
  const enCheck = rBase.map((bx, i) => {
    const bn = bx.split(": ")[1].split(","), en = rEn[i].split(": ")[1].split(",");
    const m = {}; for (const x of bn) m[x] = (m[x] || 0) + 1; const extra = [];
    for (const x of en) { if (m[x]) m[x]--; else extra.push(x); }
    const missing = Object.entries(m).filter(([, v]) => v > 0).map(([k]) => k);
    const greg = new Set(bn.filter((x) => +x > 2400 && +x < 2700).map((x) => String(+x - 543)));
    return { tab: i, missing, extra, ok: missing.length === 0 && extra.every((x) => greg.has(x)) };
  });
  log("AC-17", "roadmap: TH identical to baseline; EN keeps every baseline number, extras only Gregorian years (OD-4)", eq(rBase, rTh) && enCheck.every((x) => x.ok), { tabs: rBase.length, diffTh: rBase.filter((x, i) => x !== rTh[i]).slice(0, 2), enCheck });
  fs.writeFileSync("/home/user/qa/ac17.json", JSON.stringify({ pBase, pEn, pTh, plBase, plEn, plTh, rBase, rEn, rTh }, null, 1));
}

fs.writeFileSync(OUT, JSON.stringify(results, null, 1));
console.log(`\n${results.filter((r) => r.ok).length}/${results.length} passed`);
await browser.close();
