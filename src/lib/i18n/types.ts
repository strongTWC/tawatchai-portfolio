// ชนิดข้อมูลภาษากลางของทั้งเว็บ (BL02 §2.1)
export type Lang = "en" | "th";

export const LANGS: readonly Lang[] = ["en", "th"] as const;
export const DEFAULT_LANG: Lang = "en";
export const STORAGE_KEY = "tw-lang";

/** ข้อความที่มีครบสองภาษา */
export type Localized = { th: string; en: string };

/** ข้อความที่ภาษาไทยอาจยังไม่มี: ถ้าไม่มีจะแสดงภาษาอังกฤษพร้อม lang="en" */
export type PartialLocalized = { en: string; th?: string };

export function isLang(v: unknown): v is Lang {
  return v === "en" || v === "th";
}
