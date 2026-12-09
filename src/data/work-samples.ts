/** ตัวอย่างเอกสาร Training (Portfolio Demonstration) ที่ Tong อนุมัติแล้ว แยกตาม slug ของ case study */
export interface WorkSample {
  id: string;
  /** เลขกำกับตามที่พิมพ์บนเอกสาร (01, 02) */
  number: string;
  kind: string;
  title: string;
  description: string;
  meta: string;
  pdf: string;
  preview: string;
  previewAlt: string;
}

export const WORK_SAMPLES: Record<string, WorkSample[]> = {
  "skincare-sales-development-initiative": [
    {
      id: "lesson-plan",
      number: "01",
      kind: "30-Minute Lesson Plan",
      title: "Skincare to Foundation",
      description:
        "A structured learning session combining product knowledge, demonstration, role-play and behaviour-based feedback.",
      meta: "Facilitator lesson plan · 1 page · PDF",
      pdf: "/work-samples/skincare-30-minute-lesson-plan-v3.pdf",
      preview: "/work-samples/skincare-30-minute-lesson-plan-v3-preview.png",
      previewAlt: "First page of the Skincare to Foundation 30-minute facilitator lesson plan",
    },
    {
      id: "floor-coaching-guide",
      number: "02",
      kind: "Floor Coaching Guide",
      title: "Observe. Coach. Retry.",
      description:
        "A practical coaching tool designed to observe selling behaviours, provide targeted feedback and support on-floor application.",
      meta: "Floor coaching guide · 1 page · PDF",
      pdf: "/work-samples/skincare-floor-coaching-guide-v3.pdf",
      preview: "/work-samples/skincare-floor-coaching-guide-v3-preview.png",
      previewAlt: "First page of the Observe. Coach. Retry. floor coaching guide",
    },
  ],
};
