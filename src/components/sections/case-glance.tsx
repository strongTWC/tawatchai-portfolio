import { Reveal } from "@/components/layout/reveal";
import type { CaseStudy } from "@/types/project";

// สรุป case แบบ 3 ช่องสำหรับคน scan: ปัญหา → สิ่งที่ทำ → สิ่งที่เปลี่ยน
// เนื้อหามาจาก caseStudy.glance ซึ่งย่อจาก case เดิม (รายละเอียดเต็มยังอยู่ด้านล่าง)

const STEPS = [
  { key: "problem", label: "The problem" },
  { key: "action", label: "What I did" },
  { key: "change", label: "What changed" },
] as const;

export function CaseGlance({ glance }: { glance: NonNullable<CaseStudy["glance"]> }) {
  return (
    <Reveal delay={0.04} className="mt-10">
      <section data-testid="case-glance" aria-label="Case at a glance">
        <p className="font-mono text-[10px] uppercase tracking-widest text-teal">At a glance</p>
        <ol className="mt-4 grid grid-cols-1 border border-hairline bg-ivory-soft md:grid-cols-3">
          {STEPS.map((step, i) => (
            <li
              key={step.key}
              data-testid={`case-glance-${step.key}`}
              className="border-hairline p-6 max-md:border-b max-md:last:border-b-0 md:border-r md:last:border-r-0"
            >
              <div className="flex items-baseline gap-3">
                <span className="font-mono text-xs text-teal" aria-hidden>
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h2 className="font-serif text-xl tracking-tight sm:text-2xl">{step.label}</h2>
              </div>
              <ul className="mt-4 space-y-2.5">
                {glance[step.key].map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm leading-relaxed text-ink-soft">
                    <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-teal" aria-hidden />
                    {item}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ol>
        <p className="mt-3 text-xs text-stone">Summary of the full case study below.</p>
      </section>
    </Reveal>
  );
}
