import { chromium } from "playwright-core";
import AxeBuilder from "@axe-core/playwright";
const b = await chromium.launch({ executablePath: "/usr/bin/google-chrome", args: ["--no-sandbox"] });
for (const [base, mode] of [["http://localhost:3001", null], ["http://localhost:3002", null], ["http://localhost:3002", "th"]]) {
  const res = [];
  for (let i = 0; i < 3; i++) {
    const c = await b.newContext({ viewport: { width: 390, height: 900 }, reducedMotion: "reduce" });
    if (mode) await c.addInitScript((l) => localStorage.setItem("tw-lang", l), mode);
    const p = await c.newPage(); await p.goto(base + "/", { waitUntil: "networkidle" }); await p.waitForTimeout(i === 0 ? 200 : 2500);
    const a = await new AxeBuilder({ page: p }).withRules(["color-contrast"]).analyze();
    res.push(`${i === 0 ? "200ms" : "2500ms"}:${a.violations.reduce((s, v) => s + v.nodes.length, 0)}`);
    await c.close();
  }
  console.log(base, mode || "en", res.join(" "));
}
await b.close();
