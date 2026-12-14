"use client";

import { Reveal } from "@/components/layout/reveal";
import { StatCard } from "@/components/sections/stat-card";
import { T, useT } from "@/lib/i18n/t";
import { tx, txEn } from "@/i18n/th";

// id เป็น key คงที่ (ไม่ใช้ข้อความที่เปลี่ยนตามภาษาเป็น key)
// back: ต้นฉบับเป็นไทย ภาษาอังกฤษเป็นคำแปล (C-20, E5)
const ITEMS = [
  {
    id: "years",
    value: "15+",
    label: { en: "Years in high-end retail", th: tx("home.highlights.1.label") },
    note: { en: "Luxury sales, clienteling and service", th: tx("home.highlights.1.note") },
    back: {
      th: "ประสบการณ์กว่า 15 ปีในธุรกิจ Luxury Retail & Beauty ตั้งแต่ระดับปฏิบัติการหน้าเคาน์เตอร์จนถึงการพัฒนาทีม",
      en: txEn("home.highlights.1.back"),
    },
  },
  {
    id: "chanel",
    value: "10",
    label: { en: "Years with CHANEL", th: tx("home.highlights.2.label") },
    note: { en: "Beauty & skincare, Aug 2016 – Aug 2026", th: tx("home.highlights.2.note") },
    // CI-7 (E6, Tong อนุมัติ 2026-12-10): ตัดข้อความเป้ายอดขาย 100% ที่ไม่มีหลักฐาน
    back: {
      th: "10 ปีกับแบรนด์ CHANEL พัฒนาจาก Makeup Specialist สู่ Senior Specialist",
      en: txEn("home.highlights.2.back"),
    },
  },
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
      <div className="mx-auto max-w-7xl px-6 py-16 sm:px-10 sm:py-20 lg:px-16 lg:py-24">
        <Reveal>
          <p className="font-mono text-[10px] uppercase tracking-widest text-teal">
            <T en="Professional Highlights" th={tx("home.highlights.eyebrow")} />
          </p>
          <div
            data-testid="highlights-grid"
            className="mt-10 grid grid-cols-1 gap-px bg-hairline sm:grid-cols-2 lg:grid-cols-4"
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
