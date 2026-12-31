import assert from "node:assert/strict";
import { test } from "node:test";
import { localize, sourceHash } from "./i18n/overlay.ts";
import { isHolidaySeason } from "./season.ts";

const paths = ["title", "steps[]"];
const en = { title: "Hello", steps: ["one", "two"] };
const overlay = (fields, _src = sourceHash(en, paths)) => ({ x: { _src, fields } });
const thai = { title: "สวัสดี", "steps[]": ["หนึ่ง", "สอง"] };

test("localize shows Thai when the overlay matches the English source", () => {
  const r = localize(en, "x", overlay(thai), paths, "th");
  assert.deepEqual(r.value, { title: "สวัสดี", steps: ["หนึ่ง", "สอง"] });
  assert.equal(r.langOf("title"), "th");
});

test("localize falls back to English when the overlay is stale", () => {
  const r = localize({ ...en, title: "Changed" }, "x", overlay(thai), paths, "th");
  assert.deepEqual(r.value, { title: "Changed", steps: ["one", "two"] });
  assert.equal(r.langOf("title"), "en");
});

test("localize keeps a list in English when its length differs, and still translates the rest", () => {
  const r = localize(en, "x", overlay({ ...thai, "steps[]": ["หนึ่ง"] }), paths, "th");
  assert.deepEqual(r.value, { title: "สวัสดี", steps: ["one", "two"] });
  assert.equal(r.langOf("steps[]"), "en");
});

test("holiday season runs from 1 December to 6 January", () => {
  const on = (m, d) => isHolidaySeason(new Date(2026, m - 1, d));
  assert.deepEqual([on(11, 30), on(12, 1), on(1, 6), on(1, 7)], [false, true, true, false]);
});
