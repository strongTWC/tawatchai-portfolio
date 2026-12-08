import type { ProjectType } from "@/types/project";

/**
 * HR 30-second view: ทักษะที่มักอยู่ใน JD → หลักฐานที่มีอยู่แล้วบนเว็บ
 * ลิงก์ไปหน้าที่มีอยู่จริงเท่านั้น ไม่สร้างข้อมูลใหม่
 *
 * แยก 2 มิติออกจากกัน (P07 revision, อนุมัติโดย Tong 8 Dec 2026):
 * - Experience Type = งานมาจากไหน (ของ project ใช้ projectType ใน projects.ts)
 * - Validation Status = ผ่านการทดสอบ/ตรวจมาแค่ไหน แสดงเฉพาะที่มีหลักฐานรองรับ
 *   (ผ่าน Scoped Document Review โดย GPT) ไม่มีหลักฐาน = ไม่แสดง
 * หมายเหตุ: publicationStatus "Published" แปลว่า "แสดงบนเว็บได้" เท่านั้น ไม่ใช่หลักฐานว่าผ่านการตรวจสอบ
 */
export type HrRole = "trainer" | "ld" | "coach";

export const HR_ROLES: { id: HrRole; label: string }[] = [
  { id: "trainer", label: "Retail / Product Trainer" },
  { id: "ld", label: "L&D Specialist (Retail)" },
  { id: "coach", label: "Onboarding & Coaching" },
];

/** ป้ายสถานะการตรวจสอบที่ได้รับอนุมัติแล้วเท่านั้น ห้ามเพิ่มเองโดยไม่มีหลักฐาน */
export type ValidationStatus =
  | "Sandbox-Tested Prototype"
  | "Tested Manual Workflow"
  | "Internally Reviewed Learning Design"
  | "Prototype in Development"
  | "Development Preview";

export type HrEvidence = {
  skill: string;
  /** slug ของ project หรือ path ภายในเว็บ (ขึ้นต้นด้วย /) */
  target: string;
  /** ข้อความลิงก์ ถ้าไม่ระบุจะใช้ชื่อ project */
  label?: string;
  format: "Case study" | "Curriculum" | "Tool" | "Interactive" | "Guide" | "Article";
  /**
   * ใช้กับ path ภายในเว็บเท่านั้น (project ใช้ projectType ของตัวเอง)
   * ไม่ระบุ = ไม่แสดงประเภท
   */
  experienceType?: ProjectType;
  /** แสดงเฉพาะเมื่อมีหลักฐานรองรับ */
  validation?: ValidationStatus;
  roles: HrRole[];
};

export const HR_EVIDENCE: HrEvidence[] = [
  { skill: "OJT & on-floor coaching", target: "ojt-onboarding-coaching-support", format: "Case study", roles: ["trainer", "coach"] },
  { skill: "Onboarding design", target: "new-beauty-advisor-onboarding-curriculum", format: "Curriculum", roles: ["coach", "ld"] },
  { skill: "Product knowledge training", target: "product-knowledge-development-programme", format: "Case study", roles: ["trainer"] },
  { skill: "Learning media production", target: "skincare-sales-development-initiative", format: "Case study", roles: ["trainer", "ld"] },
  { skill: "Workshop facilitation", target: "customer-discovery-training-workshop", format: "Case study", roles: ["trainer"] },
  { skill: "Assessment design", target: "/toolkit", label: "Toolkit: four assessment forms", format: "Tool", experienceType: "Portfolio Demonstration", roles: ["ld", "trainer"] },
  {
    skill: "Assessment system design",
    target: "level-up-ld-interactive-assessment-system",
    format: "Case study",
    validation: "Prototype in Development",
    roles: ["ld"],
  },
  { skill: "Scenario-based practice", target: "/practice", label: "Practice tool: retail and clinic scenarios", format: "Interactive", experienceType: "Portfolio Demonstration", roles: ["ld", "trainer"] },
  { skill: "Skill-gap analysis (TNA)", target: "/planner", label: "Skill Gap & Coaching Planner", format: "Interactive", experienceType: "Portfolio Demonstration", roles: ["ld", "coach"] },
  { skill: "Coaching observation", target: "retail-coaching-observation-checklist", format: "Tool", roles: ["coach", "trainer"] },
  { skill: "Clienteling standards", target: "luxury-clienteling-playbook", format: "Guide", roles: ["trainer"] },
  { skill: "L&D career framework", target: "/insights/ld-career-roadmap", label: "L&D Career Roadmap (12 competencies)", format: "Article", roles: ["ld"] },
];

/** คำอธิบายสั้นสำหรับ Hiring Manager */
export const EXPERIENCE_TYPE_HINT: Record<ProjectType, string> = {
  "Historical Experience": "From real work settings",
  "Portfolio Demonstration": "Self-initiated, built to show the method",
  "Proposed Framework": "Designed for future use",
};
