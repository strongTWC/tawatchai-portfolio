// รันเฉพาะ caseStepper (re-run only the failed check)
import { chromium } from "playwright-core";
const b = await chromium.launch({ executablePath: "/usr/bin/google-chrome", args: ["--no-sandbox"] });
const page = await (await b.newContext({ viewport: { width: 1440, height: 900 } })).newPage();
const THAI = /[฀-๿]/;
const sw = async (l) => { await page.click(`[data-testid="lang-switch-desktop-${l}"]`); await page.waitForTimeout(400); };
await page.goto("http://localhost:3002/toolkit", { waitUntil: "networkidle" });
await page.locator('[role="tab"]').nth(3).click();
const st1 = await page.locator('[role="tabpanel"]').first().innerText(); await sw("th");
const stTh = await page.locator('[role="tabpanel"]').first().innerText(); await sw("en");
const st2 = await page.locator('[role="tabpanel"]').first().innerText();
console.log(/Step 4 of 7/i.test(st1) && /ขั้นตอนที่ 4 จาก 7/.test(stTh) && st1 === st2 && THAI.test(stTh) ? "PASS caseStepper" : "FAIL", stTh.split("\n")[0]);
await b.close();
