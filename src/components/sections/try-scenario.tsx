"use client";

import { useState } from "react";
import { Reveal } from "@/components/layout/reveal";
import { ArrowButton } from "@/components/ui/arrow-button";
import { scenarios, type Score } from "@/data/scenarios";
import { cn } from "@/lib/utils";

// โจทย์ 1 ข้อบนหน้าแรก: ใช้ข้อมูลเดียวกับ /practice (สถานการณ์แรก บรรทัดแรก) ไม่สร้างเนื้อหาใหม่
const scenario = scenarios[0];
const node = scenario.nodes.find((n) => n.id === scenario.startNodeId) ?? scenario.nodes[0];

// สลับลำดับตัวเลือก ไม่ให้คำตอบที่ดีที่สุดอยู่บนสุดเสมอ (ลำดับคงที่ เพื่อไม่ให้ SSR/CSR ไม่ตรงกัน)
const ORDER = [1, 0, 2] as const;

const SCORE_LABEL: Record<Score, string> = { 3: "Excellent", 2: "Acceptable", 1: "Needs work" };
// ใช้สีจาก token ที่มีอยู่แล้วเท่านั้น (ไม่เพิ่มสีใหม่ใน design system)
const SCORE_CLASS: Record<Score, string> = { 3: "text-teal", 2: "text-ink", 1: "text-ink" };

export function TryScenario() {
  const [picked, setPicked] = useState<number | null>(null);
  const opt = picked === null ? null : node.options[picked];

  return (
    <section data-testid="try-scenario-section" aria-labelledby="try-scenario-title" className="pb-20 lg:pb-28">
      <div className="mx-auto max-w-7xl px-6 sm:px-10 lg:px-16">
        <Reveal>
          <div className="grid grid-cols-1 gap-10 border border-hairline bg-ivory-soft p-6 sm:p-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-4">
              <p className="font-mono text-[10px] uppercase tracking-widest text-teal">Try it · 20 seconds</p>
              <h2 id="try-scenario-title" className="mt-4 font-serif text-2xl tracking-tight sm:text-3xl">
                Try a retail training scenario I designed
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-stone">
                An interactive learning exercise inspired by frontline retail experience.
              </p>
              <p data-testid="try-scenario-note" className="mt-4 border-l-2 border-hairline pl-3 text-xs leading-relaxed text-stone">
                Fictional scenario for skills practice, not a validated assessment.
              </p>
            </div>

            <div className="lg:col-span-8">
              <p className="mb-3 text-xs text-stone">
                {scenario.brand.en} · You are the {scenario.role.en}
              </p>
              <blockquote className="border-l-2 border-teal bg-ivory px-5 py-4 text-base leading-relaxed text-ink-soft">
                &ldquo;{node.customerLine.en}&rdquo;
              </blockquote>

              <div className="mt-6 space-y-3" role="group" aria-label="Choose your reply">
                {ORDER.map((i) => {
                  const o = node.options[i];
                  const isPicked = picked === i;
                  return (
                    <button
                      key={i}
                      type="button"
                      data-testid="try-scenario-option"
                      disabled={picked !== null}
                      aria-pressed={isPicked}
                      onClick={() => setPicked(i)}
                      className={cn(
                        "block min-h-[44px] w-full border px-5 py-4 text-left text-sm leading-relaxed transition-colors duration-300",
                        isPicked
                          ? "border-teal bg-teal-wash text-ink"
                          : "border-hairline bg-ivory text-ink-soft enabled:hover:border-teal",
                        picked !== null && !isPicked && "opacity-50"
                      )}
                    >
                      {o.text.en}
                    </button>
                  );
                })}
              </div>

              <div aria-live="polite" className="min-h-[1px]">
                {opt && (
                  <div data-testid="try-scenario-feedback" className="mt-6 border-t border-hairline pt-6">
                    <p className="flex flex-wrap items-center gap-3 text-sm">
                      <span className={cn("font-medium", SCORE_CLASS[opt.score])}>
                        {opt.score}/3 · {SCORE_LABEL[opt.score]}
                      </span>
                      <span className="rounded-full bg-teal-wash px-3 py-1 text-xs text-teal">{opt.competency}</span>
                    </p>
                    <dl className="mt-4 grid grid-cols-1 gap-x-6 gap-y-2 text-sm leading-relaxed sm:grid-cols-[8rem_1fr]">
                      <dt className="text-stone">What worked</dt>
                      <dd className="text-ink-soft">{opt.feedback.whatWorked.en}</dd>
                      <dt className="text-stone">What to adjust</dt>
                      <dd className="text-ink-soft">{opt.feedback.whatToAdjust.en}</dd>
                      <dt className="text-stone">Why</dt>
                      <dd className="text-ink-soft">{opt.feedback.why.en}</dd>
                    </dl>
                    <div className="mt-6 flex flex-wrap items-center gap-4">
                      <ArrowButton href="/practice" variant="teal" testId="try-scenario-full-button">
                        Play the full scenario
                      </ArrowButton>
                      <button
                        type="button"
                        data-testid="try-scenario-reset"
                        onClick={() => setPicked(null)}
                        className="min-h-[44px] px-2 font-mono text-xs uppercase tracking-widest text-stone underline-offset-4 hover:text-ink hover:underline"
                      >
                        Try another reply
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
