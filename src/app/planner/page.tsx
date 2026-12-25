"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";
import { EnOnly, T } from "@/lib/i18n/t";
import { fill, withEm } from "@/lib/i18n/format";
import { useLang } from "@/lib/i18n/provider";
import { tx } from "@/i18n/th";

// ทักษะ 5 ข้อ + ขั้นต่อไปที่แนะนำ (ลิงก์ไปเครื่องมือที่มีอยู่บนเว็บไซต์)
const SKILLS = [
  { id: "product", en: "Product knowledge", th: "ความรู้สินค้า", next: "Build a one-page job aid for the 3 products you explain most.", href: "/toolkit", link: "Toolkit: Training Presentation & Job Aid" },
  { id: "needs", en: "Understanding client needs", th: "การค้นหาความต้องการลูกค้า", next: "Practise opening questions with a role-play partner, then rate each other on a short checklist.", href: "/practice", link: "Practice tool: retail scenario" },
  { id: "recovery", en: "Service recovery and boundaries", th: "การแก้ปัญหาและขอบเขตวิชาชีพ", next: "Play the clinic scenario, then write when you would refer on instead of advise.", href: "/practice", link: "Practice tool: clinic scenario" },
  { id: "coaching", en: "Coaching and feedback", th: "การโค้ชและให้ฟีดแบค", next: "Observe one colleague for 15 minutes, give one specific positive and one adjustment, record it.", href: "/toolkit", link: "Toolkit: Coaching & Follow-up Form" },
  { id: "standards", en: "Standards and consistency", th: "มาตรฐานและความสม่ำเสมอ", next: "Turn the standard into a 1–5 observable rubric and score three real interactions.", href: "/toolkit", link: "Toolkit: Practical Skills Assessment" },
] as const;

const LEVELS = ["Not yet", "Learning", "With support", "Consistent", "Can coach others"];
// คำไทยของระดับ (ลำดับเดียวกับ LEVELS; ค่า 1–5 ที่ใช้คำนวณไม่เปลี่ยน)
const LEVELS_TH = [
  tx("planner.level.1"),
  tx("planner.level.2"),
  tx("planner.level.3"),
  tx("planner.level.4"),
  tx("planner.level.5"),
];
const NEXT_TH = {
  product: { next: tx("planner.next.product"), link: tx("planner.link.product") },
  needs: { next: tx("planner.next.needs"), link: tx("planner.link.needs") },
  recovery: { next: tx("planner.next.recovery"), link: tx("planner.link.recovery") },
  coaching: { next: tx("planner.next.coaching"), link: tx("planner.link.coaching") },
  standards: { next: tx("planner.next.standards"), link: tx("planner.link.standards") },
} as const;

export default function PlannerPage() {
  const [ratings, setRatings] = useState<Record<string, number>>({});
  const [target, setTarget] = useState(4);
  const [name, setName] = useState("");
  // ตั้งหลัง mount: หน้านี้ prerender ตอน build วันที่จึงไม่ตรงกับวันที่ผู้ชมเปิด (hydration mismatch)
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  const done = SKILLS.every((s) => ratings[s.id]);
  const rows = SKILLS.map((s) => ({ ...s, cur: ratings[s.id] ?? 0, gap: Math.max(0, target - (ratings[s.id] ?? 0)) }));
  const top = [...rows].sort((a, b) => b.gap - a.gap)[0];
  const { lang } = useLang();
  const th = lang === "th";
  const levels = th ? LEVELS_TH : LEVELS;
  // OD-5: โหมดไทยใช้ชื่อเดือนไทย ปี ค.ศ.
  const today = mounted && new Date().toLocaleDateString(th ? "th-TH-u-ca-gregory" : "en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  return (
    <section data-testid="planner-page" className="pb-24 pt-28 sm:pb-32 sm:pt-36">
      <div className="mx-auto max-w-4xl px-6 sm:px-10">
        <p className="font-mono text-xs uppercase tracking-widest2 text-teal">
          <T en="Illustrative · Self-assessment tool" th={tx("planner.tag")} />
        </p>
        <h1 className="mt-6 font-serif text-4xl font-light leading-[1.1] tracking-tight sm:text-5xl">
          <T
            en={
              <>
                Skill Gap &amp; <em className="italic text-teal">Coaching Planner</em>
              </>
            }
            th={withEm(tx("planner.title"), "italic text-teal")}
          />
        </h1>
        <p className="mt-6 max-w-2xl leading-relaxed text-stone">
          <T
            en="Rate yourself 1–5 on five retail skills, choose a target level and see where the gaps are."
            th={tx("planner.lead")}
          />
          <EnOnly>
            <span lang="th" className="font-thai"> ประเมินตนเอง 1–5 แล้วดูช่องว่างและขั้นตอนถัดไป</span>
          </EnOnly>
        </p>
        <p className="no-print mt-3 text-sm text-stone">
          <T
            en="Runs in your browser only. Nothing is saved or sent. A self-rating is a conversation starter, not a validated test."
            th={tx("planner.privacy")}
          />
        </p>

        <div className="no-print mt-10 flex flex-wrap items-center gap-x-8 gap-y-4 border-y border-hairline py-5">
          <label className="flex items-center gap-3 font-mono text-[10px] uppercase tracking-widest text-ink">
            <T en="Target level" th={tx("planner.targetLabel")} />
            <select
              value={target}
              onChange={(e) => setTarget(Number(e.target.value))}
              className="border border-hairline bg-white px-3 py-2 text-sm normal-case tracking-normal"
            >
              {[3, 4, 5].map((n) => (
                <option key={n} value={n}>
                  {n} — {levels[n - 1]}
                </option>
              ))}
            </select>
          </label>
          <label className="flex items-center gap-3 font-mono text-[10px] uppercase tracking-widest text-ink">
            <T en="Name (optional, for the printout)" th={tx("planner.nameLabel")} />
            <input
              value={name}
              onChange={(e) => setName(e.target.value.slice(0, 60))}
              className="border border-hairline bg-white px-3 py-2 text-sm normal-case tracking-normal"
            />
          </label>
        </div>

        <ol className="no-print mt-8 space-y-6">
          {SKILLS.map((s, i) => (
            <li key={s.id} className="border border-hairline bg-white p-5 sm:p-6">
              <p className="font-serif text-xl tracking-tight">
                <span className="mr-3 font-mono text-xs text-teal">{String(i + 1).padStart(2, "0")}</span>
                {/* D4: โหมด TH แสดงชื่อทักษะภาษาไทยอย่างเดียว; โหมด EN เหมือนเดิม (D3) */}
                <T en={<>{s.en} <span lang="th" className="font-thai text-base text-stone">· {s.th}</span></>} th={s.th} />
              </p>
              <div role="radiogroup" aria-label={th ? s.th : s.en} className="mt-4 grid grid-cols-5 gap-2">
                {levels.map((label, n) => {
                  const on = ratings[s.id] === n + 1;
                  return (
                    <button
                      key={n}
                      type="button"
                      role="radio"
                      aria-checked={on}
                      onClick={() => setRatings((r) => ({ ...r, [s.id]: n + 1 }))}
                      className={cn(
                        "border px-1 py-3 text-center transition-colors",
                        on ? "border-teal bg-teal text-ivory" : "border-hairline hover:border-teal hover:text-teal"
                      )}
                    >
                      <span className="block font-serif text-lg">{n + 1}</span>
                      <span className="mt-1 block font-mono text-[9px] uppercase leading-tight tracking-wider">{label}</span>
                    </button>
                  );
                })}
              </div>
            </li>
          ))}
        </ol>

        <div className="mt-12 border border-gold/40 bg-ivory-soft p-6 sm:p-8" data-testid="planner-result">
          <p className="font-mono text-[10px] uppercase tracking-widest text-teal">
            {th ? (
              <>
                สรุป{name ? ` · ${name}` : ""}{today ? ` · ${today}` : ""}
              </>
            ) : (
              <>
                Summary{name ? ` · ${name}` : ""}{today ? ` · ${today}` : ""}
              </>
            )}
          </p>
          {!done ? (
            <p className="mt-4 text-sm text-stone">
              {th ? (
                fill(tx("planner.incomplete"), { n: Object.keys(ratings).length })
              ) : (
                <>Rate all five skills to see your gaps ({Object.keys(ratings).length}/5 done).</>
              )}
            </p>
          ) : (
            <>
              <ul className="mt-6 space-y-5">
                {rows.map((r) => (
                  <li key={r.id}>
                    <div className="flex items-baseline justify-between text-sm">
                      <span><T en={r.en} th={r.th} /></span>
                      <span className="font-mono text-xs text-stone">
                        {th ? (
                          <>
                            {r.cur} / เป้าหมาย {target}
                            {r.gap > 0 ? ` · ช่องว่าง ${r.gap}` : " · ถึงเป้าหมาย"}
                          </>
                        ) : (
                          <>
                            {r.cur} / target {target}
                            {r.gap > 0 ? ` · gap ${r.gap}` : " · on target"}
                          </>
                        )}
                      </span>
                    </div>
                    <div className="relative mt-2 h-2 bg-hairline" role="img" aria-label={
                        th
                          ? fill(tx("planner.barAria"), { th: r.th, cur: r.cur, target })
                          : `${r.en}: level ${r.cur} of 5, target ${target}`
                      }>
                      <div className="h-full bg-teal" style={{ width: `${(r.cur / 5) * 100}%` }} />
                      <span className="absolute -top-1 h-4 w-px bg-gold" style={{ left: `${(target / 5) * 100}%` }} />
                    </div>
                  </li>
                ))}
              </ul>
              <div className="mt-8 border-t border-hairline pt-6">
                <p className="font-mono text-[10px] uppercase tracking-widest text-teal">
                  <T en="Suggested next step" th={tx("planner.nextLabel")} />
                </p>
                {top.gap > 0 ? (
                  <>
                    <p className="mt-3 font-serif text-xl tracking-tight">
                      {th ? (
                        fill(tx("planner.startWith"), { skill_th: top.th, gap: top.gap })
                      ) : (
                        <>
                          Start with {top.en.toLowerCase()} (gap {top.gap})
                        </>
                      )}
                    </p>
                    <p className="mt-2 max-w-2xl text-sm leading-relaxed text-stone">
                      <T en={top.next} th={NEXT_TH[top.id].next} />
                    </p>
                    <Link href={top.href} className="no-print mt-3 inline-block text-sm text-teal underline underline-offset-4">
                      <T en={top.link} th={NEXT_TH[top.id].link} /> →
                    </Link>
                    <p className="mt-4 text-sm text-stone">
                      <T en="Plan: one 15-minute practice a week, then re-rate in four weeks." th={tx("planner.plan")} />
                    </p>
                  </>
                ) : (
                  <p className="mt-3 text-sm leading-relaxed text-stone">
                    <T
                      en="All five skills are at or above the target. Next step: coach a colleague on your strongest skill and record it with the Coaching & Follow-up Form."
                      th={tx("planner.allOnTarget")}
                    />
                  </p>
                )}
              </div>
              <p className="mt-6 text-xs text-stone">
                <T en="Self-assessment · Illustrative · Not a validated test" th={tx("planner.footer")} />
              </p>
              <div className="no-print mt-6 flex flex-wrap gap-3">
                <button type="button" onClick={() => window.print()} className="border border-ink bg-ink px-6 py-3 font-mono text-xs uppercase tracking-widest text-ivory hover:bg-transparent hover:text-ink">
                  <T en="Print / Save as PDF" th={tx("planner.print")} />
                </button>
                <button type="button" onClick={() => { setRatings({}); setName(""); }} className="border border-hairline px-6 py-3 font-mono text-xs uppercase tracking-widest text-stone hover:text-ink">
                  <T en="Reset" th={tx("planner.reset")} />
                </button>
              </div>
            </>
          )}
        </div>
      </div>
    </section>
  );
}
