"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { cn } from "@/lib/utils";
import {
  CATEGORIES, CIPD_STRUCTURES, DIRECTION_QUESTIONS, DIRECTION_ROUTES, HORIZONTAL_ROLES,
  LEVELS, SKILLS, SKILL_GAPS, SOURCES, VERTICAL_ROLES, type SkillCat,
} from "@/data/ld-guide";

const TABS = [
  { id: "landscape", th: "ภาพรวม" },
  { id: "roles", th: "สายอาชีพ" },
  { id: "skills", th: "ประเมินทักษะ" },
  { id: "direction", th: "ทิศทางของฉัน" },
  { id: "law", th: "กฎหมาย & ภาษี" },
] as const;
type TabId = (typeof TABS)[number]["id"];

const LABEL = "font-mono text-[10px] uppercase tracking-widest text-teal";
const CARD = "border border-hairline bg-white p-5 sm:p-6";
const BTN = "border border-hairline px-4 py-2 font-mono text-[10px] uppercase tracking-widest text-stone transition-colors hover:border-teal hover:text-teal";

function Bar({ pct, max = 100, tone = "teal", label }: { pct: number; max?: number; tone?: "teal" | "gold"; label: string }) {
  return (
    <div className="h-2 bg-hairline" role="img" aria-label={label}>
      <div className={cn("h-full", tone === "teal" ? "bg-teal" : "bg-gold")} style={{ width: `${Math.min(100, (pct / max) * 100)}%` }} />
    </div>
  );
}

/* ---------- 1. ภาพรวม ---------- */
function Landscape() {
  const [open, setOpen] = useState<string | null>(null);
  return (
    <div className="space-y-10">
      <div>
        <p className={LABEL}>โครงสร้างงาน L&amp;D ในองค์กร (CIPD, Learning and Skills at Work 2020)</p>
        <p className="mt-2 text-sm text-stone">แตะแต่ละแถวเพื่อดูว่าโครงสร้างนี้พาอาชีพไปทางไหน และพบได้ที่ไหนในไทย</p>
        <ul className="mt-5 space-y-3">
          {CIPD_STRUCTURES.map((s) => (
            <li key={s.id} className={CARD}>
              <button type="button" aria-expanded={open === s.id} onClick={() => setOpen(open === s.id ? null : s.id)} className="w-full text-left">
                <div className="flex items-baseline justify-between gap-4">
                  <span lang="th" className="font-thai text-base">{s.label}</span>
                  {s.pct !== undefined && <span className="font-mono text-xs text-teal">{s.pct}%</span>}
                </div>
                {s.pct !== undefined && <div className="mt-3"><Bar pct={s.pct} label={`${s.label} ${s.pct}%`} /></div>}
              </button>
              {open === s.id && (
                <div lang="th" className="mt-4 space-y-1 font-thai text-sm leading-relaxed text-stone">
                  <p><span className="text-ink">เส้นทาง:</span> {s.career}</p>
                  <p><span className="text-ink">ในไทย:</span> {s.thai}</p>
                </div>
              )}
            </li>
          ))}
        </ul>
        <p className="mt-3 text-xs text-stone-light">ตัวเลข 45% และ 41% มาจากการสำรวจในสหราชอาณาจักร (ไม่ใช่ข้อมูลตลาดไทย) โครงสร้างอื่นแสดงเป็นรูปแบบที่พบ ไม่มีตัวเลข</p>
      </div>

      <div>
        <p className={LABEL}>ช่องว่างทักษะ: ไทย เทียบเอเชียแปซิฟิก (PMAT / SHRM)</p>
        <p lang="th" className="mt-2 font-thai text-sm text-stone">สัดส่วนองค์กรที่รายงานช่องว่างทักษะระดับสูงในแต่ละด้าน (ไม่ใช่สัดส่วนพนักงาน)</p>
        <ul className="mt-5 space-y-5">
          {SKILL_GAPS.map((g) => (
            <li key={g.label} className={CARD}>
              <p lang="th" className="font-thai text-base">{g.label}</p>
              <div className="mt-3 space-y-2 font-mono text-[10px] uppercase tracking-widest text-stone">
                <div className="flex items-center gap-3"><span className="w-12">ไทย</span><div className="flex-1"><Bar pct={g.th} label={`ไทย ${g.th}%`} /></div><span className="w-8 text-right text-ink">{g.th}%</span></div>
                <div className="flex items-center gap-3"><span className="w-12">APAC</span><div className="flex-1"><Bar pct={g.apac} tone="gold" label={`APAC ${g.apac}%`} /></div><span className="w-8 text-right text-ink">{g.apac}%</span></div>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

/* ---------- 2. สายอาชีพ ---------- */
function Roles() {
  const [lv, setLv] = useState(0);
  const r = VERTICAL_ROLES[lv];
  const maxSal = VERTICAL_ROLES[VERTICAL_ROLES.length - 1].max;
  return (
    <div className="space-y-10">
      <div>
        <p className={LABEL}>เติบโตแนวตั้ง 4 ระดับ</p>
        <div role="tablist" aria-label="ระดับตำแหน่ง" className="mt-4 flex flex-wrap gap-2">
          {VERTICAL_ROLES.map((v, i) => (
            <button key={v.level} role="tab" aria-selected={lv === i} onClick={() => setLv(i)}
              className={cn("border px-4 py-2 font-mono text-[10px] uppercase tracking-widest", lv === i ? "border-teal bg-teal text-ivory" : "border-hairline text-stone hover:text-teal")}>
              {v.level}
            </button>
          ))}
        </div>
        <div className={cn(CARD, "mt-4")}>
          <h3 className="font-serif text-xl tracking-tight sm:text-2xl">{r.title}</h3>
          <ul lang="th" className="mt-4 list-disc space-y-1.5 pl-5 font-thai text-sm leading-relaxed text-stone">
            {r.tasks.map((t) => <li key={t}>{t}</li>)}
          </ul>
          <div className="mt-6">
            <div className="flex items-baseline justify-between font-mono text-[10px] uppercase tracking-widest text-stone">
              <span>เงินเดือนโดยประมาณ (บาท/เดือน)</span><span className="text-ink">{r.range}</span>
            </div>
            <div className="relative mt-2 h-2 bg-hairline" role="img" aria-label={`ช่วงเงินเดือน ${r.range}`}>
              <div className="absolute h-full bg-gold" style={{ left: `${(r.min / maxSal) * 100}%`, width: `${((r.max - r.min) / maxSal) * 100}%` }} />
            </div>
            <p lang="th" className="mt-2 font-thai text-xs text-stone-light">ตัวเลขผู้เขียนรวบรวมจากหน้าเงินเดือนของ JobsDB และประกาศงาน ยังไม่ได้ตรวจซ้ำทีละตำแหน่ง ใช้เป็นช่วงคร่าว ๆ เท่านั้น</p>
          </div>
          <Link href={r.link.href} className="mt-5 inline-block text-sm text-teal underline underline-offset-4">{r.link.label} →</Link>
        </div>
      </div>
      <div>
        <p className={LABEL}>ขยายแนวนอน 8 ทางเฉพาะทาง</p>
        <ul className="mt-4 grid gap-3 sm:grid-cols-2">
          {HORIZONTAL_ROLES.map((h) => (
            <li key={h.name} className={CARD}>
              <p className="font-serif text-lg tracking-tight">{h.name}</p>
              <p lang="th" className="mt-1 font-thai text-sm leading-relaxed text-stone">{h.desc}</p>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

/* ---------- 3. ประเมินทักษะ (44 ข้อ) + เรดาร์ ---------- */
function Radar({ values }: { values: { label: string; v: number }[] }) {
  const n = values.length, cx = 150, cy = 150, R = 105;
  const pt = (i: number, r: number) => {
    const a = (Math.PI * 2 * i) / n - Math.PI / 2;
    return [cx + r * Math.cos(a), cy + r * Math.sin(a)] as const;
  };
  const poly = values.map((d, i) => pt(i, (d.v / 5) * R).join(",")).join(" ");
  return (
    <svg viewBox="0 0 300 300" className="mx-auto w-full max-w-xs" role="img" aria-label={`เรดาร์ทักษะ: ${values.map((d) => `${d.label} ${d.v.toFixed(1)}`).join(", ")}`}>
      {[1, 2, 3, 4, 5].map((l) => (
        <polygon key={l} points={values.map((_, i) => pt(i, (l / 5) * R).join(",")).join(" ")} fill="none" stroke="#E6E1D6" strokeWidth="1" />
      ))}
      {values.map((_, i) => <line key={i} x1={cx} y1={cy} x2={pt(i, R)[0]} y2={pt(i, R)[1]} stroke="#E6E1D6" />)}
      <polygon points={poly} fill="#005F60" fillOpacity="0.18" stroke="#005F60" strokeWidth="2" />
      {values.map((d, i) => {
        const [x, y] = pt(i, R + 22);
        return <text key={d.label} x={x} y={y} fontSize="9" textAnchor="middle" dominantBaseline="middle" fill="#4A4A4A" className="font-thai">{d.label}</text>;
      })}
    </svg>
  );
}

function Skills() {
  const [score, setScore] = useState<Record<string, number>>({});
  const [cat, setCat] = useState<SkillCat | "all">("all");
  const [copied, setCopied] = useState(false);
  const get = (n: string) => score[n] ?? 3; // ค่าเริ่มต้นเป็นกลาง = 3

  const shown = SKILLS.filter((s) => cat === "all" || s.cat === cat);
  const radar = CATEGORIES.map((c) => {
    const list = SKILLS.filter((s) => s.cat === c.id);
    return { label: c.label, v: list.reduce((a, s) => a + get(s.name), 0) / list.length };
  });
  const ranked = useMemo(() => [...SKILLS].sort((a, b) => (score[a.name] ?? 3) - (score[b.name] ?? 3)), [score]);
  const touched = Object.keys(score).length;
  const gaps = ranked.filter((s) => (score[s.name] ?? 3) <= 2).slice(0, 3);
  const strengths = [...ranked].reverse().filter((s) => (score[s.name] ?? 3) >= 4).slice(0, 3);
  const plan = gaps.length
    ? `แผนพัฒนา 90 วัน (ร่าง)\n${gaps.map((g, i) => `${i + 1}. ${g.name}: เลือกหนึ่งกิจกรรมต่อสัปดาห์ แล้วประเมินซ้ำใน 4 สัปดาห์`).join("\n")}`
    : "ยังไม่มีทักษะที่ให้คะแนนต่ำกว่า 3 ปรับคะแนนก่อนเพื่อสร้างแผน";

  return (
    <div className="space-y-8">
      <p lang="th" className="font-thai text-sm leading-relaxed text-stone">รายการทักษะ 44 ข้อและสเกลคะแนนอ้างอิงจากคู่มือ Career Roadmap ของ The L&D Academy ให้คะแนน 1–5 (เริ่มต้นที่ 3 = กลาง ๆ) เป็นการประเมินตนเอง ไม่ใช่แบบทดสอบที่ผ่านการรับรอง ข้อมูลอยู่ในเบราว์เซอร์ ไม่ถูกบันทึกหรือส่งไปไหน</p>
      <div className="flex flex-wrap gap-2">
        <button type="button" onClick={() => setCat("all")} className={cn(BTN, cat === "all" && "border-teal text-teal")}>ทั้งหมด 44</button>
        {CATEGORIES.map((c) => <button key={c.id} type="button" onClick={() => setCat(c.id)} className={cn(BTN, cat === c.id && "border-teal text-teal")}>{c.label}</button>)}
      </div>
      <div className="grid gap-8 lg:grid-cols-5">
        <ul className="space-y-2 lg:col-span-3">
          {shown.map((s) => (
            <li key={s.name} className="flex flex-wrap items-center justify-between gap-3 border border-hairline bg-white px-4 py-3">
              <span className="text-sm">{s.name}{s.thaiPriority && <span lang="th" className="ml-2 font-thai text-[11px] text-gold">★ ไทยให้ความสำคัญ</span>}</span>
              <div role="radiogroup" aria-label={s.name} className="flex gap-1">
                {[1, 2, 3, 4, 5].map((n) => (
                  <button key={n} type="button" role="radio" aria-checked={get(s.name) === n} aria-label={`${n} ${LEVELS[n - 1]}`} onClick={() => setScore((p) => ({ ...p, [s.name]: n }))}
                    className={cn("h-8 w-8 border font-mono text-xs", get(s.name) === n ? "border-teal bg-teal text-ivory" : "border-hairline text-stone hover:border-teal")}>{n}</button>
                ))}
              </div>
            </li>
          ))}
        </ul>
        <aside className="space-y-5 lg:col-span-2">
          <div className={cn(CARD, "lg:sticky lg:top-24")}>
            <p className={LABEL}>ภาพรวม · ปรับแล้ว {touched}/44</p>
            <Radar values={radar} />
            <div lang="th" className="mt-4 space-y-2 font-thai text-sm text-stone">
              <p><span className="text-ink">จุดแข็ง:</span> {strengths.length ? strengths.map((s) => s.name).join(", ") : "ยังไม่มี (ไม่มีข้อที่ได้ 4–5)"}</p>
              <p><span className="text-ink">ช่องว่าง:</span> {gaps.length ? gaps.map((s) => s.name).join(", ") : "ยังไม่มี (ไม่มีข้อที่ได้ 1–2)"}</p>
            </div>
            <pre lang="th" className="mt-4 whitespace-pre-wrap border-t border-hairline pt-4 font-thai text-xs leading-relaxed text-stone">{plan}</pre>
            <div className="mt-4 flex flex-wrap gap-2">
              <button type="button" className={BTN} onClick={async () => { try { await navigator.clipboard.writeText(plan); setCopied(true); setTimeout(() => setCopied(false), 1500); } catch {} }}>{copied ? "คัดลอกแล้ว" : "คัดลอกแผน"}</button>
              <button type="button" className={BTN} onClick={() => setScore({})}>รีเซ็ต</button>
            </div>
            <Link href="/planner" className="mt-4 inline-block text-sm text-teal underline underline-offset-4">ลองเครื่องมือ Skill Gap Planner (ทักษะค้าปลีก 5 ข้อ) →</Link>
          </div>
        </aside>
      </div>
    </div>
  );
}

/* ---------- 4. ทิศทางของฉัน ---------- */
function Direction() {
  const [a, setA] = useState<Record<string, number>>({});
  const done = DIRECTION_QUESTIONS.every((q) => a[q.id]);
  const best = done ? [...DIRECTION_QUESTIONS].sort((x, y) => a[y.id] - a[x.id])[0] : null;
  const route = best ? DIRECTION_ROUTES[best.route] : null;
  return (
    <div className="space-y-6">
      <p lang="th" className="font-thai text-sm leading-relaxed text-stone">ตอบ 4 ข้อ (1 = ไม่ค่อยใช่, 5 = ใช่มาก) เพื่อดูว่าสายใดน่าลองก่อน เป็นแค่จุดเริ่มสำหรับสำรวจ ไม่ใช่ผลทดสอบบุคลิกภาพ ถ้าคะแนนเท่ากันจะแสดงสายแรกตามลำดับข้อ</p>
      <ol className="space-y-3">
        {DIRECTION_QUESTIONS.map((q, i) => (
          <li key={q.id} className={CARD}>
            <p lang="th" className="font-thai text-base"><span className="mr-3 font-mono text-xs text-teal">{String(i + 1).padStart(2, "0")}</span>{q.q}</p>
            <div role="radiogroup" aria-label={q.q} className="mt-3 flex gap-2">
              {[1, 2, 3, 4, 5].map((n) => (
                <button key={n} type="button" role="radio" aria-checked={a[q.id] === n} onClick={() => setA((p) => ({ ...p, [q.id]: n }))}
                  className={cn("h-10 w-10 border font-mono text-sm", a[q.id] === n ? "border-teal bg-teal text-ivory" : "border-hairline hover:border-teal")}>{n}</button>
              ))}
            </div>
          </li>
        ))}
      </ol>
      <div className="border border-gold/40 bg-ivory-soft p-6" aria-live="polite">
        <p className={LABEL}>สายที่น่าลองก่อน</p>
        {route ? (
          <>
            <p className="mt-3 font-serif text-xl tracking-tight sm:text-2xl">{route.title}</p>
            <p lang="th" className="mt-2 font-thai text-sm leading-relaxed text-stone">{route.desc}</p>
            <Link href={route.href} className="mt-3 inline-block text-sm text-teal underline underline-offset-4">{route.link} →</Link>
          </>
        ) : (
          <p lang="th" className="mt-3 font-thai text-sm text-stone">ตอบให้ครบ 4 ข้อ ({Object.keys(a).length}/4)</p>
        )}
        {done && <button type="button" onClick={() => setA({})} className={cn(BTN, "mt-4")}>เริ่มใหม่</button>}
      </div>
    </div>
  );
}

/* ---------- 5. กฎหมาย & ภาษี ---------- */
const MEASURES = [
  { name: "โควตาฝึกอบรม", detail: "นายจ้างที่มีลูกจ้าง 100 คนขึ้นไปต้องจัดฝึกอบรมอย่างน้อยร้อยละ 50 ของลูกจ้างต่อปี (พ.ร.บ.ส่งเสริมการพัฒนาฝีมือแรงงาน พ.ศ. 2545)", status: "ใช้อยู่ ตรวจเงื่อนไขกับ กพร." },
  { name: "หักค่าใช้จ่ายฝึกอบรม 200%", detail: "ค่าใช้จ่ายฝึกอบรมที่เข้าเงื่อนไขหักภาษีได้ 2 เท่า ต้องเป็นหลักสูตรและวิธีจัดตามที่กำหนด", status: "ใช้อยู่ ตรวจเงื่อนไขกับกรมสรรพากร" },
  { name: "มาตรการ STEM 250%", detail: "ตามหน้า STEMPlus ครอบคลุมค่าใช้จ่ายช่วง 2566–2568 (สิ้นสุด 31 ธ.ค. 2568)", status: "สิ้นสุดตามที่ประกาศ ตรวจก่อนว่ามีการขยายหรือไม่" },
];

function Law() {
  const [emp, setEmp] = useState("");
  const [trained, setTrained] = useState("");
  const [spend, setSpend] = useState("");
  const e = Math.floor(Number(emp)), t = Math.floor(Number(trained)), s = Number(spend);
  const okE = Number.isFinite(e) && e > 0, okT = trained === "" || (Number.isFinite(t) && t >= 0 && t <= e), okS = spend === "" || (Number.isFinite(s) && s >= 0);
  const subject = okE && e >= 100;
  const need = okE ? Math.ceil(e * 0.5) : 0;
  const fmt = (n: number) => n.toLocaleString("th-TH");
  const err = emp !== "" && !okE ? "ใส่จำนวนลูกจ้างเป็นเลขจำนวนเต็มมากกว่า 0" : !okT ? "จำนวนที่อบรมแล้วต้องไม่เกินจำนวนลูกจ้าง" : !okS ? "ค่าใช้จ่ายต้องเป็นตัวเลขไม่ติดลบ" : "";
  const input = "mt-1 w-full border border-hairline bg-white px-3 py-2 text-sm normal-case tracking-normal";
  return (
    <div className="space-y-8">
      <div className={CARD}>
        <p className={LABEL}>เครื่องคำนวณตัวอย่าง</p>
        <div className="mt-4 grid gap-4 sm:grid-cols-3">
          <label className="font-mono text-[10px] uppercase tracking-widest text-ink">ลูกจ้างทั้งหมด (คน)<input inputMode="numeric" value={emp} onChange={(x) => setEmp(x.target.value)} className={input} /></label>
          <label className="font-mono text-[10px] uppercase tracking-widest text-ink">อบรมแล้ว (คน)<input inputMode="numeric" value={trained} onChange={(x) => setTrained(x.target.value)} className={input} /></label>
          <label className="font-mono text-[10px] uppercase tracking-widest text-ink">ค่าอบรมที่เข้าเงื่อนไข (บาท)<input inputMode="decimal" value={spend} onChange={(x) => setSpend(x.target.value)} className={input} /></label>
        </div>
        <div aria-live="polite" lang="th" className="mt-5 space-y-2 font-thai text-sm leading-relaxed text-stone">
          {err ? <p role="alert" className="text-red-700">{err}</p> : okE ? (
            <>
              <p>{subject ? <>เข้าข่ายโควตา: ต้องอบรมอย่างน้อย <span className="text-ink">{fmt(need)} คน</span> ต่อปี{trained !== "" && <> (ทำแล้ว {fmt(t)} คน, {t >= need ? "ครบตามเกณฑ์" : `ขาดอีก ${fmt(need - t)} คน`})</>}</> : "ต่ำกว่า 100 คน ไม่เข้าข่ายโควตานี้ แต่ยังพัฒนาคนได้ตามปกติ"}</p>
              {spend !== "" && <p>ตัวอย่างการหัก 200%: ค่าอบรม {fmt(s)} บาท นับเป็นรายจ่ายหักภาษีได้ประมาณ <span className="text-ink">{fmt(s * 2)} บาท</span> หากเข้าเงื่อนไขครบ</p>}
            </>
          ) : <p>ใส่จำนวนลูกจ้างเพื่อเริ่มคำนวณ</p>}
          <p className="text-xs text-stone-light">ตัวอย่างเพื่อทำความเข้าใจ ไม่ใช่คำปรึกษาทางกฎหมายหรือภาษี โปรดยืนยันกับกรมพัฒนาฝีมือแรงงาน (กพร.) และกรมสรรพากร</p>
        </div>
      </div>
      <ul className="space-y-3">
        {MEASURES.map((m) => (
          <li key={m.name} className={CARD}>
            <div className="flex flex-wrap items-baseline justify-between gap-2"><p lang="th" className="font-thai text-base">{m.name}</p><span lang="th" className="font-thai text-xs text-gold">{m.status}</span></div>
            <p lang="th" className="mt-2 font-thai text-sm leading-relaxed text-stone">{m.detail}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function LdRoadmapPage() {
  const [tab, setTab] = useState<TabId>("landscape");
  return (
    <section data-testid="ld-roadmap-page" className="pb-24 pt-28 sm:pb-32 sm:pt-36">
      <div className="mx-auto max-w-5xl px-6 sm:px-10">
        <p className={cn(LABEL, "tracking-widest2")}>Insight · Interactive guide</p>
        <h1 className="mt-6 font-serif text-4xl font-light leading-[1.1] tracking-tight sm:text-5xl">
          L&amp;D career roadmap, <em className="italic text-teal">Thailand</em>
        </h1>
        <p lang="th" className="mt-6 max-w-2xl font-thai leading-relaxed text-stone">
          แผนที่เส้นทางอาชีพ Learning &amp; Development ในไทย สรุปจากคู่มือของ The L&amp;D Academy และข้อมูลที่ผู้เขียนรวบรวม ลองเล่นแต่ละส่วนเพื่อดูว่าตัวเองอยู่ตรงไหน
        </p>
        <p lang="th" className="mt-3 max-w-2xl font-thai text-sm text-stone-light">
          ตัวเลขทุกชุดมาจากแหล่งที่ระบุท้ายหน้า เป็นสรุปเพื่อประกอบการตัดสินใจ ควรตรวจกับแหล่งต้นทางก่อนใช้จริง
        </p>

        <div role="tablist" aria-label="หัวข้อ" className="mt-10 flex flex-wrap gap-2 border-b border-hairline pb-4">
          {TABS.map((t) => (
            <button key={t.id} role="tab" aria-selected={tab === t.id} onClick={() => setTab(t.id)} lang="th"
              className={cn("border px-4 py-2 font-thai text-sm transition-colors", tab === t.id ? "border-teal bg-teal text-ivory" : "border-hairline text-stone hover:text-teal")}>
              {t.th}
            </button>
          ))}
        </div>

        <div role="tabpanel" className="mt-10">
          {tab === "landscape" && <Landscape />}
          {tab === "roles" && <Roles />}
          {tab === "skills" && <Skills />}
          {tab === "direction" && <Direction />}
          {tab === "law" && <Law />}
        </div>

        <div className="mt-16 flex flex-col items-start justify-between gap-6 border border-hairline bg-ivory-soft p-8 md:flex-row md:items-center">
          <div>
            <p className={LABEL}>ลงมือต่อ</p>
            <p lang="th" className="mt-3 max-w-xl font-thai text-lg leading-snug">นำไปใช้จริงได้ด้วยแบบฟอร์ม TNA, แบบประเมิน และแบบติดตามผลใน Toolkit</p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row">
            <Link href="/toolkit" className="border border-ink bg-ink px-6 py-3 font-mono text-xs uppercase tracking-widest text-ivory hover:bg-transparent hover:text-ink">เปิด Toolkit</Link>
            <Link href="/practice" className="border border-hairline px-6 py-3 font-mono text-xs uppercase tracking-widest text-stone hover:text-ink">ฝึกสถานการณ์</Link>
          </div>
        </div>

        <div className="mt-12">
          <p className={LABEL}>แหล่งข้อมูล</p>
          <ul className="mt-4 space-y-2 text-sm text-stone">
            {SOURCES.map((s) => (
              <li key={s.href}><a href={s.href} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4 hover:text-teal">{s.label}</a></li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
