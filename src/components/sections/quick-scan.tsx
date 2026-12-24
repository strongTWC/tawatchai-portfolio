"use client";

import { Reveal } from "@/components/layout/reveal";
import { StatCard } from "@/components/sections/stat-card";
import { T, useT } from "@/lib/i18n/t";
import { tx, txEn } from "@/i18n/th";

// ตัวเลขปีและ CHANEL ย้ายขึ้นไปอยู่ใน Hero แล้ว (HOME-UX-01) ส่วนนี้จึงเหลือเฉพาะเรื่องที่ไม่ซ้ำ
// id เป็น key คงที่ (ไม่ใช้ข้อความที่เปลี่ยนตามภาษาเป็น key)
// back: ต้นฉบับเป็นไทย ภาษาอังกฤษเป็นคำแปล (C-20, E5)
const ITEMS = [
  {
    id: "ojt",
    value: "OJT",
    label: { en: "Coaching & onboarding", th: tx("home.highlights.3.label") },
    note: { en: "Shadowing, guided practice, daily debriefs", th: tx("home.highlights.3.note") },
    back: {
      th: "เชี่ยวชาญการโค้ชชิ่งหน้างาน (On-the-Job Training) ออกแบบคอร์สระยะสั้น และประเมินทักษะการขายจริง",
      en: txEn("home.highlights.3.back"),
    },
  },
  {
    id: "competencies",
    value: "04",
    label: { en: "Competency areas", th: tx("home.highlights.4.label") },
    note: { en: "Retail · Training · Coaching · L&D", th: tx("home.highlights.4.note") },
    // CI-5 (Tong 2026-12-11): ข้อความ canonical
    back: {
      th: "สนับสนุนการโค้ชและพัฒนาทักษะให้เพื่อนร่วมงานประมาณ 30 คน",
      en: txEn("home.highlights.4.back"),
    },
  },
];

export function QuickScan() {
  const t = useT();
  return (
    <section data-testid="highlights-section" aria-label={t({ en: "Professional highlights", th: tx("home.highlights.aria") })} className="border-y border-hairline">
      <div className="mx-auto max-w-7xl px-6 py-12 sm:px-10 sm:py-16 lg:px-16">
        <Reveal>
          <p className="font-mono text-[10px] uppercase tracking-widest text-teal">
            <T en="Professional Highlights" th={tx("home.highlights.eyebrow")} />
          </p>
          <div
            data-testid="highlights-grid"
            className="mt-10 grid grid-cols-1 gap-px bg-hairline sm:grid-cols-2"
          >
            {ITEMS.map((item) => (
              <StatCard key={item.id} value={item.value} label={item.label} note={item.note} back={item.back} />
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
