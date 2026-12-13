// C-19 (E5): ฉบับภาษาอังกฤษของข้อมูล Roadmap (ต้นฉบับไทยอยู่ใน src/data/ld-guide.ts ไม่ถูกแก้)
// ตัวเลข id key href pillar route ชื่อตำแหน่ง ชื่อสมรรถนะ และรายการ 44 ทักษะไม่อยู่ใน overlay นี้
// ข้อความมาจาก FT01 register v2 (D8 batch approval 2026-12-10) รูปแบบ "a · b" แยกตามลำดับ field
import { txEn as e } from "@/i18n/th";
import type { Pillar } from "@/data/ld-guide";

const parts = (s: string, sep = " · ") => s.split(sep);
const first = (s: string) => {
  const i = s.indexOf(" · ");
  return [s.slice(0, i), s.slice(i + 3)] as const;
};

const cipd = (k: Parameters<typeof e>[0]) => {
  const [label, note] = first(e(k));
  return { label, note };
};

export const CIPD_EN: Record<string, { label: string; note: string }> = {
  "hr-specialist": cipd("cipd.hr-specialist"),
  operations: cipd("cipd.operations"),
  generalist: cipd("cipd.generalist"),
  split: cipd("cipd.split"),
  separate: cipd("cipd.separate"),
  "ops-delivery": cipd("cipd.ops-delivery"),
  compliance: cipd("cipd.compliance"),
};

/** ลำดับเดียวกับ SKILL_GAPS */
export const SKILL_GAPS_EN = [e("gaps.0"), e("gaps.1"), e("gaps.2")];

const levels = parts(e("role.level"), " / ");
const ranges = parts(e("role.range"));
/** ลำดับเดียวกับ VERTICAL_ROLES */
export const ROLES_EN = [
  { level: levels[0], range: ranges[0], tasks: parts(e("role1.tasks")), link: e("role1.link") },
  { level: levels[1], range: ranges[1], tasks: parts(e("role2.tasks")), link: e("role2.link") },
  { level: levels[2], range: ranges[2], tasks: parts(e("role3.tasks")), link: e("role3.link") },
];

export const PILLARS_EN: Record<Pillar, string> = {
  strategy: e("pillar.strategy"),
  design: e("pillar.design"),
  leadership: e("pillar.leadership"),
  business: e("pillar.business"),
};

/** key = COMPETENCIES[].name (ชื่อสมรรถนะคงภาษาอังกฤษ) */
export const COMPETENCY_DESC_EN: Record<string, string> = {
  "Business insight": e("comp.BusinessInsight.desc"),
  "People & learning analytics": e("comp.PeopleAnalytics.desc"),
  "Evaluating impact": e("comp.EvaluatingImpact.desc"),
  "Labour law & tax awareness": e("comp.LabourLaw.desc"),
  "Needs & capability analysis": e("comp.NeedsAnalysis.desc"),
  "Instructional design": e("comp.InstructionalDesign.desc"),
  "Digital & AI-enabled learning": e("comp.DigitalAI.desc"),
  Coaching: e("comp.Coaching.desc"),
  "Career & leadership development": e("comp.CareerLeadership.desc"),
  "Change & culture": e("comp.ChangeCulture.desc"),
  "Consulting & business partnering": e("comp.Consulting.desc"),
  "Facilitation & learner engagement": e("comp.Facilitation.desc"),
};

export const LEVEL_HINT_EN = parts(e("level.hint"));

export const DIRECTION_Q_EN: Record<string, string> = {
  analyse: e("dir.q.analyse"),
  design: e("dir.q.design"),
  teach: e("dir.q.teach"),
  systems: e("dir.q.systems"),
};

const route = (k: Parameters<typeof e>[0]) => {
  const [desc, link] = first(e(k));
  return { desc, link };
};
export const ROUTES_EN: Record<string, { desc: string; link: string }> = {
  capability: route("route.capability"),
  design: route("route.design"),
  coaching: route("route.coaching"),
  operations: route("route.operations"),
};

/** ลำดับเดียวกับ SOURCES; undefined = ต้นฉบับเป็นภาษาอังกฤษอยู่แล้ว (source.3–5) */
export const SOURCES_EN: (string | undefined)[] = [
  e("source.0"),
  e("source.1"),
  e("source.2"),
  undefined,
  undefined,
  undefined,
  e("source.6"),
  e("source.7"),
];

const law = (k: Parameters<typeof e>[0]) => {
  const [name, detail, status] = parts(e(k));
  return { name, detail, status };
};
/** ลำดับเดียวกับ MEASURES ในหน้า roadmap */
export const MEASURES_EN = [law("law.quota"), law("law.deduction"), law("law.stem")];

export const CHECKLIST_LEVELS_EN = parts(e("roadmap.checklist.levels"));
