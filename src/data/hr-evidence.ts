/**
 * HR 30-second view: ทักษะที่มักอยู่ใน JD → หลักฐานที่มีอยู่แล้วบนเว็บ
 * ลิงก์ไปหน้าที่มีอยู่จริงเท่านั้น ไม่สร้างข้อมูลใหม่ (project ต้อง Published จึงจะแสดง)
 */
export type HrRole = "trainer" | "ld" | "coach";

export const HR_ROLES: { id: HrRole; label: string }[] = [
  { id: "trainer", label: "Retail / Product Trainer" },
  { id: "ld", label: "L&D Specialist (Retail)" },
  { id: "coach", label: "Onboarding & Coaching" },
];

export type HrEvidence = {
  skill: string;
  /** slug ของ project หรือ path ภายในเว็บ (ขึ้นต้นด้วย /) */
  target: string;
  /** ข้อความลิงก์ ถ้าไม่ระบุจะใช้ชื่อ project */
  label?: string;
  kind: "Case study" | "Curriculum" | "Tool" | "Interactive" | "Guide";
  roles: HrRole[];
};

export const HR_EVIDENCE: HrEvidence[] = [
  { skill: "OJT & on-floor coaching", target: "ojt-onboarding-coaching-support", kind: "Case study", roles: ["trainer", "coach"] },
  { skill: "Onboarding design", target: "new-beauty-advisor-onboarding-curriculum", kind: "Curriculum", roles: ["coach", "ld"] },
  { skill: "Product knowledge training", target: "product-knowledge-development-programme", kind: "Case study", roles: ["trainer"] },
  { skill: "Learning media production", target: "skincare-sales-development-initiative", kind: "Case study", roles: ["trainer", "ld"] },
  { skill: "Workshop facilitation", target: "customer-discovery-training-workshop", kind: "Case study", roles: ["trainer"] },
  { skill: "Assessment design", target: "/toolkit", label: "Toolkit: four assessment forms", kind: "Tool", roles: ["ld", "trainer"] },
  { skill: "Scenario-based practice", target: "/practice", label: "Practice tool: retail and clinic scenarios", kind: "Interactive", roles: ["ld", "trainer"] },
  { skill: "Skill-gap analysis (TNA)", target: "/planner", label: "Skill Gap & Coaching Planner", kind: "Interactive", roles: ["ld", "coach"] },
  { skill: "Coaching observation", target: "retail-coaching-observation-checklist", kind: "Tool", roles: ["coach", "trainer"] },
  { skill: "Clienteling standards", target: "luxury-clienteling-playbook", kind: "Guide", roles: ["trainer"] },
  { skill: "L&D career framework", target: "/insights/ld-career-roadmap", label: "L&D Career Roadmap (12 competencies)", kind: "Guide", roles: ["ld"] },
];
