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

export function setLang(lang: Lang) {
  if (!isLang(lang)) return;
  try {
    window.localStorage.setItem(STORAGE_KEY, lang);
    memoryOverride = null;
  } catch {
    memoryOverride = lang;
  }
  emit();
}
