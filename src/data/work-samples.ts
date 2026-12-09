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
        "A facilitator plan for paired advisors: context, product knowledge, a lotion-to-foundation demo, role-play, then a retry and commitment, checked against four behaviours.",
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
        "A quick reference for floor coaches: observe four behaviours in one consultation or rehearsal, give one piece of usable feedback, then agree a retry and a check-back time.",
      meta: "Floor coaching guide · 1 page · PDF",
      pdf: "/work-samples/skincare-floor-coaching-guide-v3.pdf",
      preview: "/work-samples/skincare-floor-coaching-guide-v3-preview.png",
      previewAlt: "First page of the Observe. Coach. Retry. floor coaching guide",
    },
  ],
};
