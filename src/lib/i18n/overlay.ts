// Thai overlay แบบ allowlist (BL02 v2.1 §3, R03)
// - ไฟล์ข้อมูลภาษาอังกฤษไม่ถูกแก้ overlay เก็บเฉพาะ field ที่อยู่ใน allowlist
// - array ต้องยาวเท่าเดิมและเรียงเหมือนเดิม (AC-13) ถ้าไม่ตรง ใช้ภาษาอังกฤษทั้ง field
// - _src = hash ของข้อความอังกฤษตอนแปล ถ้าอังกฤษเปลี่ยนภายหลัง ไทยถือว่า "stale" และแสดงอังกฤษแทน
import type { Lang } from "./types";

export const PROJECT_TRANSLATABLE = [
  "title",
  "summary",
  "role",
  "outcomes",
  "caseStudy.overview",
  "caseStudy.businessContext",
  "caseStudy.objective",
  "caseStudy.role",
  "caseStudy.approach[]",
  "caseStudy.outcomes[]",
  "caseStudy.relatedNotes",
  "caseStudy.glance.problem[]",
  "caseStudy.glance.action[]",
  "caseStudy.glance.change[]",
] as const;

export const HR_EVIDENCE_TRANSLATABLE = ["skill", "label"] as const;
export const WORK_SAMPLE_TRANSLATABLE = ["kind", "description", "meta", "previewAlt"] as const;
export const JOURNEY_TRANSLATABLE = ["caption", "alt"] as const;
export const TAG_EVIDENCE_TRANSLATABLE = ["note", "extra[].label"] as const;
export const PROFILE_TRANSLATABLE = [
  "headline",
  "professionalSummary",
  "location",
  "experience",
  "careerDirection",
  "employmentHistory[].period",
  "employmentHistory[].note",
  // education[].title ไม่แปล: ชื่อคณะ/สาขาภาษาอังกฤษเป็นชื่อเฉพาะที่อนุมัติ (Education proper-name exception, GPT QA PR #68)
  // แสดงอังกฤษพร้อม lang="en" ในโหมด TH; ชื่อมหาวิทยาลัย (issuer) ยังแสดง "มหาวิทยาลัยเกริก"
  "education[].issuer",
  "education[].period",
] as const;

export type OverlayEntry<P extends readonly string[]> = {
  _src: string;
  fields: Partial<Record<P[number], string | string[]>>;
};
export type ThOverlay<P extends readonly string[]> = Record<string, OverlayEntry<P>>;

const SEP = "␟";

/** FNV-1a 32-bit (ต้องตรงกับสคริปต์ที่สร้าง overlay) */
export function fnv1a(s: string): string {
  let h = 0x811c9dc5;
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 0x01000193);
  }
  return (h >>> 0).toString(16).padStart(8, "0");
}

type AnyObj = Record<string, unknown>;

/** อ่านค่าตาม path แบบ "a.b", "a.b[]" (array ของ string) หรือ "a[].b" (field ใน array ของ object) */
function readPath(obj: unknown, path: string): string | string[] | undefined {
  const arrObj = path.indexOf("[].");
  if (arrObj !== -1) {
    const list = readPlain(obj, path.slice(0, arrObj));
    if (!Array.isArray(list)) return undefined;
    const rest = path.slice(arrObj + 3);
    const out: string[] = [];
    for (const item of list) {
      const v = readPath(item, rest);
      if (Array.isArray(v)) out.push(...v);
      else out.push(typeof v === "string" ? v : "");
    }
    return out;
  }
  const isArr = path.endsWith("[]");
  const v = readPlain(obj, isArr ? path.slice(0, -2) : path);
  if (isArr) return Array.isArray(v) ? (v as string[]) : undefined;
  return typeof v === "string" ? v : undefined;
}

function readPlain(obj: unknown, path: string): unknown {
  let cur: unknown = obj;
  for (const part of path.split(".")) {
    if (cur == null || typeof cur !== "object") return undefined;
    cur = (cur as AnyObj)[part];
  }
  return cur;
}

/** hash ของข้อความอังกฤษทุก field ใน allowlist ตามลำดับ */
export function sourceHash(obj: unknown, paths: readonly string[]): string {
  const parts: string[] = [];
  for (const p of paths) {
    const v = readPath(obj, p);
    parts.push(p + "=" + (Array.isArray(v) ? v.join(SEP) : (v ?? "")));
  }
  return fnv1a(parts.join("\n"));
}

const warned = new Set<string>();
function warn(msg: string) {
  if (process.env.NODE_ENV !== "production" && !warned.has(msg)) {
    warned.add(msg);
    console.warn(`[i18n] ${msg}`);
  }
}

/** ใส่ค่าใหม่ตาม path โดย clone เฉพาะส่วนที่แตะ (object เดิมไม่ถูกแก้) */
function writePath(obj: AnyObj, path: string, value: string | string[], en: string | string[]): AnyObj {
  const arrObj = path.indexOf("[].");
  if (arrObj !== -1) {
    const head = path.slice(0, arrObj);
    const rest = path.slice(arrObj + 3);
    const list = readPlain(obj, head) as AnyObj[];
    const flat = value as string[];
    let i = 0;
    const next = list.map((item) => {
      const cur = readPath(item, rest);
      const n = Array.isArray(cur) ? cur.length : 1;
      const slice = flat.slice(i, i + n);
      i += n;
      return writePath(item, rest, Array.isArray(cur) ? slice : slice[0], cur ?? "");
    });
    return setPlain(obj, head, next);
  }
  const isArr = path.endsWith("[]");
  void en;
  return setPlain(obj, isArr ? path.slice(0, -2) : path, value);
}

function setPlain(obj: AnyObj, path: string, value: unknown): AnyObj {
  const [first, ...rest] = path.split(".");
  const copy: AnyObj = { ...obj };
  copy[first] = rest.length ? setPlain((obj[first] as AnyObj) ?? {}, rest.join("."), value) : value;
  return copy;
}

export type FieldLangs = Record<string, Lang>;

/**
 * คืน object ที่แปลแล้ว + ภาษาจริงของแต่ละ field (ใช้ตั้ง lang ให้ถูก: AC-6)
 * โหมด EN คืน object เดิมทุกครั้ง
 */
export function localize<T extends object, P extends readonly string[]>(
  obj: T,
  id: string,
  overlay: ThOverlay<P>,
  paths: P,
  lang: Lang,
): { value: T; langOf: (path: P[number]) => Lang } {
  if (lang === "en") return { value: obj, langOf: () => "en" };
  const entry = overlay[id];
  if (!entry) {
    warn(`no Thai overlay for "${id}"`);
    return { value: obj, langOf: () => "en" };
  }
  if (entry._src !== sourceHash(obj, paths)) {
    warn(`stale Thai overlay for "${id}" (English changed)`);
    return { value: obj, langOf: () => "en" };
  }
  let out = obj as unknown as AnyObj;
  const langs: Partial<Record<string, Lang>> = {};
  for (const p of paths) {
    const en = readPath(obj, p);
    const th = entry.fields[p as P[number]];
    if (en === undefined || (Array.isArray(en) && en.length === 0) || en === "") continue;
    if (th === undefined) {
      warn(`missing Thai for "${id}.${p}"`);
      langs[p] = "en";
      continue;
    }
    if (Array.isArray(en) !== Array.isArray(th) || (Array.isArray(en) && en.length !== (th as string[]).length)) {
      warn(`length mismatch for "${id}.${p}"`);
      langs[p] = "en";
      continue;
    }
    out = writePath(out, p, th, en);
    langs[p] = "th";
  }
  return { value: out as unknown as T, langOf: (p) => langs[p] ?? "en" };
}
