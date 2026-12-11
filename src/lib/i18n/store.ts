// ที่เก็บภาษาที่เลือก: localStorage เท่านั้น ไม่อ่าน/เขียน URL (N3)
// ถ้า storage ถูกบล็อก ยังใช้งานได้ตลอดการเข้าชมครั้งนั้น (AC-5)
import { DEFAULT_LANG, STORAGE_KEY, isLang, type Lang } from "./types";

const listeners = new Set<() => void>();
// ค่าที่ใช้แทนเมื่อเขียน storage ไม่ได้
let memoryOverride: Lang | null = null;

function readStored(): Lang {
  try {
    const v = window.localStorage.getItem(STORAGE_KEY);
    return isLang(v) ? v : DEFAULT_LANG;
  } catch {
    return DEFAULT_LANG;
  }
}

export function getSnapshot(): Lang {
  return memoryOverride ?? readStored();
}

/** เซิร์ฟเวอร์และรอบ hydrate แรกเป็นภาษาอังกฤษเสมอ จึงไม่มี hydration mismatch (R04) */
export function getServerSnapshot(): Lang {
  return DEFAULT_LANG;
}

function emit() {
  listeners.forEach((l) => l());
}

function onStorage(e: StorageEvent) {
  // ซิงก์ข้ามแท็บ
  if (e.key === STORAGE_KEY || e.key === null) {
    memoryOverride = null;
    emit();
  }
}

export function subscribe(listener: () => void): () => void {
  listeners.add(listener);
  if (listeners.size === 1) window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(listener);
    if (listeners.size === 0) window.removeEventListener("storage", onStorage);
  };
}

/**
 * RI-01 (OD-9): จำตำแหน่งเนื้อหาที่อยู่บนจอก่อนสลับภาษา แล้วคืนตำแหน่งหลังข้อความใหม่ commit
 * (ข้อความไทย/อังกฤษสูงไม่เท่ากัน ถ้าไม่ชดเชย เนื้อหาบนจอจะเลื่อนไป)
 */
type Anchor = { chain: { el: Element; top: number }[] };
let pendingAnchor: Anchor | null = null;

function captureAnchor(): Anchor | null {
  if (typeof window === "undefined" || window.scrollY < 8) return null;
  // เกณฑ์ RI-01: element ที่อยู่บนสุดของจอ (ใต้ header แบบ fixed สูง 64/80px)
  const header = document.querySelector("header");
  const y = Math.round(Math.max(header ? header.getBoundingClientRect().bottom : 0, 0) + 16);
  // เลือก element เล็ก (สูง < 60% ของจอ) ที่ขอบบนอยู่ใกล้ขอบบนของจอ ก่อน; ถ้าไม่มี ใช้ตัวเล็กตัวแรกที่ชี้ถึง
  // (block สูงที่เริ่มเหนือจอหลายร้อย px: top คงที่ได้แต่เนื้อหาข้างในยังเลื่อน)
  const maxH = window.innerHeight * 0.6;
  const near = y - 16 - 120;
  let fallback: Element | null = null;
  let pick: Element | null = null;
  scan: for (let dy = 0; dy <= 320; dy += 16) {
    const W = window.innerWidth;
    for (const x of [W / 2, W * 0.25, W * 0.75, 24]) {
      const el = document.elementFromPoint(x, y + dy);
      if (!el || el === document.body || header?.contains(el)) continue;
      const r = el.getBoundingClientRect();
      if (r.height > maxH) continue;
      if (!fallback) fallback = el;
      if (r.top >= near) { pick = el; break scan; }
    }
  }
  let el = pick ?? fallback;
  if (!el) return null;
  // เก็บ element ที่ชี้อยู่พร้อม parent ไว้สำรอง: span ภาษาอาจถูกสร้างใหม่ตอนสลับ ให้ใช้ตัวที่ยังอยู่ใกล้ที่สุด
  const chain: { el: Element; top: number }[] = [];
  while (el && el !== document.body && chain.length < 10) {
    chain.push({ el, top: el.getBoundingClientRect().top });
    el = el.parentElement;
  }
  return { chain };
  return null;
}

let stopFollow: (() => void) | null = null;
// สลับกลับไปมาโดยไม่ได้เลื่อนเอง: ใช้ anchor เดิม เพื่อให้ EN → TH → EN กลับมาที่เดิมพอดี (เกณฑ์ RI-01 ข้อ 3)
let lastAnchor: Anchor | null = null;
let lastY = -1;

function correct(a: Anchor) {
  const c = a.chain.find((x) => x.el.isConnected && x.el.getClientRects().length > 0);
  if (!c) return;
  const delta = c.el.getBoundingClientRect().top - c.top;
  if (Math.abs(delta) >= 1) window.scrollTo({ top: window.scrollY + delta, behavior: "instant" });
  lastY = window.scrollY;
}

/**
 * เรียกหลัง commit และหลังตั้ง html[data-lang] แล้ว (layout effect ก่อน paint)
 * ชดเชยซ้ำทุกเฟรมราว 1 วินาที และหลังฟอนต์ไทยโหลดเสร็จ (ข้อความ reflow หลังฟอนต์มา)
 * หยุดทันทีเมื่อผู้ใช้เลื่อน/แตะ/กดแป้นเอง
 */
export function restoreAnchor() {
  const a = pendingAnchor;
  pendingAnchor = null;
  stopFollow?.();
  if (!a) return;
  lastAnchor = a;
  correct(a);
  let raf = 0;
  let done = false;
  const until = performance.now() + 1000;
  const USER = ["wheel", "touchstart", "keydown", "pointerdown"] as const;
  const stop = () => {
    if (done) return;
    done = true;
    cancelAnimationFrame(raf);
    USER.forEach((t) => window.removeEventListener(t, stop, true));
    if (stopFollow === stop) stopFollow = null;
  };
  stopFollow = stop;
  USER.forEach((t) => window.addEventListener(t, stop, { capture: true, passive: true }));
  const tick = () => {
    if (done) return;
    correct(a);
    if (performance.now() < until) raf = requestAnimationFrame(tick);
    else stop();
  };
  raf = requestAnimationFrame(tick);
  document.fonts?.ready.then(() => {
    if (!done) correct(a);
  });
}

export function setLang(lang: Lang) {
  if (!isLang(lang)) return;
  if (lang !== getSnapshot()) {
    const reuse = lastAnchor && Math.abs(window.scrollY - lastY) < 2 && lastAnchor.chain.some((x) => x.el.isConnected);
    pendingAnchor = reuse ? lastAnchor : captureAnchor();
  }
  try {
    window.localStorage.setItem(STORAGE_KEY, lang);
    memoryOverride = null;
  } catch {
    memoryOverride = lang;
  }
  emit();
}
