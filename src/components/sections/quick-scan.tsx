import { Reveal } from "@/components/layout/reveal";
import { StatCard } from "@/components/sections/stat-card";

const ITEMS = [
  {
    value: "15+",
    label: "Years in high-end retail",
    note: "Luxury sales, clienteling and service",
    back: "ประสบการณ์กว่า 15 ปีในธุรกิจ Luxury Retail & Beauty ตั้งแต่ระดับปฏิบัติการหน้าเคาน์เตอร์จนถึงการพัฒนาทีม",
  },
  {
    value: "10",
    label: "Years with CHANEL",
    note: "Beauty & skincare — exact dates under verification",
    back: "10 ปีกับแบรนด์ CHANEL พัฒนาจาก Makeup Specialist สู่ Senior Specialist และรักษาเป้ายอดขายเฉลี่ย 100% ต่อเนื่อง",
  },
  {
    value: "OJT",
    label: "Coaching & onboarding",
    note: "Shadowing, guided practice, daily debriefs",
    back: "เชี่ยวชาญการโค้ชชิ่งหน้างาน (On-the-Job Training) ออกแบบคอร์สระยะสั้น และประเมินทักษะการขายจริง",
  },
  {
    value: "04",
    label: "Competency areas",
    note: "Retail · Training · Coaching · L&D",
    back: "ดูแลและพัฒนาทักษะทีมงานกว่า 30 คน ครอบคลุมพื้นที่ 4 เคาน์เตอร์หลัก เพื่อรักษามาตรฐานการบริการระดับลักชัวรี",
  },
];

export function QuickScan() {
  return (
    <section data-testid="highlights-section" aria-label="Professional highlights" className="border-y border-hairline">
      <div className="mx-auto max-w-7xl px-6 py-16 sm:px-10 sm:py-20 lg:px-16 lg:py-24">
        <Reveal>
          <p className="font-mono text-[10px] uppercase tracking-widest text-teal">
            Professional Highlights
          </p>
          <div
            data-testid="highlights-grid"
            className="mt-10 grid grid-cols-1 gap-px bg-hairline sm:grid-cols-2 lg:grid-cols-4"
          >
            {ITEMS.map((item) => (
              <StatCard
                key={item.label}
                value={item.value}
                label={item.label}
                note={item.note}
                back={item.back}
              />
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
