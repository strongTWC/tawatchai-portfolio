/**
 * แท็กสมรรถนะ → หลักฐานที่มีอยู่จริงบนเว็บไซต์ (ลิงก์ไปยังหน้าเดิมเท่านั้น ไม่สร้างข้อมูลใหม่)
 * slug ต้องตรงกับ projects.ts และต้อง Published จึงจะแสดงลิงก์
 */
export type TagEvidence = {
  /** ประโยคสั้นอธิบายว่าจะเจออะไรเมื่อคลิกไปต่อ */
  note: string;
  projects?: string[];
  extra?: { label: string; href: string }[];
};

export const TAG_EVIDENCE: Record<string, TagEvidence> = {
  Clienteling: {
    note: "A written playbook for building long-term client relationships on the floor.",
    projects: ["luxury-clienteling-playbook"],
  },
  "Skincare & Fragrance": {
    note: "Skincare sales development and a storytelling guide for fragrance.",
    projects: ["skincare-sales-development-initiative", "fragrance-storytelling-guide"],
  },
  "Service Excellence": {
    note: "Service-standard scenarios you can play through, with feedback on each choice.",
    projects: ["luxury-clienteling-playbook"],
    extra: [{ label: "Try the practice tool", href: "/practice" }],
  },
  "Knowledge Design": {
    note: "Product information turned into short, repeatable learning modules.",
    projects: ["product-knowledge-development-programme"],
  },
  OJT: {
    note: "On-the-job coaching and onboarding support, documented as a case study.",
    projects: ["ojt-onboarding-coaching-support"],
    extra: [{ label: "Coaching observation checklist", href: "/projects/retail-coaching-observation-checklist" }],
  },
  Workshops: {
    note: "A customer-discovery workshop design, built as a portfolio demonstration.",
    projects: ["customer-discovery-training-workshop"],
  },
  "Curriculum Design": {
    note: "An onboarding curriculum for new beauty advisors.",
    projects: ["new-beauty-advisor-onboarding-curriculum"],
    extra: [{ label: "L&D toolkit", href: "/toolkit" }],
  },
  Onboarding: {
    note: "The new-advisor onboarding curriculum, from first day to floor-ready.",
    projects: ["new-beauty-advisor-onboarding-curriculum"],
  },
  Facilitation: {
    note: "Workshop and session design, with a 60-minute session-plan sample in the toolkit.",
    projects: ["customer-discovery-training-workshop"],
    extra: [{ label: "L&D toolkit", href: "/toolkit" }],
  },
};
