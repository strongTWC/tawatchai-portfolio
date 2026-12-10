// BL03 Phase 1 translation coverage (AC-12 P1 chrome = 100%) + approval breakdown
// usage: node --experimental-strip-types coverage.mjs REPO_DIR [NEW_BASE]
import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";

const REPO = process.argv[2];
const BASE = process.argv[3] || "http://localhost:3002";
const imp = (p) => import(pathToFileURL(path.join(REPO, p)).href);
const report = { static: {}, runtime: {}, approvals: {} };
const fail = [];

// ---------- 1) dictionaries
const { ui } = await imp("src/i18n/ui.ts");
const labels = await imp("src/i18n/labels.ts");
const flat = (obj, pre = "") => Object.entries(obj).flatMap(([k, v]) => (typeof v.en === "string" ? [[pre + k, v]] : flat(v, pre + k + ".")));
const uiEntries = flat(ui);
const labelEntries = [
  ...Object.entries(labels.projectTypeLabel).map(([k, v]) => ["projectType." + k, v]),
  ...Object.entries(labels.validationLabel).map(([k, v]) => ["validation." + k, v]),
  ...Object.entries(labels.contentLabel).map(([k, v]) => ["content." + k, v]),
];
const cover = (entries) => {
  const missing = entries.filter(([, v]) => !v.th || !v.th.trim()).map(([k]) => k);
  return { total: entries.length, withThai: entries.length - missing.length, missing };
};
report.static.uiDictionary = cover(uiEntries.filter(([k]) => k !== "notFound.titleB"));
report.static.labelMaps = cover(labelEntries);
for (const [k, v] of [...uiEntries, ...labelEntries]) report.approvals[v.approval] = (report.approvals[v.approval] || 0) + 1;
report.draftKeys = uiEntries.filter(([, v]) => v.approval === "D8").map(([k, v]) => ({ key: k, en: v.en, th: v.th }));

// approved V1 table must match exactly (owner approval 2026-12-10)
const V1 = {
  "Historical Experience": "ประสบการณ์การทำงานจริง", "Proposed Framework": "กรอบการทำงานที่นำเสนอ",
  "Sandbox-Tested Prototype": "ต้นแบบที่ผ่านการทดสอบในสภาพแวดล้อมจำลอง", "Tested Manual Workflow": "กระบวนการทำงานแบบ Manual ที่ผ่านการทดสอบ",
  "Prototype in Development": "ต้นแบบที่อยู่ระหว่างการพัฒนา", "Development Preview": "ตัวอย่างระบบระหว่างการพัฒนา",
  "Used in practice": "เคยนำไปใช้ในการปฏิบัติงาน", "Illustrative example": "ตัวอย่างเพื่อประกอบความเข้าใจ", "How it works": "วิธีการทำงาน",
  "Illustrative practice": "แบบฝึกหัดจำลอง", "Not a validated test": "ไม่ใช่แบบทดสอบที่ผ่านการตรวจสอบความตรง", "Illustrative template": "เทมเพลตตัวอย่าง",
  "Fictional brand": "แบรนด์สมมติ", "Not a real record": "ไม่ใช่บันทึกข้อมูลจริง",
  // N7
  "Illustrative": "ตัวอย่างประกอบ", "From practice": "จากประสบการณ์ปฏิบัติงาน", "Portfolio Demonstration": "ตัวอย่างผลงานสำหรับ Portfolio",
  "Internally Reviewed Learning Design": "งานออกแบบการเรียนรู้ที่ผ่านการตรวจทานภายใน",
};
const termMismatch = labelEntries.filter(([, v]) => V1[v.en] !== v.th).map(([k, v]) => `${k}: ${v.th} ≠ ${V1[v.en]}`);
const termMissing = Object.keys(V1).filter((en) => !labelEntries.some(([, v]) => v.en === en));
report.static.approvedTermsExact = { checked: Object.keys(V1).length, mismatch: termMismatch, missingFromMaps: termMissing };
const N5 = { projects: "ผลงาน", toolkit: "ชุดเครื่องมือ", practice: "ทดลองฝึก", about: "เกี่ยวกับฉัน", contact: "ติดต่อ", hr: "สำหรับ HR · 30 วิ" };
// P1-R01: the 7 owner-approved copy changes (PR #67 revision, 2026-12-10) must match exactly
const T7 = { "header.tagline": "ธุรกิจค้าปลีกลักชัวรีและการพัฒนาการเรียนรู้", "skipLink": "ข้ามไปยังเนื้อหาหลัก", "footer.nav": "เมนูส่วนท้าย",
  "footer.tagline": "ธุรกิจค้าปลีกลักชัวรีและการพัฒนาการเรียนรู้ — พัฒนาความรู้ด้านผลิตภัณฑ์ ทักษะการโค้ช และการสร้างความสัมพันธ์ระยะยาวกับลูกค้า (Clienteling) สำหรับทีมแบรนด์ลักชัวรี",
  "notFound.titleA": "ไม่พบ", "notFound.titleEm": "หน้าที่คุณต้องการ", "notFound.titleB": "" };
const uiMap = Object.fromEntries(uiEntries);
report.static.approvedCopyExact = { checked: 7, mismatch: Object.entries(T7).filter(([k, th]) => !uiMap[k] || uiMap[k].th !== th).map(([k]) => k) };
report.static.noDraftLeft = uiEntries.filter(([, v]) => v.approval === "draft").map(([k]) => k);
report.static.n5Exact = Object.entries(N5).filter(([k, th]) => ui.nav[k].th !== th).map(([k]) => k);

// enum keys covered exactly (label maps keyed by every enum value, nothing extra)
const unionOf = (file, name) => {
  const src = fs.readFileSync(path.join(REPO, file), "utf8");
  const m = src.match(new RegExp(`export type ${name} =([\\s\\S]*?);`));
  return [...m[1].matchAll(/"([^"]+)"/g)].map((x) => x[1]).sort();
};
const pt = unionOf("src/types/project.ts", "ProjectType"), vs = unionOf("src/data/hr-evidence.ts", "ValidationStatus");
report.static.enumKeys = {
  projectType: JSON.stringify(pt) === JSON.stringify(Object.keys(labels.projectTypeLabel).sort()),
  validation: JSON.stringify(vs) === JSON.stringify(Object.keys(labels.validationLabel).sort()),
};

// ---------- 2) practice: COPY th/en keys + scenarios Localized complete, numbers equal
const prac = fs.readFileSync(path.join(REPO, "src/app/practice/page.tsx"), "utf8");
const block = (lang) => prac.match(new RegExp(`\\n  ${lang}: \\{([\\s\\S]*?)\\n  \\},`))[1];
const keys = (b) => [...b.matchAll(/\n    (\w+):/g)].map((m) => m[1]);
const thK = keys(block("th")), enK = keys(block("en"));
report.static.practiceCopy = { th: thK.length, en: enK.length, onlyEn: enK.filter((k) => !thK.includes(k)), onlyTh: thK.filter((k) => !enK.includes(k)) };
const { scenarios } = await imp("src/data/scenarios.ts");
let locs = 0; const badLoc = []; const numDiff = [];
// ภาษาอังกฤษบางประโยคเขียนตัวเลขเป็นคำ ("two weeks" = "2 สัปดาห์") จึงแปลงคำเป็นเลขก่อนเทียบ
const WORDS = { one: 1, two: 2, three: 3, four: 4, five: 5, six: 6, seven: 7, eight: 8, nine: 9, ten: 10 };
const norm = (s) => s.replace(/\b(one|two|three|four|five|six|seven|eight|nine|ten)\b/gi, (w) => WORDS[w.toLowerCase()]).replace(/\ba (month|week|year|day)\b/gi, "1 $1");
const nums = (s) => (norm(s).match(/\d+/g) || []).sort().join(",");
const walk = (o, p) => {
  if (o && typeof o === "object") {
    if ("th" in o && "en" in o && typeof o.th === "string") {
      locs++;
      if (!o.th.trim() || !o.en.trim()) badLoc.push(p);
      if (nums(o.th) !== nums(o.en)) numDiff.push(`${p}: en[${nums(o.en)}] th[${nums(o.th)}]`);
      return;
    }
    for (const [k, v] of Object.entries(o)) walk(v, `${p}.${k}`);
  }
};
walk(scenarios, "scenarios");
// ตรวจด้วยตาแล้ว: "This one" (สรรพนาม) และ "a day" ไม่ใช่ตัวเลขในเนื้อหา ความหมายตรงกัน
const REVIEWED_FALSE_POSITIVES = ["scenarios.0.nodes.1.options.1.text", "scenarios.1.nodes.2.options.2.text"];
const reviewed = numDiff.filter((d) => REVIEWED_FALSE_POSITIVES.includes(d.split(":")[0]));
numDiff.splice(0, numDiff.length, ...numDiff.filter((d) => !REVIEWED_FALSE_POSITIVES.includes(d.split(":")[0])));
report.static.scenarios = { localizedStrings: locs, incomplete: badLoc, numberMismatchEnTh: numDiff, reviewedFalsePositives: reviewed };

// ---------- 3) already-bilingual pairs used in TH mode (th must be non-empty)
const pairFiles = {
  "src/app/toolkit/page.tsx": /\bth: "([^"]*)"|purposeTh: "([^"]*)"/g,
  "src/components/sections/case-stepper.tsx": /\bth: "([^"]*)"/g,
  "src/app/planner/page.tsx": /\bth: "([^"]*)"/g,
  "src/components/sections/assessment-forms-showcase.tsx": /titleTh: "([^"]*)"/g,
  "src/data/about-content.ts": /\bth: "([^"]*)"/g,
};
report.static.bilingualPairs = Object.fromEntries(Object.entries(pairFiles).map(([f, re]) => {
  const vals = [...fs.readFileSync(path.join(REPO, f), "utf8").matchAll(re)].map((m) => m[1] ?? m[2]);
  return [f, { pairs: vals.length, emptyThai: vals.filter((v) => !v.trim()).length }];
}));

// ---------- 4) runtime: chrome (header, mobile menu, footer, skip link, 404) has no English fallback in TH mode
const { chromium } = await import("playwright-core");
const browser = await chromium.launch({ executablePath: "/usr/bin/google-chrome", args: ["--no-sandbox"] });
const chromeScan = () => {
  const TH = /[฀-๿]/, LAT = /[A-Za-z]{2,}/;
  const roots = [document.querySelector("header"), document.querySelector('[data-testid="mobile-menu-overlay"]'), document.querySelector("footer")].filter(Boolean);
  const fallbacks = []; let thaiNodes = 0;
  for (const root of roots) {
    const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT); let n;
    while ((n = w.nextNode())) {
      const t = n.textContent.trim(); if (!t) continue;
      const el = n.parentElement; if (el.closest(".lang-switch,.sr-only")) continue;
      const lang = el.closest("[lang]")?.getAttribute("lang");
      if (TH.test(t)) thaiNodes++;
      else if (LAT.test(t) && lang !== "en") fallbacks.push(t.slice(0, 50));
    }
  }
  const aria = [...document.querySelectorAll("header [aria-label], footer [aria-label], header ~ div [aria-label]")]
    .filter((e) => !e.closest(".lang-switch")).map((e) => e.getAttribute("aria-label")).filter((a) => !/[฀-๿]/.test(a));
  return { thaiNodes, fallbacks, ariaNotThai: aria };
};
const rt = {};
for (const w of [1440, 390]) {
  const ctx = await browser.newContext({ viewport: { width: w, height: 900 } });
  await ctx.addInitScript(() => localStorage.setItem("tw-lang", "th"));
  const page = await ctx.newPage(); const warns = new Set();
  page.on("console", (m) => { if (m.text().includes("[i18n] missing Thai")) warns.add(m.text()); });
  for (const r of ["/", "/practice", "/toolkit", "/x404"]) {
    await page.goto(BASE + r, { waitUntil: "networkidle" }); await page.waitForTimeout(200);
    if (w === 390) { await page.click('[data-testid="mobile-menu-toggle"]'); await page.waitForTimeout(500); }
    rt[`${r}@${w}`] = await page.evaluate(chromeScan);
    // skip link
    rt[`${r}@${w}`].skipLink = await page.evaluate(() => document.querySelector('a[href="#main"]').textContent);
  }
  // practice page full Thai: no Latin text outside lang=en spans
  await page.goto(BASE + "/practice", { waitUntil: "networkidle" });
  rt[`practice-library@${w}`] = await page.evaluate(() => {
    const out = []; const w2 = document.createTreeWalker(document.querySelector("main"), NodeFilter.SHOW_TEXT); let n;
    while ((n = w2.nextNode())) { const t = n.textContent.trim(); if (t && !/[฀-๿]/.test(t) && /[A-Za-z]{2,}/.test(t) && n.parentElement.closest("[lang]")?.getAttribute("lang") !== "en") out.push(t.slice(0, 40)); }
    return { latinNotMarked: out };
  });
  await ctx.close();
}
report.runtime = rt;
await browser.close();

// ---------- verdict for AC-12 (P1 chrome 100%)
const chromeFallbacks = Object.entries(rt).filter(([k]) => !k.startsWith("practice")).flatMap(([k, v]) => v.fallbacks.map((f) => `${k}: ${f}`));
const chromeAria = Object.entries(rt).filter(([k]) => !k.startsWith("practice")).flatMap(([k, v]) => v.ariaNotThai.map((f) => `${k}: aria ${f}`));
const checks = {
  "UI dictionary 100% Thai": report.static.uiDictionary.missing.length === 0,
  "label maps 100% Thai": report.static.labelMaps.missing.length === 0,
  "approved terms (N7 + V1) exact": termMismatch.length === 0 && termMissing.length === 0,
  "N5 nav exact": report.static.n5Exact.length === 0,
  "label map keys = enum values": report.static.enumKeys.projectType && report.static.enumKeys.validation,
  "practice COPY th/en keys match": report.static.practiceCopy.onlyEn.length === 0 && report.static.practiceCopy.onlyTh.length === 0,
  "scenarios complete + numbers equal": badLoc.length === 0 && numDiff.length === 0,
  "bilingual pairs non-empty": Object.values(report.static.bilingualPairs).every((v) => v.emptyThai === 0),
  "runtime chrome: 0 English fallbacks in TH": chromeFallbacks.length === 0,
  "runtime chrome: aria labels Thai in TH": chromeAria.length === 0,
  "runtime practice: no unmarked English in TH": Object.entries(rt).filter(([k]) => k.startsWith("practice")).every(([, v]) => v.latinNotMarked.length === 0),
};
report.verdict = checks; report.chromeFallbacks = chromeFallbacks; report.chromeAria = chromeAria;
fs.writeFileSync("/home/user/qa/coverage.json", JSON.stringify(report, null, 1));
for (const [k, v] of Object.entries(checks)) console.log(`${v ? "PASS" : "FAIL"} | ${k}`);
console.log("approvals:", JSON.stringify(report.approvals));
console.log("ui:", JSON.stringify(report.static.uiDictionary), "labels:", JSON.stringify(report.static.labelMaps));
console.log("scenarios:", JSON.stringify(report.static.scenarios).slice(0, 300));
console.log("fallbacks:", chromeFallbacks.slice(0, 10), chromeAria.slice(0, 10));
console.log("practice:", JSON.stringify(Object.fromEntries(Object.entries(rt).filter(([k]) => k.startsWith("practice")))));
