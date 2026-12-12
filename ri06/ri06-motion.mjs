// RI-06: color-contrast บนหน้า Home ระหว่างแอนิเมชันเข้า ที่ 100–2500ms, baseline vs ใหม่ (EN/TH), 1440 + 390, 3 รอบ
import { chromium } from "playwright-core";
import AxeBuilder from "@axe-core/playwright";
import fs from "node:fs";
const b = await chromium.launch({ executablePath: "/usr/bin/google-chrome", args: ["--no-sandbox"] });
const out = [];
for (const w of [1440, 390]) for (const [base, mode, tag] of [["http://localhost:3001", null, "base"], ["http://localhost:3002", "en", "en"], ["http://localhost:3002", "th", "th"]]) for (const t of [100, 200, 400, 800, 1500, 2500]) for (let run = 0; run < 3; run++) {
  const c = await b.newContext({ viewport: { width: w, height: 900 } });
  if (mode) await c.addInitScript((l) => localStorage.setItem("tw-lang", l), mode);
  const p = await c.newPage();
  await p.goto(base + "/", { waitUntil: "networkidle" }); await p.waitForTimeout(t);
  const a = await new AxeBuilder({ page: p }).withRules(["color-contrast"]).analyze();
  const nodes = a.violations.flatMap((v) => v.nodes.map((n) => ({ target: n.target.join(" "), ratio: n.any[0]?.data?.contrastRatio, fg: n.any[0]?.data?.fgColor, bg: n.any[0]?.data?.bgColor, text: n.html.replace(/<[^>]+>/g, "").slice(0, 50) })));
  out.push({ w, tag, t, run, n: nodes.length, nodes });
  await c.close();
}
await b.close();
fs.writeFileSync("/home/user/qa/ri06-motion.json", JSON.stringify(out, null, 1));
const agg = {};
for (const r of out) { const k = `${r.w} ${r.tag} ${r.t}ms`; (agg[k] ||= []).push(r.n); }
for (const [k, v] of Object.entries(agg)) console.log(k, v.join(","));
const uniq = {}; for (const r of out) for (const n of r.nodes) { const k = `${r.tag}|${n.text}|${n.fg}/${n.bg}|${n.ratio}`; uniq[k] = (uniq[k] || 0) + 1; }
console.log("--- distinct failing nodes (tag|text|fg/bg|ratio: count)"); for (const [k, v] of Object.entries(uniq)) console.log(k, v);
