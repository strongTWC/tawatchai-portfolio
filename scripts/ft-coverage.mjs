// FT03 G1/AC-6 runtime scan (TH mode): every route × 1440/390
// - text node ที่เป็นอังกฤษล้วน (ไม่มีอักษรไทย) และไม่อยู่ใต้ lang="en" = fallback/unmarked
// - Thai text อยู่ใต้ lang="en" = ผิด
// - aria-label / alt / placeholder / title ที่เป็นอังกฤษล้วน
// usage: node ft-coverage.mjs BASE OUT
import { chromium } from "playwright-core"; import fs from "node:fs";
import { ROUTES } from "./routes.mjs";
const [BASE = "http://localhost:3002", OUT = "/home/user/qa/ft-coverage.json"] = process.argv.slice(2);
const b = await chromium.launch({ executablePath: "/usr/bin/google-chrome", args: ["--no-sandbox"] });
const res = {};
for (const w of [1440, 390]) {
  const ctx = await b.newContext({ viewport: { width: w, height: 900 }, reducedMotion: "reduce" });
  await ctx.addInitScript(() => localStorage.setItem("tw-lang", "th"));
  const p = await ctx.newPage();
  for (const r of ROUTES) {
    await p.goto(BASE + r, { waitUntil: "networkidle" });
    await p.waitForTimeout(300);
    res[`${r}@${w}`] = await p.evaluate(() => {
      const TH = /[฀-๿]/, LAT = /[A-Za-z]{2,}/;
      const langOf = (el) => el.closest("[lang]")?.getAttribute("lang");
      const visible = (el) => { const s = getComputedStyle(el); return s.display !== "none" && s.visibility !== "hidden"; };
      const unmarkedEn = [], thInEn = [];
      let thaiNodes = 0;
      const w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT); let n;
      while ((n = w.nextNode())) {
        const t = n.textContent.trim(); if (!t) continue;
        const el = n.parentElement; if (!el || el.closest("script,style,noscript,svg[aria-hidden],[aria-hidden=true] svg")) continue;
        if (el.closest(".lang-switch")) continue;
        const l = langOf(el);
        if (TH.test(t)) { thaiNodes++; if (l === "en") thInEn.push(t.slice(0, 60)); }
        else if (LAT.test(t) && l !== "en") unmarkedEn.push(t.slice(0, 60));
      }
      const attrs = [];
      for (const el of document.querySelectorAll("[aria-label],img[alt],[placeholder],[title]")) {
        if (el.closest(".lang-switch")) continue;
        for (const a of ["aria-label", "alt", "placeholder", "title"]) {
          const v = el.getAttribute(a); if (!v || !LAT.test(v) || TH.test(v)) continue;
          if (langOf(el) === "en") continue;
          attrs.push(`${a}: ${v.slice(0, 60)}`);
        }
      }
      return { htmlLang: document.documentElement.lang, mainLang: document.querySelector("main")?.getAttribute("lang") ?? null, thaiNodes, unmarkedEn: [...new Set(unmarkedEn)], thInEn: [...new Set(thInEn)], attrs: [...new Set(attrs)] };
    });
  }
  await ctx.close();
}
await b.close();
fs.writeFileSync(OUT, JSON.stringify(res, null, 1));
const all = (k) => [...new Set(Object.values(res).flatMap((v) => v[k]))];
console.log("routes", Object.keys(res).length, "mainLang set:", Object.entries(res).filter(([, v]) => v.mainLang).length);
console.log("unique unmarked EN text:", all("unmarkedEn").length); console.log(all("unmarkedEn").join(" | "));
console.log("unique Thai under lang=en:", all("thInEn").length); console.log(all("thInEn").join(" | "));
console.log("unique EN attrs:", all("attrs").length); console.log(all("attrs").join(" | "));
