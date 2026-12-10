import { chromium } from "playwright-core";
import { PNG } from "pngjs"; import pixelmatch from "pixelmatch"; import fs from "node:fs";
const b = await chromium.launch({ executablePath: "/usr/bin/google-chrome", args: ["--no-sandbox"] });
const out = [];
for (const w of [390, 800, 1024, 1440]) {
  const shot = async (base, clickEnglish) => {
    const c = await b.newContext({ viewport: { width: w, height: 900 }, reducedMotion: "reduce" }); const p = await c.newPage();
    await p.goto(base + "/practice", { waitUntil: "networkidle" });
    await p.addStyleTag({ content: "*,*::before,*::after{animation:none!important;transition:none!important}" });
    let box = null;
    if (clickEnglish) { const t = p.locator("main button", { hasText: "English" }); box = await t.boundingBox(); await t.click(); await p.waitForTimeout(300); }
    const text = await p.locator("main").innerText();
    const buf = await p.screenshot({ fullPage: true });
    await c.close(); return { text, png: PNG.sync.read(buf), box };
  };
  const base = await shot("http://localhost:3001", true), neu = await shot("http://localhost:3002", false);
  // E2: toggle text "ไทย" (baseline after click) removed
  const bt = base.text.replace(/\nไทย\n/, "\n").replace(/ไทย\n/, ""); 
  const norm = (t) => t.replace(/\s+/g, " ").trim();
  let px = "h";
  if (base.png.height === neu.png.height) {
    const W = base.png.width, H = base.png.height;
    for (const img of [base.png, neu.png]) {
      const mask = (x0, y0, x1, y1) => { for (let y = Math.max(0, y0); y < Math.min(H, y1); y++) for (let x = Math.max(0, x0); x < Math.min(W, x1); x++) { const i = (y * W + x) * 4; img.data[i] = img.data[i + 1] = img.data[i + 2] = 0; } };
      mask(0, 0, W, w >= 640 ? 80 : 64); // E1 header
      const bx = base.box; mask(Math.floor(bx.x) - 4, Math.floor(bx.y) - 4, Math.ceil(bx.x + bx.width) + 4, Math.ceil(bx.y + bx.height) + 4); // E2 toggle
    }
    px = +(100 * pixelmatch(base.png.data, neu.png.data, null, W, H, { threshold: 0.1 }) / (W * H)).toFixed(3);
  }
  out.push({ w, textSame: norm(bt) === norm(neu.text), px, baseH: base.png.height, newH: neu.png.height, ...(norm(bt) === norm(neu.text) ? {} : { b: norm(bt).slice(0, 120), n: norm(neu.text).slice(0, 120) }) });
}
console.log(JSON.stringify(out, null, 1)); fs.writeFileSync("/home/user/qa/ac1-practice.json", JSON.stringify(out, null, 1));
await b.close();
