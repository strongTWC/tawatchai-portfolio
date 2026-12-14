"use client";

import { useState, type ReactNode } from "react";
import {
  scenarios,
  type Competency,
  type Localized,
  type Scenario,
} from "@/data/scenarios";
import { useLang } from "@/lib/i18n/provider";
import { contentLabel } from "@/i18n/labels";

// Practice tool. Client-only state: nothing is saved, no login, no database.

type View = "library" | "briefing" | "dialogue" | "result" | "scoring";

type Answer = {
  competency: Competency;
  score: 1 | 2 | 3;
  adjust: Localized;
};

const COPY = {
  th: {
    // "Illustrative" แสดงด้วยคำที่อนุมัติ (N7: ตัวอย่างประกอบ)
    tag: `${contentLabel.illustrative.th} · เครื่องมือฝึกซ้อม`,
    title: "ฝึกรับมือสถานการณ์หน้างาน",
    lead: "อ่านบทสนทนาจากหน้าเคาน์เตอร์ เลือกคำตอบที่คุณจะพูด แล้วดูจุดที่ทำได้ดีและจุดที่ควรปรับ",
    note: "คะแนนเป็นเครื่องมือฝึกซ้อม ไม่ใช่การประเมินพนักงานที่ผ่านการตรวจสอบ แบรนด์และลูกค้าในสถานการณ์เป็นเรื่องสมมติ",
    library: "รายการสถานการณ์",
    retail: "เคาน์เตอร์ขายหน้าร้าน",
    clinic: "คลินิก",
    role: "บทบาท",
    customer: "ลูกค้า",
    goal: "เป้าหมาย",
    start: "เริ่มฝึก",
    begin: "เริ่มบทสนทนา",
    back: "กลับ",
    lineOf: (n: number, t: number) => `บรรทัดที่ ${n} จาก ${t}`,
    choose: "เลือกคำตอบของคุณ",
    worked: "ทำได้ดี",
    adjust: "ควรปรับ",
    why: "เหตุผล",
    chosen: "คะแนนของคำตอบนี้",
    next: "ไปบรรทัดถัดไป",
    finish: "ดูผลลัพธ์",
    resultTitle: "ผลการฝึก",
    overall: "คะแนนเฉลี่ยรวม",
    bySkill: "คะแนนแยกตามทักษะ",
    toWork: "จุดที่ควรพัฒนา",
    noWork: "รอบนี้ไม่มีจุดที่ต้องปรับ",
    retry: "ฝึกใหม่",
    another: "เลือกสถานการณ์อื่น",
    howLink: "วิธีให้คะแนน",
    howTitle: "เกณฑ์ 3 · 2 · 1",
    s3: "ดีเยี่ยม รับฟัง ขอบเขตชัดเจน และพาลูกค้าไปต่อ",
    s2: "ใช้ได้ แต่พลาดจังหวะสำคัญ",
    s1: "ควรปรับปรุง ทำให้ลูกค้ากังวลหรือเสียความไว้วางใจ",
    howBody: "แต่ละคำตอบมีคะแนนเพียงหนึ่งค่า ไม่ได้มีถูกหรือผิดแบบสองทาง คำตอบที่สมเหตุสมผลก็ยังอาจพลาดจังหวะสำคัญได้",
    notValidated: "คะแนนนี้ไม่ใช่การประเมินที่ผ่านการตรวจสอบทางสถิติ และไม่ควรใช้ตัดสินพนักงาน",
    stepLabel: "ทักษะ",
  },
  en: {
    tag: "Illustrative · Practice tool",
    title: "Practise handling real floor situations",
    lead: "Read a counter conversation, choose what you would say, then see what worked and what to adjust.",
    note: "Scores are practice aids, not a validated assessment of staff. Brands and customers are fictional.",
    library: "Scenario library",
    retail: "Retail counter",
    clinic: "Clinic",
    role: "Role",
    customer: "Customer",
    goal: "Goal",
    start: "Start practice",
    begin: "Start the conversation",
    back: "Back",
    lineOf: (n: number, t: number) => `Line ${n} of ${t}`,
    choose: "Choose your reply",
    worked: "What worked",
    adjust: "What to adjust",
    why: "Why",
    chosen: "Score for this reply",
    next: "Next line",
    finish: "See result",
    resultTitle: "Your result",
    overall: "Overall average",
    bySkill: "Score by skill",
    toWork: "Points to work on",
    noWork: "No points to adjust this round.",
    retry: "Try again",
    another: "Pick another scenario",
    howLink: "How scoring works",
    howTitle: "The 3 · 2 · 1 scale",
    s3: "Excellent. Listens, sets clear limits, and moves the customer forward.",
    s2: "Acceptable, but misses an important opening.",
    s1: "Needs work. Makes the customer worried or weakens trust.",
    howBody: "Each reply carries one score. It is not a simple right or wrong. A reasonable reply can still miss an important opening.",
    notValidated: "These scores are not a statistically validated assessment and should not be used to judge staff.",
    stepLabel: "Skill",
  },
} as const;

const btnBase =
  "inline-flex items-center justify-center border border-ink px-5 py-3 font-mono text-xs uppercase tracking-widest transition-colors hover:bg-ink hover:text-ivory disabled:cursor-not-allowed disabled:opacity-40";
const labelCls = "font-mono text-[10px] uppercase tracking-widest text-stone-light";
const cardCls = "border border-hairline bg-white/60 p-6 md:p-8";

export default function PracticePage() {
  // D2: ใช้ภาษาจากตัวสลับกลาง (ค่าเริ่มต้น EN) ไม่มีตัวสลับในหน้าแล้ว (E2, E3)
  const { lang } = useLang();
  const [view, setView] = useState<View>("library");
  const [scenario, setScenario] = useState<Scenario | null>(null);
  const [nodeId, setNodeId] = useState("");
  const [answers, setAnswers] = useState<Answer[]>([]);
  const [picked, setPicked] = useState<number | null>(null);

  const c = COPY[lang];
  const tx = (l: Localized) => l[lang];
  // ชื่อทักษะ (competency) คงเป็นภาษาอังกฤษ (D4) ในโหมด TH ระบุ lang="en" (AC-6)
  const enTerm = (x: ReactNode) => (lang === "th" ? <span lang="en">{x}</span> : x);

  const node = scenario?.nodes.find((n) => n.id === nodeId) ?? null;

  function startScenario(s: Scenario) {
    setScenario(s);
    setNodeId(s.startNodeId);
    setAnswers([]);
    setPicked(null);
    setView("briefing");
  }

  function confirmReply() {
    if (!node || picked === null) return;
    const opt = node.options[picked];
    setAnswers((prev) => [
      ...prev,
      { competency: opt.competency, score: opt.score, adjust: opt.feedback.whatToAdjust },
    ]);
    setPicked(null);
    if (opt.nextNodeId) {
      setNodeId(opt.nextNodeId);
    } else {
      setView("result");
    }
  }

  function goLibrary() {
    setView("library");
    setPicked(null);
  }

  // Result aggregates. Each reply's score is averaged per competency.
  const bySkill = new Map<Competency, { sum: number; n: number }>();
  answers.forEach((a) => {
    const cur = bySkill.get(a.competency) ?? { sum: 0, n: 0 };
    bySkill.set(a.competency, { sum: cur.sum + a.score, n: cur.n + 1 });
  });
  const overall =
    answers.length > 0 ? answers.reduce((s, a) => s + a.score, 0) / answers.length : 0;
  const toWork = answers.filter((a) => a.score < 3);

  const libraryGroups: { key: "retail" | "clinic"; label: string }[] = [
    { key: "retail", label: c.retail },
    { key: "clinic", label: c.clinic },
  ];

  return (
    <div lang={lang === "th" ? "th" : undefined} className="mx-auto max-w-3xl px-6 pb-24 pt-28 md:pt-36">
      <div className="flex items-center justify-between gap-4">
        <p className={labelCls}>{c.tag}</p>
      </div>

      {view === "library" && (
        <section className="mt-6">
          <h1 className="font-serif text-4xl font-light tracking-tight md:text-5xl">{c.title}</h1>
          <p className="mt-4 text-base leading-relaxed text-stone">{c.lead}</p>
          <p className="mt-3 text-sm text-stone">{c.note}</p>
          <button
            type="button"
            onClick={() => setView("scoring")}
            className="mt-4 font-mono text-[10px] uppercase tracking-widest text-teal underline-offset-4 hover:underline"
          >
            {c.howLink}
          </button>

          <h2 className={`${labelCls} mt-12`}>{c.library}</h2>
          {libraryGroups.map((g) => {
            const items = scenarios.filter((s) => s.setting === g.key);
            if (items.length === 0) return null;
            return (
              <div key={g.key} className="mt-8">
                <p className="font-serif text-2xl tracking-tight">{g.label}</p>
                <ul className="mt-4 grid gap-4">
                  {items.map((s) => (
                    <li key={s.id}>
                      <button
                        type="button"
                        onClick={() => startScenario(s)}
                        className={`${cardCls} w-full text-left transition-colors hover:border-teal`}
                      >
                        <p className="text-lg leading-snug">{tx(s.title)}</p>
                        <p className="mt-2 text-sm text-stone">{tx(s.brand)}</p>
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </section>
      )}

      {view === "briefing" && scenario && (
        <section className="mt-6">
          <button type="button" onClick={goLibrary} className={`${btnBase} px-3 py-2 text-[10px]`}>
            {c.back}
          </button>
          <h1 className="mt-8 font-serif text-3xl font-light tracking-tight md:text-4xl">
            {tx(scenario.title)}
          </h1>
          <p className="mt-2 text-sm text-stone">{tx(scenario.brand)}</p>
          <dl className={`${cardCls} mt-8 grid gap-6`}>
            <div>
              <dt className={labelCls}>{c.role}</dt>
              <dd className="mt-2 text-base">{tx(scenario.role)}</dd>
            </div>
            <div>
              <dt className={labelCls}>{c.customer}</dt>
              <dd className="mt-2 text-base">{tx(scenario.customer)}</dd>
            </div>
            <div>
              <dt className={labelCls}>{c.goal}</dt>
              <dd className="mt-2 text-base">{tx(scenario.goal)}</dd>
            </div>
          </dl>
          <button
            type="button"
            onClick={() => setView("dialogue")}
            className={`${btnBase} mt-8`}
          >
            {c.begin}
          </button>
        </section>
      )}

      {view === "dialogue" && scenario && node && (
        <section className="mt-6">
          <div className="flex items-center justify-between gap-4">
            <button type="button" onClick={goLibrary} className={`${btnBase} px-3 py-2 text-[10px]`}>
              {c.back}
            </button>
            <p className={labelCls}>
              {c.lineOf(answers.length + 1, scenario.nodes.length)}
            </p>
          </div>

          <div className={`${cardCls} mt-8`}>
            <p className={labelCls}>{c.customer}</p>
            <p className="mt-3 text-lg leading-relaxed">{tx(node.customerLine)}</p>
          </div>

          <p className={`${labelCls} mt-10`}>{c.choose}</p>
          <ul className="mt-4 grid gap-3">
            {node.options.map((opt, i) => {
              const isPicked = picked === i;
              return (
                <li key={i}>
                  <button
                    type="button"
                    onClick={() => picked === null && setPicked(i)}
                    disabled={picked !== null && !isPicked}
                    aria-pressed={isPicked}
                    className={`w-full border px-5 py-4 text-left text-base leading-relaxed transition-colors ${
                      isPicked
                        ? "border-teal bg-teal/5"
                        : "border-hairline bg-white/60 hover:border-ink"
                    } disabled:opacity-40`}
                  >
                    {tx(opt.text)}
                  </button>
                </li>
              );
            })}
          </ul>

          {picked !== null && (
            <div aria-live="polite" className={`${cardCls} mt-8 grid gap-6`}>
              <div className="flex flex-wrap items-center justify-between gap-3">
                <p className={labelCls}>
                  {c.stepLabel}: {enTerm(node.options[picked].competency)}
                </p>
                <p className="font-mono text-xs text-teal">
                  {c.chosen}: {node.options[picked].score} / 3
                </p>
              </div>
              <div>
                <p className={labelCls}>{c.worked}</p>
                <p className="mt-2 text-base leading-relaxed">
                  {tx(node.options[picked].feedback.whatWorked)}
                </p>
              </div>
              <div>
                <p className={labelCls}>{c.adjust}</p>
                <p className="mt-2 text-base leading-relaxed">
                  {tx(node.options[picked].feedback.whatToAdjust)}
                </p>
              </div>
              <div>
                <p className={labelCls}>{c.why}</p>
                <p className="mt-2 text-base leading-relaxed">
                  {tx(node.options[picked].feedback.why)}
                </p>
              </div>
              <div>
                <button type="button" onClick={confirmReply} className={btnBase}>
                  {node.options[picked].nextNodeId ? c.next : c.finish}
                </button>
              </div>
            </div>
          )}
        </section>
      )}

      {view === "result" && scenario && (
        <section className="mt-6">
          <p className={labelCls}>{tx(scenario.title)}</p>
          <h1 className="mt-4 font-serif text-4xl font-light tracking-tight md:text-5xl">
            {c.resultTitle}
          </h1>
          <p className="mt-6 font-mono text-sm">
            {c.overall}: {overall.toFixed(1)} / 3
          </p>

          <h2 className={`${labelCls} mt-12`}>{c.bySkill}</h2>
          <ul className="mt-4 grid gap-5">
            {Array.from(bySkill.entries()).map(([skill, { sum, n }]) => {
              const avg = sum / n;
              return (
                <li key={skill}>
                  <div className="flex items-baseline justify-between gap-4 text-base">
                    <span>{enTerm(skill)}</span>
                    <span className="font-mono text-xs">{avg.toFixed(1)} / 3</span>
                  </div>
                  <div className="mt-2 h-1.5 w-full bg-hairline">
                    <div
                      className="h-full bg-teal"
                      style={{ width: `${(avg / 3) * 100}%` }}
                    />
                  </div>
                </li>
              );
            })}
          </ul>

          <h2 className={`${labelCls} mt-12`}>{c.toWork}</h2>
          {toWork.length === 0 ? (
            <p className="mt-4 text-base text-stone">{c.noWork}</p>
          ) : (
            <ul className="mt-4 grid gap-4">
              {toWork.map((a, i) => (
                <li key={i} className={cardCls}>
                  <p className={labelCls}>{enTerm(a.competency)}</p>
                  <p className="mt-2 text-base leading-relaxed">{tx(a.adjust)}</p>
                </li>
              ))}
            </ul>
          )}

          <p className="mt-6 text-sm text-stone">{c.notValidated}</p>

          <div className="mt-10 flex flex-wrap gap-3">
            <button type="button" onClick={() => startScenario(scenario)} className={btnBase}>
              {c.retry}
            </button>
            <button type="button" onClick={goLibrary} className={btnBase}>
              {c.another}
            </button>
          </div>
        </section>
      )}

      {view === "scoring" && (
        <section className="mt-6">
          <button type="button" onClick={goLibrary} className={`${btnBase} px-3 py-2 text-[10px]`}>
            {c.back}
          </button>
          <h1 className="mt-8 font-serif text-4xl font-light tracking-tight md:text-5xl">
            {c.howTitle}
          </h1>
          <p className="mt-6 text-base leading-relaxed">{c.howBody}</p>
          <ul className="mt-10 grid gap-4">
            <li className={cardCls}>
              <p className="font-mono text-sm">3 · {c.s3}</p>
            </li>
            <li className={cardCls}>
              <p className="font-mono text-sm">2 · {c.s2}</p>
            </li>
            <li className={cardCls}>
              <p className="font-mono text-sm">1 · {c.s1}</p>
            </li>
          </ul>
          <p className="mt-8 text-sm text-stone">{c.notValidated}</p>
        </section>
      )}
    </div>
  );
}
