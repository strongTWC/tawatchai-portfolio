// Label maps: ค่า enum (key) → คำแสดงผลสองภาษา
// key เป็นภาษาอังกฤษเสมอและห้ามแปล (R01/R03) แปลเฉพาะคำที่แสดงผลเท่านั้น
// คำไทยทุกคำในไฟล์นี้ได้รับอนุมัติแล้ว: N7 (BL02 2026-12-10) และ V1 (BL03 owner approval 2026-12-10)
// "Display translations only. Existing classification assignments must remain unchanged."
import type { ProjectType } from "@/types/project";
import type { ValidationStatus } from "@/data/hr-evidence";
import type { Localized } from "@/lib/i18n/types";

export type ApprovedRef = "N7" | "V1";
export type LabelEntry = Localized & { approval: ApprovedRef };

export const projectTypeLabel: Record<ProjectType, LabelEntry> = {
  "Historical Experience": { en: "Historical Experience", th: "ประสบการณ์การทำงานจริง", approval: "V1" },
  "Portfolio Demonstration": { en: "Portfolio Demonstration", th: "ตัวอย่างผลงานสำหรับ Portfolio", approval: "N7" },
  "Proposed Framework": { en: "Proposed Framework", th: "กรอบการทำงานที่นำเสนอ", approval: "V1" },
};

export const validationLabel: Record<ValidationStatus, LabelEntry> = {
  "Sandbox-Tested Prototype": { en: "Sandbox-Tested Prototype", th: "ต้นแบบที่ผ่านการทดสอบในสภาพแวดล้อมจำลอง", approval: "V1" },
  "Tested Manual Workflow": { en: "Tested Manual Workflow", th: "กระบวนการทำงานแบบ Manual ที่ผ่านการทดสอบ", approval: "V1" },
  "Internally Reviewed Learning Design": {
    en: "Internally Reviewed Learning Design",
    th: "งานออกแบบการเรียนรู้ที่ผ่านการตรวจทานภายใน",
    approval: "N7",
  },
  "Prototype in Development": { en: "Prototype in Development", th: "ต้นแบบที่อยู่ระหว่างการพัฒนา", approval: "V1" },
  "Development Preview": { en: "Development Preview", th: "ตัวอย่างระบบระหว่างการพัฒนา", approval: "V1" },
};

/** ป้ายเนื้อหา (ไม่ใช่ enum ใน data) ใช้คีย์ภาษาอังกฤษคงที่ */
export const contentLabel = {
  illustrative: { en: "Illustrative", th: "ตัวอย่างประกอบ", approval: "N7" },
  fromPractice: { en: "From practice", th: "จากประสบการณ์ปฏิบัติงาน", approval: "N7" },
  usedInPractice: { en: "Used in practice", th: "เคยนำไปใช้ในการปฏิบัติงาน", approval: "V1" },
  illustrativeExample: { en: "Illustrative example", th: "ตัวอย่างเพื่อประกอบความเข้าใจ", approval: "V1" },
  howItWorks: { en: "How it works", th: "วิธีการทำงาน", approval: "V1" },
  illustrativePractice: { en: "Illustrative practice", th: "แบบฝึกหัดจำลอง", approval: "V1" },
  notValidatedTest: { en: "Not a validated test", th: "ไม่ใช่แบบทดสอบที่ผ่านการตรวจสอบความตรง", approval: "V1" },
  illustrativeTemplate: { en: "Illustrative template", th: "เทมเพลตตัวอย่าง", approval: "V1" },
  fictionalBrand: { en: "Fictional brand", th: "แบรนด์สมมติ", approval: "V1" },
  notRealRecord: { en: "Not a real record", th: "ไม่ใช่บันทึกข้อมูลจริง", approval: "V1" },
} as const satisfies Record<string, LabelEntry>;

export type ContentLabelKey = keyof typeof contentLabel;
