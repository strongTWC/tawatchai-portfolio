// AC-1: EN mode parity vs baseline. Text diff + pixel diff with masks for E1 (switcher) / E2 (practice toggle) / E4 (header at lg).
import fs from "node:fs";
import { PNG } from "pngjs";
import pixelmatch from "pixelmatch";

const B = "/home/user/qa/base", N = "/home/user/qa/new-en";
const bt = JSON.parse(fs.readFileSync(`${B}/text.json`)), nt = JSON.parse(fs.readFileSync(`${N}/text.json`));
const rows = [];
// ข้อความที่เพิ่มโดย E1 (ตัวสลับ) ใน innerText: "EN\nTH" (+ sr-only ไม่อยู่ใน innerText)
const stripE1 = (t) => t.replace(/\nEN\n\nTH\n/g, "\n").replace(/\nEN\nTH\n/g, "\n").replace(/^EN\n\nTH\n/m, "").replace(/\n?EN\s*\n\s*TH(\n|$)/g, "\n");
for (const key of Object.keys(bt)) {
  const [route, w] = key.split("@");
  let b = bt[key], n = nt[key];
  let note = "";
  if (route === "/practice") {
    // E2 + E3: baseline เริ่มเป็นไทย เทียบกับข้อความภาษาอังกฤษของ baseline ใน capture แยก (ac1-practice)
    note = "compared separately (E2/E3)";
  }
  const nb = stripE1(n), bb = b;
  const norm = (t) => t.replace(/\s+/g, " ").trim();
  const e1 = (t) => t.replace(/ EN English TH ภาษาไทย /g, " ");
  const textSame = e1(norm(nb)) === norm(bb);
  // pixel
  const name = (route === "/" ? "home" : route.slice(1).replace(/\//g, "_")) + `-${w}.png`;
  const pb = PNG.sync.read(fs.readFileSync(`${B}/shots/${name}`)), pn = PNG.sync.read(fs.readFileSync(`${N}/shots/${name}`));
  let px = null, heightDiff = pn.height - pb.height;
  if (pb.width === pn.width) {
    const h = Math.min(pb.height, pn.height), W = pb.width;
    const crop = (p) => { const o = new PNG({ width: W, height: h }); PNG.bitblt(p, o, 0, 0, W, h, 0, 0); return o; };
    const a = crop(pb), c = crop(pn);
    // mask header band (E1 everywhere; E4 at 1024) — header is fixed, captured at top of full-page screenshot
    const headerH = w >= 640 ? 80 : 64;
    for (const img of [a, c]) for (let y = 0; y < headerH; y++) for (let x = 0; x < W; x++) { const i = (y * W + x) * 4; img.data[i] = img.data[i + 1] = img.data[i + 2] = 0; img.data[i + 3] = 255; }
    const diff = new PNG({ width: W, height: h });
    const d = pixelmatch(a.data, c.data, diff.data, W, h, { threshold: 0.1 });
    px = +(100 * d / (W * h)).toFixed(3);
    if (px > 0.1) fs.writeFileSync(`/home/user/qa/diff-${name}`, PNG.sync.write(diff));
  }
  rows.push({ key, textSame, px, heightDiff, note, ...(textSame ? {} : { firstDiff: firstDiff(norm(bb), e1(norm(nb))) }) });
}
function firstDiff(a, b) { let i = 0; while (i < a.length && a[i] === b[i]) i++; return { at: i, base: a.slice(Math.max(0, i - 40), i + 60), new: b.slice(Math.max(0, i - 40), i + 60) }; }

// header band separately: everything in header except switcher must match (E1). Compare header text.
const headerCheck = Object.keys(bt).map((k) => {
  const b = bt[k].split("\n").slice(0, 12).join("|"), n = stripE1(nt[k]).split("\n").slice(0, 12).join("|");
  return { k, same: b.replace(/\|+/g, "|") === n.replace(/\|+/g, "|") };
}).filter((x) => !x.same);

const nonPractice = rows.filter((r) => !r.note);
const textFail = nonPractice.filter((r) => !r.textSame);
const pxFail = nonPractice.filter((r) => r.px === null || r.px > 0.1 || r.heightDiff !== 0);
fs.writeFileSync("/home/user/qa/ac1.json", JSON.stringify({ rows, headerCheck }, null, 1));
console.log(`text: ${nonPractice.length - textFail.length}/${nonPractice.length} identical (practice handled separately)`);
console.log(`pixels (header band masked, ≤0.1%, same height): ${nonPractice.length - pxFail.length}/${nonPractice.length}`);
for (const r of textFail.slice(0, 10)) console.log("TEXT", r.key, JSON.stringify(r.firstDiff));
for (const r of pxFail.slice(0, 30)) console.log("PX", r.key, r.px, "h", r.heightDiff);
