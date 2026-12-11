// ตัวช่วยจัดรูปข้อความ (ใช้ได้ทั้ง server และ client component)
import type { ReactNode } from "react";

/**
 * ข้อความ register ที่มี *คำเน้น*: แยกเป็น ก่อน / em / หลัง แล้วใช้ className ของ component เดิม
 * (ไม่เปลี่ยนสไตล์ ใช้ em ตัวเดียวกับโหมด EN)
 */
export function withEm(text: string, className?: string): ReactNode {
  const m = text.match(/^([\s\S]*?)\*([\s\S]+?)\*([\s\S]*)$/);
  if (!m) return text;
  // คำเน้นภาษาอังกฤษในประโยคไทย (เช่น *Learning & Development*) ติด lang="en" ตาม AC-6
  const TH = /[\u0E00-\u0E7F]/;
  const emLang = TH.test(text) && !TH.test(m[2]) ? "en" : undefined;
  return (
    <>
      {m[1]}
      <em className={className} lang={emLang}>{m[2]}</em>
      {m[3]}
    </>
  );
}

/** แทนค่า {name} ในข้อความ */
export function fill(text: string, vars: Record<string, string | number>): string {
  return text.replace(/\{(\w+)\}/g, (_, k: string) => (k in vars ? String(vars[k]) : `{${k}}`));
}
