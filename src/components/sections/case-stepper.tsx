"use client";

import { useRef, useState } from "react";
import { EnOnly, T, useT } from "@/lib/i18n/t";
import { useLang } from "@/lib/i18n/provider";
import { tx } from "@/i18n/th";

// Illustrative case: each step restates what the matching toolkit card already says.
// No figures, durations or results are claimed here.
const STEPS = [
  {
    key: "TNA",
    en: "Finding: the staff member knows the product, but struggles to link its benefits to what the customer needs. The gap is recommendation, not product knowledge.",
    th: "ผลที่พบ: พนักงานรู้จักสินค้าดี แต่ยังเชื่อมประโยชน์ของสินค้ากับความต้องการของลูกค้าไม่ได้ ช่องว่างอยู่ที่การแนะนำ ไม่ใช่ความรู้สินค้า",
  },
  {
    key: "Learning Materials",
    en: "Build a job aid that can be used on the floor. It follows four parts: product knowledge, key selling points, customer benefits, and selling application.",
    th: "ทำใบช่วยงานที่ใช้ได้หน้าเคาน์เตอร์ แบ่งเป็นสี่ส่วน: ความรู้สินค้า จุดขายสำคัญ ประโยชน์ต่อลูกค้า และการนำไปใช้ขาย",
  },
  {
    key: "Trainer Guide",
    en: "Run the session from the trainer guide. One session covers demonstration, guided practice and role-play, so the learner practises linking benefit to need.",
    th: "สอนตามคู่มือผู้สอน หนึ่งรอบประกอบด้วยการสาธิต ฝึกแบบมีผู้ช่วย และเล่นบทบาทสมมติ เพื่อฝึกเชื่อมประโยชน์กับความต้องการลูกค้า",
  },
  {
    key: "Practical Skills Assessment",
    en: "Observe the staff member with customers and score the behaviour on the five-level scale. Not observed is excluded, not scored as zero.",
    th: "สังเกตการพูดคุยกับลูกค้าและให้คะแนนพฤติกรรมตามระดับ 1 ถึง 5 ข้อที่ไม่ได้สังเกตจะไม่นับ ไม่ให้เป็นศูนย์",
  },
  {
    key: "Training Evaluation",
    en: "Check three levels: what was learned, whether it is applied on the floor, and the effect on the business. A real report states the period, the group and the comparison conditions.",
    th: "ตรวจสามระดับ: เรียนรู้อะไร นำไปใช้จริงหรือไม่ และผลต่อธุรกิจ รายงานจริงต้องระบุช่วงเวลา กลุ่ม และเงื่อนไขการเปรียบเทียบ",
  },
  {
    key: "Coaching & Follow-up",
    en: "Coach in a cycle: observe, give feedback, practise, follow up, re-assess. Then ask whether the gap is closed. If yes, record the competency as achieved. If not, add coaching or re-training, then re-assess.",
    th: "Coaching เป็นรอบ: สังเกต ให้ฟีดแบ็ก ฝึก ติดตาม และประเมินใหม่ จากนั้นถามว่าช่องว่างปิดแล้วหรือยัง ถ้าปิดแล้วให้บันทึกว่าทำได้ ถ้ายังให้ Coaching หรือฝึกซ้ำ แล้วประเมินใหม่",
  },
] as const;

export function CaseStepper() {
  const [active, setActive] = useState(0);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const last = STEPS.length - 1;

  function go(i: number, focus = false) {
    const next = Math.max(0, Math.min(last, i));
    setActive(next);
    if (focus) tabRefs.current[next]?.focus();
  }

  // Arrow keys move between steps, as expected for a tab list.
  function onKeyDown(e: React.KeyboardEvent) {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      go(active + 1, true);
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      go(active - 1, true);
    } else if (e.key === "Home") {
      e.preventDefault();
      go(0, true);
    } else if (e.key === "End") {
      e.preventDefault();
      go(last, true);
    }
  }

  const step = STEPS[active];
  const { lang } = useLang();
  const t = useT();
  // ชื่อขั้น (TNA, Coaching …) คงภาษาอังกฤษ (stepper.tabs KEEP-EN, D4)
  const enLang = lang === "th" ? "en" : undefined;

  return (
    <div className="mt-8">
      <div
        role="tablist"
        aria-label={t({ en: "Case study steps", th: tx("stepper.aria") })}
        onKeyDown={onKeyDown}
        className="flex flex-wrap gap-2"
        lang={enLang}
      >
        {STEPS.map((s, i) => {
          const selected = i === active;
          return (
            <button
              key={s.key}
              ref={(el) => {
                tabRefs.current[i] = el;
              }}
              role="tab"
              type="button"
              id={`case-tab-${i}`}
              aria-selected={selected}
              aria-controls="case-panel"
              tabIndex={selected ? 0 : -1}
              onClick={() => go(i)}
              className={`border px-4 py-2 font-mono text-[10px] uppercase tracking-widest transition-colors ${
                selected
                  ? "border-ink bg-ink text-ivory"
                  : "border-hairline bg-white text-ink-soft hover:border-ink"
              }`}
            >
              {i + 1}. {s.key}
            </button>
          );
        })}
      </div>

      <div
        role="tabpanel"
        id="case-panel"
        aria-labelledby={`case-tab-${active}`}
        aria-live="polite"
        className="mt-6 border border-hairline bg-white p-6 md:p-8"
      >
        {/* O-4: register entry ใหม่ "ขั้นตอนที่ {x} จาก {y}" (รออนุมัติจากเจ้าของ) ชื่อขั้นตอนคงอังกฤษ */}
        {lang === "th" ? (
          <p className="font-mono text-[10px] uppercase tracking-widest text-teal">
            <span lang="th">{`ขั้นตอนที่ ${active + 1} จาก ${STEPS.length}`}</span> · <span lang="en">{step.key}</span>
          </p>
        ) : (
          <p lang={enLang} className="font-mono text-[10px] uppercase tracking-widest text-teal">
            Step {active + 1} of {STEPS.length} · {step.key}
          </p>
        )}
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-ink-soft"><T en={step.en} th={step.th} /></p>
        <EnOnly>
          <p lang="th" className="mt-3 max-w-2xl font-thai text-base leading-relaxed text-stone">
            {step.th}
          </p>
        </EnOnly>
        <div className="mt-6 flex gap-3">
          <button
            type="button"
            onClick={() => go(active - 1)}
            disabled={active === 0}
            className="border border-ink px-4 py-2 font-mono text-[10px] uppercase tracking-widest transition-colors hover:bg-ink hover:text-ivory disabled:cursor-not-allowed disabled:opacity-40"
          >
            <T en="Previous" th={tx("stepper.prev")} />
          </button>
          <button
            type="button"
            onClick={() => go(active + 1)}
            disabled={active === last}
            className="border border-ink px-4 py-2 font-mono text-[10px] uppercase tracking-widest transition-colors hover:bg-ink hover:text-ivory disabled:cursor-not-allowed disabled:opacity-40"
          >
            <T en="Next" th={tx("stepper.next")} />
          </button>
        </div>
      </div>
    </div>
  );
}
