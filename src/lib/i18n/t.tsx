"use client";

import type { ReactNode } from "react";
import { useLang } from "./provider";
import type { Lang, PartialLocalized } from "./types";

const warned = new Set<string>();
const THAI = /[\u0E00-\u0E7F]/;
/** ค่าที่ "แปล" แล้วแต่ไม่มีอักษรไทยเลย (เช่น Portfolio, ชื่อเฉพาะ) ต้องติด lang="en" ตาม AC-6 */
function langOfText(text: unknown): Lang {
  return typeof text === "string" && !THAI.test(text) ? "en" : "th";
}
function warnMissing(en: string) {
  if (process.env.NODE_ENV !== "production" && !warned.has(en)) {
    warned.add(en);
    console.warn(`[i18n] missing Thai, falling back to English: "${en.slice(0, 60)}"`);
  }
}

/** เลือกข้อความตามภาษา ถ้าไม่มีไทยคืนอังกฤษและบอกว่าเป็นภาษาอะไร */
export function pick(entry: PartialLocalized, lang: Lang): { text: string; lang: Lang } {
  if (lang === "th") {
    if (entry.th) return { text: entry.th, lang: langOfText(entry.th) };
    warnMissing(entry.en);
  }
  return { text: entry.en, lang: "en" };
}

/** สำหรับค่า attribute (aria-label, alt) ที่ต้องเป็น string */
export function useT() {
  const { lang } = useLang();
  return (entry: PartialLocalized) => pick(entry, lang).text;
}

/**
 * client island สำหรับข้อความในหน้า server component
 * โหมด EN: แสดงข้อความเดิมแบบไม่มี wrapper (DOM เหมือนเดิม, AC-1)
 * โหมด TH: ห่อด้วย span ที่มี lang ตรงกับภาษาที่แสดงจริง (AC-6)
 */
export function T({ en, th }: { en: ReactNode; th?: ReactNode }) {
  const { lang } = useLang();
  if (lang === "en") return <>{en}</>;
  if (th === undefined || th === null || th === "") {
    if (typeof en === "string") warnMissing(en);
    return <span lang="en">{en}</span>;
  }
  return <span lang={langOfText(th)}>{th}</span>;
}

/** แสดงเฉพาะโหมดอังกฤษ: ใช้กับบรรทัดไทยรองที่ซ้ำกับข้อความหลัก (D3: โหมด EN เหมือนเดิม, D4: โหมด TH ไทยเป็นหลัก) */
export function EnOnly({ children }: { children: ReactNode }) {
  const { lang } = useLang();
  return lang === "en" ? <>{children}</> : null;
}

/** ป้ายจาก label map ({ en, th }) */
export function Label({ entry }: { entry: PartialLocalized }) {
  return <T en={entry.en} th={entry.th} />;
}

