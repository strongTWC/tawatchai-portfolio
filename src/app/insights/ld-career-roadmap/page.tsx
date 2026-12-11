"use client";

import Link from "next/link";
import { useState } from "react";
import { cn } from "@/lib/utils";
import {
  ACADEMY_SKILLS, ACADEMY_SOURCE_URL, CIPD_STRUCTURES, COMPETENCIES, DIRECTION_QUESTIONS, DIRECTION_ROUTES, LEVELS, LEVEL_HINT,
  PILLARS, SKILL_GAPS, SOURCES, VERTICAL_ROLES, type Pillar,
} from "@/data/ld-guide";
import { useLang } from "@/lib/i18n/provider";
import { txEn as e } from "@/i18n/th";
import {
  CHECKLIST_LEVELS_EN, CIPD_EN, COMPETENCY_DESC_EN, DIRECTION_Q_EN, LEVEL_HINT_EN, MEASURES_EN, PILLARS_EN, ROLES_EN, ROUTES_EN,
  SKILL_GAPS_EN, SOURCES_EN,
} from "@/i18n/en/ld-guide.en";

/**
 * C-19 (E5): โหมด EN แสดงฉบับอังกฤษ โหมด TH แสดงต้นฉบับไทยเหมือนเดิม
 * th = ข้อความไทยเดิม, en = คำแปลจาก register; ft = คลาสฟอนต์ไทยเฉพาะโหมด TH; lt = lang ของข้อความไทย
 */
function useRoadmapLang() {
  const { lang } = useLang();
  const isEn = lang === "en";
  return {
    isEn,
    t: <V,>(th: V, en: V): V => (isEn ? en : th),
    ft: isEn ? "" : "font-thai",
    lt: isEn ? undefined : ("th" as const),
    // ข้อความอังกฤษที่คงไว้ในโหมด TH (ชื่อสมรรถนะ ชื่อตำแหน่ง ฯลฯ) ระบุ lang="en"
    le: isEn ? undefined : ("en" as const),
  };
}

const TABS = [
  { id: "landscape", th: "ภาพรวม", en: e("roadmap.tab.landscape") },
  { id: "roles", th: "สายอาชีพ", en: e("roadmap.tab.roles") },
  { id: "skills", th: "ประเมิน 12 สมรรถนะ", en: e("roadmap.tab.skills") },
  { id: "direction", th: "ทิศทางของฉัน", en: e("roadmap.tab.direction") },
  { id: "law", th: "กฎหมาย & ภาษี", en: e("roadmap.tab.law") },
] as const;
type TabId = (typeof TABS)[number]["id"];

const LABEL = "font-mono text-[10px] uppercase tracking-widest text-teal";
const CARD = "border border-hairline bg-white p-5 sm:p-6";
const BTN = "border border-hairline px-4 py-2 font-mono text-[10px] uppercase tracking-widest text-stone transition-colors hover:border-teal hover:text-teal";

function Bar({ pct, max = 100, tone = "teal", label, lang }: { pct: number; max?: number; tone?: "teal" | "gold"; label: string; lang?: "en" }) {
  return (
    <div className="h-2 bg-hairline" role="img" aria-label={label} lang={lang}>
      <div className={cn("h-full", tone === "teal" ? "bg-teal" : "bg-gold")} style={{ width: `${Math.min(100, (pct / max) * 100)}%` }} />
    </div>
  );
}

/* ---------- 1. ภาพรวม ---------- */
function Landscape() {
  const [open, setOpen] = useState<string | null>(null);
  const { t, ft, lt, le } = useRoadmapLang();
  const [thaiLabel, thaiAria] = e("roadmap.gaps.th").split(" / ");
  return (
    <div className="space-y-10">
      <div>
        <p className={LABEL}>{t("โครงสร้างงาน L&D ในองค์กร (CIPD, Learning and Skills at Work 2020)", e("roadmap.cipd.label"))}</p>
        <p lang={lt} className={cn("mt-2 text-sm text-stone", ft)}>
          {t("แตะแต่ละแถวเพื่อดูความหมายต่อเส้นทางอาชีพ (ข้อความอธิบายเป็นความเห็นของผู้เขียน)", e("roadmap.cipd.hint"))}
        </p>
        <ul className="mt-5 space-y-3">
          {CIPD_STRUCTURES.map((s) => {
            const label = t(s.label, CIPD_EN[s.id].label);
            return (
            <li key={s.id} className={CARD}>
              <button type="button" aria-expanded={open === s.id} onClick={() => setOpen(open === s.id ? null : s.id)} className="w-full text-left">
                <div className="flex items-baseline justify-between gap-4">
                  <span lang={lt} className={cn("text-base", ft)}>{label}</span>
                  <span className="font-mono text-xs text-teal">{s.pct}%</span>
                </div>
                <div className="mt-3"><Bar pct={s.pct} max={30} label={`${label} ${s.pct}%`} /></div>
              </button>
              {open === s.id && <p lang={lt} className={cn("mt-4 text-sm leading-relaxed text-stone", ft)}>{t(s.note, CIPD_EN[s.id].note)}</p>}
            </li>
            );
          })}
        </ul>
        <p lang={lt} className={cn("mt-3 text-xs text-stone-light", ft)}>
          {t(
            "ทุกองค์กร n=1,217 ส่วนใหญ่อยู่ในสหราชอาณาจักร ไม่ใช่ข้อมูลตลาดไทย ในองค์กรขนาดเล็ก 36% ไม่มีฝ่าย L&D (งานอยู่กับฝ่ายปฏิบัติการหรือผู้จัดการ) ส่วนองค์กรใหญ่ 41% มีฝ่ายเฉพาะทางภายใน HR",
            e("roadmap.cipd.footnote"),
          )}
        </p>
      </div>

      <div>
        <p className={LABEL}>{t("ช่องว่างทักษะ: ไทย เทียบเอเชียแปซิฟิก (PMAT / SHRM)", e("roadmap.gaps.label"))}</p>
        <p lang={lt} className={cn("mt-2 text-sm text-stone", ft)}>
          {t("สัดส่วนองค์กรที่รายงานช่องว่างทักษะระดับสูงในแต่ละด้าน (ไม่ใช่สัดส่วนพนักงาน)", e("roadmap.gaps.hint"))}
        </p>
        <ul className="mt-5 space-y-5">
          {SKILL_GAPS.map((g, i) => (
            <li key={i} className={CARD}>
              <p lang={lt} className={cn("text-base", ft)}>{t(g.label, SKILL_GAPS_EN[i])}</p>
              <div className="mt-3 space-y-2 font-mono text-[10px] uppercase tracking-widest text-stone">
                <div className="flex items-center gap-3"><span className="w-12">{t("ไทย", thaiLabel)}</span><div className="flex-1"><Bar pct={g.th} label={t(`ไทย ${g.th}%`, thaiAria.replace("{n}", String(g.th)))} /></div><span className="w-8 text-right text-ink">{g.th}%</span></div>
                <div className="flex items-center gap-3"><span className="w-12" lang={le}>APAC</span><div className="flex-1"><Bar pct={g.apac} tone="gold" label={`APAC ${g.apac}%`} lang={le} /></div><span className="w-8 text-right text-ink">{g.apac}%</span></div>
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
  const { t, ft, lt, le } = useRoadmapLang();
  const rEn = ROLES_EN[lv];
  return (
    <div className="space-y-8">
      <div>
        <p className={LABEL}>{t("เติบโตแนวตั้ง 3 ระดับ", e("roadmap.roles.label"))}</p>
        <div role="tablist" aria-label={t("ระดับตำแหน่ง", e("roadmap.roles.tabAria"))} className="mt-4 flex flex-wrap gap-2">
          {VERTICAL_ROLES.map((v, i) => (
            <button key={v.level} role="tab" aria-selected={lv === i} onClick={() => setLv(i)}
              className={cn("border px-4 py-2 font-mono text-[10px] uppercase tracking-widest", lv === i ? "border-teal bg-teal text-ivory" : "border-hairline text-stone hover:text-teal")}>
              {t(v.level, ROLES_EN[i].level)}
            </button>
          ))}
        </div>
        <div className={cn(CARD, "mt-4")}>
          <h3 lang={le} className="font-serif text-xl tracking-tight sm:text-2xl">{r.title}</h3>
          <ul lang={lt} className={cn("mt-4 list-disc space-y-1.5 pl-5 text-sm leading-relaxed text-stone", ft)}>
            {t(r.tasks, rEn.tasks).map((task, i) => <li key={i}>{task}</li>)}
          </ul>
          <div className="mt-6">
            <div className="flex items-baseline justify-between font-mono text-[10px] uppercase tracking-widest text-stone">
              <span>{t("เงินเดือนโดยประมาณ (บาท/เดือน)", e("roadmap.roles.salaryLabel"))}</span><span className="text-ink">{t(r.range, rEn.range)}</span>
            </div>
            <div className="relative mt-2 h-2 bg-hairline" role="img" aria-label={t(`ช่วงเงินเดือน ${r.range}`, e("roadmap.roles.salaryAria").replace("{range}", rEn.range))}>
              <div className="absolute h-full bg-gold" style={{ left: `${(r.min / maxSal) * 100}%`, width: `${((r.max - r.min) / maxSal) * 100}%` }} />
            </div>
            <p lang={lt} className={cn("mt-2 text-xs text-stone-light", ft)}>
              {t(
                "ช่วงตัวเลขที่ผู้เขียนรวบรวมจากหน้าเงินเดือนและประกาศงานบน JobsDB ยังไม่ได้ตรวจซ้ำทีละตำแหน่ง ใช้เป็นภาพคร่าว ๆ เท่านั้น ชื่อตำแหน่งและเงินเดือนต่างกันไปตามบริษัท",
                e("roadmap.roles.salaryNote"),
              )}
            </p>
          </div>
          <Link href={r.link.href} className="mt-5 inline-block text-sm text-teal underline underline-offset-4">{t(r.link.label, rEn.link)} →</Link>
        </div>
      </div>
      <p lang={lt} className={cn("text-sm leading-relaxed text-stone", ft)}>
        {t(
          'นอกจากการขึ้นระดับ ยังเติบโตแนวนอนได้ด้วยการเจาะลึกด้านที่ตลาดต้องการ เช่น การออกแบบการเรียนรู้ การเรียนรู้ดิจิทัล การโค้ช และการพัฒนาภาวะผู้นำ ลองดูว่าสนใจด้านไหนในแท็บ "ทิศทางของฉัน"',
          e("roadmap.roles.horizontal"),
        )}
      </p>
    </div>
  );
}

/* ---------- 3. ประเมิน 12 สมรรถนะ + เรดาร์ ---------- */
function Radar({ values, max }: { values: { label: string; v: number }[]; max: number }) {
  const { isEn, ft } = useRoadmapLang();
  const radarPrefix = e("roadmap.radarAria").split("{label}")[0];
  const n = values.length, cx = 150, cy = 150, R = 105;
  const pt = (i: number, r: number) => {
    const a = (Math.PI * 2 * i) / n - Math.PI / 2;
    return [cx + r * Math.cos(a), cy + r * Math.sin(a)] as const;
  };
  const poly = values.map((d, i) => pt(i, (d.v / max) * R).join(",")).join(" ");
  return (
    <svg viewBox="0 0 300 300" className="mx-auto w-full max-w-xs" role="img" aria-label={`${isEn ? radarPrefix : "เรดาร์ทักษะ: "}${values.map((d) => `${d.label} ${d.v.toFixed(1)}`).join(", ")}`}>
      {Array.from({ length: max }, (_, k) => k + 1).map((l) => (
        <polygon key={l} points={values.map((_, i) => pt(i, (l / max) * R).join(",")).join(" ")} fill="none" stroke="#E6E1D6" strokeWidth="1" />
      ))}
      {values.map((_, i) => <line key={i} x1={cx} y1={cy} x2={pt(i, R)[0]} y2={pt(i, R)[1]} stroke="#E6E1D6" />)}
      <polygon points={poly} fill="#005F60" fillOpacity="0.18" stroke="#005F60" strokeWidth="2" />
      {values.map((d, i) => {
        const [x, y] = pt(i, R + 22);
        return <text key={d.label} x={x} y={y} fontSize="9" textAnchor="middle" dominantBaseline="middle" fill="#4A4A4A" className={ft || undefined}>{d.label}</text>;
      })}
    </svg>
  );
}

/* ---------- รายการ 44 ทักษะ (The L&D Academy) ---------- */
function AcademySkills() {
  // 0 = ยังไม่ประเมิน, 1 = ควรพัฒนา, 2 = พอใช้, 3 = แข็งแรง
  const [lv, setLv] = useState<Record<string, number>>({});
  const tone = ["border-hairline text-stone", "border-gold text-gold", "border-teal/50 text-teal", "border-teal bg-teal text-ivory"];
  const { t, ft, lt, le } = useRoadmapLang();
  const name = t(["ยังไม่ประเมิน", "ควรพัฒนา", "พอใช้", "แข็งแรง"], CHECKLIST_LEVELS_EN);
  const count = (n: number) => ACADEMY_SKILLS.filter((k) => (lv[k] ?? 0) === n).length;
  return (
    <details className="border border-hairline bg-white p-5 sm:p-6">
      <summary className="cursor-pointer font-mono text-[10px] uppercase tracking-widest text-teal">
        {t("เช็กลิสต์ 44 ทักษะ L&D", e("roadmap.checklist.summary"))}
      </summary>
      <p lang={lt} className={cn("mt-4 text-sm leading-relaxed text-stone", ft)}>
        {t(
          "แตะแต่ละทักษะเพื่อสลับระดับ: ยังไม่ประเมิน → ควรพัฒนา → พอใช้ → แข็งแรง เป็นการประเมินตนเอง ข้อมูลอยู่ในเบราว์เซอร์เท่านั้น",
          e("roadmap.checklist.hint"),
        )}
      </p>
      {/* รายการ 44 ทักษะ (© The L&D Academy) คงภาษาอังกฤษตามสัญญาอนุญาต */}
      <ul lang={le} className="mt-4 flex flex-wrap gap-2">
        {ACADEMY_SKILLS.map((k) => {
          const n = lv[k] ?? 0;
          return (
            <li key={k}>
              <button type="button" aria-label={`${k}: ${name[n]}`} onClick={() => setLv((p) => ({ ...p, [k]: (n + 1) % 4 }))}
                className={cn("border px-3 py-2 text-left text-xs transition-colors", tone[n])}>
                {k}
              </button>
            </li>
          );
        })}
      </ul>
      <p lang={lt} className={cn("mt-4 text-xs text-stone", ft)}>
        {name[3]} {count(3)} · {name[2]} {count(2)} · {name[1]} {count(1)} · {name[0]} {count(0)}
        <button type="button" onClick={() => setLv({})} className="ml-3 text-teal underline underline-offset-4">{t("รีเซ็ต", e("reset"))}</button>
      </p>
      {/* เครดิตตามสัญญาอนุญาต: โหมด EN ข้อความเดิม โหมด TH คำแปลจาก register (เครดิตและลิงก์ครบ) */}
      <p className="mt-4 border-t border-hairline pt-4 text-xs leading-relaxed text-stone">
        {lt ? (
          <>
            รายการทักษะดัดแปลงจาก &ldquo;Career Roadmap for Learning &amp; Development&rdquo; หน้า 16 &copy; The L&amp;D Academy ใช้โดยได้รับอนุญาตเป็นลายลักษณ์อักษร{" "}
            <a href={ACADEMY_SOURCE_URL} target="_blank" rel="noopener noreferrer" className="text-teal underline underline-offset-4">ดาวน์โหลดคู่มือฉบับต้นฉบับ (ภาษาอังกฤษ)</a>
          </>
        ) : (
          <>
            Skill list adapted from &ldquo;Career Roadmap for Learning &amp; Development&rdquo;, p.16, &copy; The L&amp;D Academy, used with their written permission.{" "}
            <a href={ACADEMY_SOURCE_URL} target="_blank" rel="noopener noreferrer" className="text-teal underline underline-offset-4">Download the original workbook</a>.
          </>
        )}
      </p>
    </details>
  );
}

function Skills() {
  const [score, setScore] = useState<Record<string, number>>({});
  const [pillar, setPillar] = useState<Pillar | "all">("all");
  const [copied, setCopied] = useState(false);
  const get = (n: string) => score[n] ?? 2; // ค่าเริ่มต้นเป็นกลาง = Capable
  const { isEn, t, ft, lt, le } = useRoadmapLang();

  const shown = COMPETENCIES.filter((c) => pillar === "all" || c.pillar === pillar);
  const radar = PILLARS.map((p) => {
    const list = COMPETENCIES.filter((c) => c.pillar === p.id);
    return { label: t(p.label, PILLARS_EN[p.id]), v: list.reduce((a, c) => a + get(c.name), 0) / list.length };
  });
  const touched = Object.keys(score).length;
  const gaps = COMPETENCIES.filter((c) => get(c.name) === 1).slice(0, 3);
  const strengths = COMPETENCIES.filter((c) => get(c.name) === 3).slice(0, 3);
  // แผน 90 วัน: โครงเดียวกันทั้งสองภาษา (ลำดับและจำนวนข้อเท่าเดิม)
  const [planTitle, planLine] = e("roadmap.skills.plan").split(" … ");
  const plan = gaps.length
    ? isEn
      ? `${planTitle}\n${gaps.map((g, i) => planLine.replace("{i}", String(i + 1)).replace("{name}", g.name)).join("\n")}`
      : `แผนพัฒนา 90 วัน (ร่าง)\n${gaps.map((g, i) => `${i + 1}. ${g.name}: เลือกหนึ่งกิจกรรมต่อสัปดาห์ แล้วประเมินซ้ำใน 4 สัปดาห์`).join("\n")}`
    : t("ยังไม่มีสมรรถนะที่ให้ระดับ Exploring ปรับคะแนนก่อนเพื่อสร้างแผน", e("roadmap.skills.planEmpty"));
  const [strengthsLabel, noneYet] = e("roadmap.skills.strengths").split(": … / ");
  const [gapsLabel] = e("roadmap.skills.gaps").split(": … / ");
  const [summaryA, summaryB] = e("roadmap.skills.summaryLabel").split("{n}");

  return (
    <div className="space-y-8">
      <p lang={lt} className={cn("text-sm leading-relaxed text-stone", ft)}>
        {t(
          "จัดกลุ่ม 12 สมรรถนะโดยผู้เขียน อ้างแนวคิดจาก ATD Capability Model และ CIPD Profession Map ให้ระดับ 1–3 (เริ่มต้นที่ Capable) เป็นการประเมินตนเอง ไม่ใช่แบบทดสอบที่ผ่านการรับรอง ข้อมูลอยู่ในเบราว์เซอร์ ไม่ถูกบันทึกหรือส่งไปไหน",
          e("roadmap.skills.intro"),
        )}
      </p>
      <div className="flex flex-wrap gap-2">
        <button type="button" onClick={() => setPillar("all")} className={cn(BTN, pillar === "all" && "border-teal text-teal")}>{t("ทั้งหมด 12", e("roadmap.skills.all"))}</button>
        {PILLARS.map((p) => <button key={p.id} type="button" onClick={() => setPillar(p.id)} className={cn(BTN, pillar === p.id && "border-teal text-teal")}>{t(p.label, PILLARS_EN[p.id])}</button>)}
      </div>
      <div className="grid gap-8 lg:grid-cols-5">
        <ul className="space-y-2 lg:col-span-3">
          {shown.map((c) => (
            <li key={c.name} className="border border-hairline bg-white px-4 py-3">
              <p className="text-sm"><span lang={le}>{c.name}</span>{c.star && <span lang={lt} className={cn("ml-2 text-[11px] text-gold", ft)}>{t("★ ตรงกับช่องว่างที่ไทยรายงาน", e("comp.starNote"))}</span>}</p>
              <p lang={lt} className={cn("mt-1 text-xs leading-relaxed text-stone", ft)}>{t(c.desc, COMPETENCY_DESC_EN[c.name])}</p>
              <div role="radiogroup" aria-label={c.name} className="mt-3 grid grid-cols-3 gap-1">
                {[1, 2, 3].map((n) => (
                  <button key={n} type="button" role="radio" aria-checked={get(c.name) === n} onClick={() => setScore((p) => ({ ...p, [c.name]: n }))}
                    className={cn("border px-1 py-2 text-center", get(c.name) === n ? "border-teal bg-teal text-ivory" : "border-hairline text-stone hover:border-teal")}>
                    <span lang={le} className="block font-mono text-[10px] uppercase tracking-widest">{n} · {LEVELS[n - 1]}</span>
                    <span lang={lt} className={cn("mt-0.5 block text-[10px] leading-tight", ft)}>{t(LEVEL_HINT[n - 1], LEVEL_HINT_EN[n - 1])}</span>
                  </button>
                ))}
              </div>
            </li>
          ))}
        </ul>
        <aside className="space-y-5 lg:col-span-2">
          <div className={cn(CARD, "lg:sticky lg:top-24")}>
            <p className={LABEL}>{isEn ? <>{summaryA}{touched}{summaryB}</> : <>ภาพรวม · ปรับแล้ว {touched}/12</>}</p>
            <Radar values={radar} max={3} />
            <div lang={lt} className={cn("mt-4 space-y-2 text-sm text-stone", ft)}>
              <p><span className="text-ink">{t("จุดแข็ง (Advanced):", `${strengthsLabel}:`)}</span> {strengths.length ? strengths.map((s) => s.name).join(", ") : t("ยังไม่มี", noneYet)}</p>
              <p><span className="text-ink">{t("ควรเร่ง (Exploring):", `${gapsLabel}:`)}</span> {gaps.length ? gaps.map((s) => s.name).join(", ") : t("ยังไม่มี", noneYet)}</p>
            </div>
            <pre lang={lt} className={cn("mt-4 whitespace-pre-wrap border-t border-hairline pt-4 text-xs leading-relaxed text-stone", ft)}>{plan}</pre>
            <div className="mt-4 flex flex-wrap gap-2">
              <button type="button" className={BTN} onClick={async () => { try { await navigator.clipboard.writeText(plan); setCopied(true); setTimeout(() => setCopied(false), 1500); } catch {} }}>{copied ? t("คัดลอกแล้ว", e("copied")) : t("คัดลอกแผน", e("roadmap.skills.copy"))}</button>
              <button type="button" className={BTN} onClick={() => setScore({})}>{t("รีเซ็ต", e("reset"))}</button>
            </div>
            <Link href="/planner" className="mt-4 inline-block text-sm text-teal underline underline-offset-4">{t("ลองเครื่องมือ Skill Gap Planner (ทักษะค้าปลีก 5 ข้อ) →", e("roadmap.skills.plannerLink"))}</Link>
          </div>
        </aside>
      </div>
      <AcademySkills />
    </div>
  );
}

/* ---------- 4. ทิศทางของฉัน ---------- */
function Direction() {
  const [a, setA] = useState<Record<string, number>>({});
  const done = DIRECTION_QUESTIONS.every((q) => a[q.id]);
  const best = done ? [...DIRECTION_QUESTIONS].sort((x, y) => a[y.id] - a[x.id])[0] : null;
  const route = best ? DIRECTION_ROUTES[best.route] : null;
  const routeEn = best ? ROUTES_EN[best.route] : null;
  const { t, ft, lt, le } = useRoadmapLang();
  return (
    <div className="space-y-6">
      <p lang={lt} className={cn("text-sm leading-relaxed text-stone", ft)}>{t("ตอบ 4 ข้อ (1 = ไม่ค่อยใช่, 5 = ใช่มาก) เพื่อดูว่าสายใดน่าลองก่อน เป็นแค่จุดเริ่มสำหรับสำรวจ ไม่ใช่ผลทดสอบบุคลิกภาพ ถ้าคะแนนเท่ากันจะแสดงสายแรกตามลำดับข้อ", e("roadmap.dir.intro"))}</p>
      <ol className="space-y-3">
        {DIRECTION_QUESTIONS.map((q, i) => (
          <li key={q.id} className={CARD}>
            <p lang={lt} className={cn("text-base", ft)}><span className="mr-3 font-mono text-xs text-teal">{String(i + 1).padStart(2, "0")}</span>{t<string>(q.q, DIRECTION_Q_EN[q.id])}</p>
            <div role="radiogroup" aria-label={t<string>(q.q, DIRECTION_Q_EN[q.id])} className="mt-3 flex gap-2">
              {[1, 2, 3, 4, 5].map((n) => (
                <button key={n} type="button" role="radio" aria-checked={a[q.id] === n} onClick={() => setA((p) => ({ ...p, [q.id]: n }))}
                  className={cn("h-10 w-10 border font-mono text-sm", a[q.id] === n ? "border-teal bg-teal text-ivory" : "border-hairline hover:border-teal")}>{n}</button>
              ))}
            </div>
          </li>
        ))}
      </ol>
      <div className="border border-gold/40 bg-ivory-soft p-6" aria-live="polite">
        <p className={LABEL}>{t("สายที่น่าลองก่อน", e("roadmap.dir.result"))}</p>
        {route ? (
          <>
            <p lang={le} className="mt-3 font-serif text-xl tracking-tight sm:text-2xl">{route.title}</p>
            <p lang={lt} className={cn("mt-2 text-sm leading-relaxed text-stone", ft)}>{t(route.desc, routeEn?.desc ?? route.desc)}</p>
            <Link href={route.href} className="mt-3 inline-block text-sm text-teal underline underline-offset-4">{t(route.link, routeEn?.link ?? route.link)} →</Link>
          </>
        ) : (
          <p lang={lt} className={cn("mt-3 text-sm text-stone", ft)}>{t(`ตอบให้ครบ 4 ข้อ (${Object.keys(a).length}/4)`, e("roadmap.dir.incomplete").replace("{n}", String(Object.keys(a).length)))}</p>
        )}
        {done && <button type="button" onClick={() => setA({})} className={cn(BTN, "mt-4")}>{t("เริ่มใหม่", e("roadmap.dir.restart"))}</button>}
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
  // ตรรกะคำนวณเดิม (เปลี่ยนชื่อตัวแปรเพื่อไม่ชนกับตัวช่วยภาษา ค่าและสูตรเหมือนเดิม)
  const em = Math.floor(Number(emp)), tr = Math.floor(Number(trained)), s = Number(spend);
  const okE = Number.isFinite(em) && em > 0, okT = trained === "" || (Number.isFinite(tr) && tr >= 0 && tr <= em), okS = spend === "" || (Number.isFinite(s) && s >= 0);
  const subject = okE && em >= 100;
  const need = okE ? Math.ceil(em * 0.5) : 0;
  const fmt = (n: number) => n.toLocaleString("th-TH");
  const { isEn, t, ft, lt } = useRoadmapLang();
  const err = emp !== "" && !okE ? t("ใส่จำนวนลูกจ้างเป็นเลขจำนวนเต็มมากกว่า 0", e("law.calc.err1")) : !okT ? t("จำนวนที่อบรมแล้วต้องไม่เกินจำนวนลูกจ้าง", e("law.calc.err2")) : !okS ? t("ค่าใช้จ่ายต้องเป็นตัวเลขไม่ติดลบ", e("law.calc.err3")) : "";
  const input = "mt-1 w-full border border-hairline bg-white px-3 py-2 text-sm normal-case tracking-normal";
  return (
    <div className="space-y-8">
      <div className={CARD}>
        <p className={LABEL}>{t("เครื่องคำนวณตัวอย่าง", e("law.calc.label"))}</p>
        <div className="mt-4 grid gap-4 sm:grid-cols-3">
          <label className="font-mono text-[10px] uppercase tracking-widest text-ink">{t("ลูกจ้างทั้งหมด (คน)", e("law.calc.employees"))}<input inputMode="numeric" value={emp} onChange={(x) => setEmp(x.target.value)} className={input} /></label>
          <label className="font-mono text-[10px] uppercase tracking-widest text-ink">{t("อบรมแล้ว (คน)", e("law.calc.trained"))}<input inputMode="numeric" value={trained} onChange={(x) => setTrained(x.target.value)} className={input} /></label>
          <label className="font-mono text-[10px] uppercase tracking-widest text-ink">{t("ค่าอบรมที่เข้าเงื่อนไข (บาท)", e("law.calc.spend"))}<input inputMode="decimal" value={spend} onChange={(x) => setSpend(x.target.value)} className={input} /></label>
        </div>
        <div aria-live="polite" lang={lt} className={cn("mt-5 space-y-2 text-sm leading-relaxed text-stone", ft)}>
          {err ? <p role="alert" className="text-red-700">{err}</p> : okE ? (
            <>
              {isEn ? (
                // C-19: law.calc.subject / notSubject / deduction (ตัวเลขและเงื่อนไขเหมือนฉบับไทย)
                <p>{subject ? <>Quota applies: train at least <span className="text-ink">{fmt(need)} people</span> a year{trained !== "" && <> ({fmt(tr)} done, {tr >= need ? "requirement met" : `${fmt(need - tr)} more needed`})</>}</> : e("law.calc.notSubject")}</p>
              ) : (
                <p>{subject ? <>เข้าข่ายโควตา: ต้องอบรมอย่างน้อย <span className="text-ink">{fmt(need)} คน</span> ต่อปี{trained !== "" && <> (ทำแล้ว {fmt(tr)} คน, {tr >= need ? "ครบตามเกณฑ์" : `ขาดอีก ${fmt(need - tr)} คน`})</>}</> : "ต่ำกว่า 100 คน ไม่เข้าข่ายโควตานี้ แต่ยังพัฒนาคนได้ตามปกติ"}</p>
              )}
              {spend !== "" &&
                (isEn ? (
                  <p>200% deduction example: a training cost of {fmt(s)} THB counts as about <span className="text-ink">{fmt(s * 2)} THB</span> of tax-deductible expense, if all conditions are met</p>
                ) : (
                  <p>ตัวอย่างการหัก 200%: ค่าอบรม {fmt(s)} บาท นับเป็นรายจ่ายหักภาษีได้ประมาณ <span className="text-ink">{fmt(s * 2)} บาท</span> หากเข้าเงื่อนไขครบ</p>
                ))}
            </>
          ) : <p>{t("ใส่จำนวนลูกจ้างเพื่อเริ่มคำนวณ", e("law.calc.empty"))}</p>}
          <p className="text-xs text-stone-light">{t("ตัวอย่างเพื่อทำความเข้าใจ ไม่ใช่คำปรึกษาทางกฎหมายหรือภาษี โปรดยืนยันกับกรมพัฒนาฝีมือแรงงาน (กพร.) และกรมสรรพากร", e("law.disclaimer"))}</p>
        </div>
      </div>
      <ul className="space-y-3">
        {MEASURES.map((raw, i) => {
          const m = t(raw, MEASURES_EN[i]);
          return (
          <li key={i} className={CARD}>
            <div className="flex flex-wrap items-baseline justify-between gap-2"><p lang={lt} className={cn("text-base", ft)}>{m.name}</p><span lang={lt} className={cn("text-xs text-gold", ft)}>{m.status}</span></div>
            <p lang={lt} className={cn("mt-2 text-sm leading-relaxed text-stone", ft)}>{m.detail}</p>
          </li>
          );
        })}
      </ul>
    </div>
  );
}

export default function LdRoadmapPage() {
  const [tab, setTab] = useState<TabId>("landscape");
  const { t, ft, lt, le } = useRoadmapLang();
  return (
    <section data-testid="ld-roadmap-page" className="pb-24 pt-28 sm:pb-32 sm:pt-36">
      <div className="mx-auto max-w-5xl px-6 sm:px-10">
        <p lang={le} className={cn(LABEL, "tracking-widest2")}>Insight · Interactive guide</p>
        {/* ชื่อบทความ: EN เดิม, TH ตาม register v2 (roadmap.title) */}
        <h1 lang={lt} className={cn("mt-6 font-serif text-4xl font-light leading-[1.1] tracking-tight sm:text-5xl", ft)}>
          {t(<>แผนที่เส้นทางอาชีพ L&amp;D <em className="italic text-teal">ในไทย</em></>, <>L&amp;D career roadmap, <em className="italic text-teal">Thailand</em></>)}
        </h1>
        <p lang={lt} className={cn("mt-6 max-w-2xl leading-relaxed text-stone", ft)}>
          {t(
            "แผนที่เส้นทางอาชีพ Learning & Development ในไทย สังเคราะห์จากกรอบ ATD และ CIPD รายงานสำรวจ และข้อมูลที่ผู้เขียนรวบรวม ลองเล่นแต่ละส่วนเพื่อดูว่าตัวเองอยู่ตรงไหน",
            e("roadmap.lead"),
          )}
        </p>
        <p lang={lt} className={cn("mt-3 max-w-2xl text-sm text-stone-light", ft)}>
          {t("ตัวเลขทุกชุดมาจากแหล่งที่ระบุท้ายหน้า เป็นสรุปเพื่อประกอบการตัดสินใจ ควรตรวจกับแหล่งต้นทางก่อนใช้จริง", e("roadmap.sourceNote"))}
        </p>

        <div role="tablist" aria-label={t("หัวข้อ", e("roadmap.tabsAria"))} className="mt-10 flex flex-wrap gap-2 border-b border-hairline pb-4">
          {TABS.map((tb) => (
            <button key={tb.id} role="tab" aria-selected={tab === tb.id} onClick={() => setTab(tb.id)} lang={lt}
              className={cn("border px-4 py-2 text-sm transition-colors", ft, tab === tb.id ? "border-teal bg-teal text-ivory" : "border-hairline text-stone hover:text-teal")}>
              {t<string>(tb.th, tb.en)}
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
            <p className={LABEL}>{t("ลงมือต่อ", e("roadmap.next.label"))}</p>
            <p lang={lt} className={cn("mt-3 max-w-xl text-lg leading-snug", ft)}>{t("นำไปใช้จริงได้ด้วยแบบฟอร์ม TNA, แบบประเมิน และแบบติดตามผลใน Toolkit", e("roadmap.next.text"))}</p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row">
            <Link href="/toolkit" className="border border-ink bg-ink px-6 py-3 font-mono text-xs uppercase tracking-widest text-ivory hover:bg-transparent hover:text-ink">{t("เปิด Toolkit", e("roadmap.next.toolkit"))}</Link>
            <Link href="/practice" className="border border-hairline px-6 py-3 font-mono text-xs uppercase tracking-widest text-stone hover:text-ink">{t("ฝึกสถานการณ์", e("roadmap.next.practice"))}</Link>
          </div>
        </div>

        <div className="mt-12">
          <p className={LABEL}>{t("แหล่งข้อมูล", e("roadmap.sources.label"))}</p>
          <ul className="mt-4 space-y-2 text-sm text-stone">
            {SOURCES.map((s, i) => (
              // source.3–5 เป็นภาษาอังกฤษอยู่แล้ว: ระบุ lang="en" ในโหมด TH
              <li key={s.href} lang={SOURCES_EN[i] === undefined ? le : undefined}><a href={s.href} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4 hover:text-teal">{t(s.label, SOURCES_EN[i] ?? s.label)}</a></li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
