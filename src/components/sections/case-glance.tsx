"use client";

import { Reveal } from "@/components/layout/reveal";
import { T, useT } from "@/lib/i18n/t";
import { useLang } from "@/lib/i18n/provider";
import { tx } from "@/i18n/th";
import type { CaseStudy } from "@/types/project";

// สรุป case แบบ 3 ช่องสำหรับคน scan: ปัญหา → สิ่งที่ทำ → สิ่งที่เปลี่ยน
// เนื้อหามาจาก caseStudy.glance ซึ่งย่อจาก case เดิม (รายละเอียดเต็มยังอยู่ด้านล่าง)

const STEPS = [
  { key: "problem", label: "The problem", th: tx("glance.problem") },
  { key: "action", label: "What I did", th: tx("glance.action") },
  { key: "change", label: "What changed", th: tx("glance.change") },
] as const;

// ภาพประกอบเล็กหัวช่อง ตาม mockup ที่อนุมัติ (ตกแต่งอย่างเดียว aria-hidden)
// สีใช้ token จาก tailwind.config.ts ยกเว้นแท่งสีแดง = ค่า `error` ใน DESIGN.md (ไม่มี token ใน Tailwind)
const ERROR_RED = "#9B2C2C";
const svgClass = "mb-4 block h-[84px] w-full";

// ปัญหา: กราฟแท่งต่ำกว่าเส้นเป้าหมาย แท่งสุดท้ายต่ำสุดเป็นสีแดง
// คำว่า "target" แสดงเฉพาะ case ที่พูดถึงเป้ายอดขายจริง (Tong เลือก option B, 2026-12-08)
function ProblemIllustration({ showTargetLabel }: { showTargetLabel: boolean }) {
  return (
    <svg viewBox="0 0 200 84" className={svgClass} aria-hidden focusable="false">
      <rect x="10" y="60" width="28" height="18" rx="3" className="fill-hairline" />
      <rect x="48" y="44" width="28" height="34" rx="3" className="fill-hairline" />
      <rect x="86" y="52" width="28" height="26" rx="3" className="fill-hairline" />
      <rect x="124" y="70" width="28" height="8" rx="3" fill={ERROR_RED} opacity=".7" />
      <line x1="4" y1="30" x2="196" y2="30" className="stroke-teal" strokeDasharray="4 4" />
      {showTargetLabel && (
        <text x="196" y="24" textAnchor="end" fontSize="11" className="fill-stone">
          target
        </text>
      )}
    </svg>
  );
}

const ILLUSTRATIONS: Record<"action" | "change", React.ReactNode> = {
  // สิ่งที่ทำ: กรอบวิดีโอพร้อมปุ่ม play + จุดสองจุดเชื่อมกัน
  action: (
    <svg viewBox="0 0 200 84" className={svgClass} aria-hidden focusable="false">
      <rect x="20" y="14" width="100" height="62" rx="8" className="fill-teal-wash stroke-teal" />
      <path d="M62 34 l20 11 -20 11z" className="fill-teal" />
      <circle cx="150" cy="30" r="12" className="fill-hairline" />
      <circle cx="176" cy="54" r="12" className="fill-hairline" />
      <path d="M150 42 Q156 54 164 54" className="stroke-teal" fill="none" />
    </svg>
  ),
  // สิ่งที่เปลี่ยน: วงกลมสามวงเชื่อมกัน สี teal จางลงทีละวง
  change: (
    <svg viewBox="0 0 200 84" className={svgClass} aria-hidden focusable="false">
      <circle cx="40" cy="42" r="16" className="fill-teal" opacity=".9" />
      <circle cx="100" cy="42" r="16" className="fill-teal" opacity=".6" />
      <circle cx="160" cy="42" r="16" className="fill-teal" opacity=".35" />
      <path d="M58 42h22M118 42h22" className="stroke-teal" strokeWidth="2" />
    </svg>
  ),
};

export function CaseGlance({
  glance,
  glanceLang = "en",
  showTargetLabel = false,
}: {
  glance: NonNullable<CaseStudy["glance"]>;
  /** ภาษาจริงของเนื้อหา glance (จาก overlay) */
  glanceLang?: "en" | "th";
  showTargetLabel?: boolean;
}) {
  const t = useT();
  const { lang } = useLang();
  return (
    <Reveal delay={0.04} className="mt-10">
      <section data-testid="case-glance" aria-label={t({ en: "Case at a glance", th: tx("glance.aria") })}>
        <p className="font-mono text-[10px] uppercase tracking-widest text-teal"><T en="At a glance" th={tx("glance.eyebrow")} /></p>
        <ol className="mt-4 grid grid-cols-1 border border-hairline bg-ivory-soft md:grid-cols-3">
          {STEPS.map((step, i) => (
            <li
              key={step.key}
              data-testid={`case-glance-${step.key}`}
              className="border-hairline p-6 max-md:border-b max-md:last:border-b-0 md:border-r md:last:border-r-0"
            >
              {step.key === "problem" ? (
                <ProblemIllustration showTargetLabel={showTargetLabel} />
              ) : (
                ILLUSTRATIONS[step.key]
              )}
              <div className="flex items-baseline gap-3">
                <span className="font-mono text-xs text-teal" aria-hidden>
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h2 className="font-serif text-xl tracking-tight sm:text-2xl"><T en={step.label} th={step.th} /></h2>
              </div>
              <ul className="mt-4 space-y-2.5" lang={lang === "th" ? glanceLang : undefined}>
                {glance[step.key].map((item, j) => (
                  <li key={`${step.key}-${j}`} className="flex items-start gap-3 text-sm leading-relaxed text-ink-soft">
                    <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-teal" aria-hidden />
                    {item}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ol>
        <p className="mt-3 text-xs text-stone"><T en="Summary of the full case study below." th={tx("glance.footnote")} /></p>
      </section>
    </Reveal>
  );
}
