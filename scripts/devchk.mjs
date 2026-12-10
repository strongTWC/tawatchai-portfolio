import { chromium } from "playwright-core";
const b = await chromium.launch({ executablePath: "/usr/bin/google-chrome", args: ["--no-sandbox"] });
const bad = [];
for (const mode of [null, "en", "th"]) {
  const c = await b.newContext(); if (mode) await c.addInitScript((l) => localStorage.setItem("tw-lang", l), mode);
  const p = await c.newPage();
  p.on("console", (m) => { const t = m.text(); if ((m.type() === "error" || (m.type() === "warning" && !t.includes("[i18n] missing Thai"))) && !/Download the React DevTools|404 \(Not Found\)|\[HMR\]|\[Fast Refresh\]/.test(t)) bad.push(`${mode}: ${m.type()} ${t.slice(0, 160)}`); });
  p.on("pageerror", (e) => bad.push(`${mode}: ${e.message.slice(0, 160)}`));
  for (const r of ["/", "/practice", "/toolkit", "/planner", "/about", "/projects/skincare-sales-development-initiative", "/x404"]) await p.goto("http://localhost:3003" + r, { waitUntil: "networkidle", timeout: 120000 });
  await c.close();
}
console.log(bad.length ? bad.join("\n") : "DEV: no hydration warnings/errors"); await b.close();
