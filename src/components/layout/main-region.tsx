"use client";

import type { ReactNode } from "react";
import { useLang } from "@/lib/i18n/provider";

// Phase 1: เนื้อหาหน้าส่วนใหญ่ยังเป็นภาษาอังกฤษ ในโหมด TH จึงระบุ lang="en" ที่ <main>
// ข้อความไทยข้างในระบุ lang="th" ของตัวเอง (R04 / AC-6) เมื่อแปลครบใน Phase 2–3 ให้เอาออก
export function MainRegion({ children }: { children: ReactNode }) {
  const { lang } = useLang();
  return (
    <main id="main" lang={lang === "th" ? "en" : undefined}>
      {children}
    </main>
  );
}
