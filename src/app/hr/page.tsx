import type { Metadata } from "next";
import { type HrEvidenceRow } from "@/components/sections/hr-evidence-table";
import { HrContent } from "@/components/sections/hr-content";
import { HR_EVIDENCE } from "@/data/hr-evidence";
import { getProjectBySlug } from "@/lib/projects";

export const metadata: Metadata = {
  title: "HR view",
  description:
    "A one-page summary for recruiters: target roles, key experience metrics, selected work, and a map from common Retail Training and L&D job requirements to the work on this site.",
};

// แปลง target เป็นลิงก์จริง และตัดรายการที่ project ไม่ได้ Published ออก
// Experience Type ของ project มาจาก projectType ใน projects.ts (แหล่งเดียว ไม่กำหนดซ้ำ)
const ROWS: HrEvidenceRow[] = HR_EVIDENCE.flatMap((e) => {
  const base = { skill: e.skill, format: e.format, validation: e.validation, roles: e.roles, evidence: e };
  if (e.target.startsWith("/")) {
    return [{ ...base, href: e.target, label: e.label ?? e.target, experienceType: e.experienceType }];
  }
  const p = getProjectBySlug(e.target);
  return p
    ? [{ ...base, href: `/projects/${p.slug}`, label: e.label ?? p.title, experienceType: p.projectType, project: p }]
    : [];
});

// ผลงานคัดสรรสำหรับ recruiter เรียงตาม Brief (HR-UX-01)
const SELECTED = ["product-knowledge-development-programme", "ojt-onboarding-coaching-support"]
  .map(getProjectBySlug)
  .filter((p) => p !== undefined);

export default function HrPage() {
  return <HrContent rows={ROWS} selected={SELECTED} />;
}
