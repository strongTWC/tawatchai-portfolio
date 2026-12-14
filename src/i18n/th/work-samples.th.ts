// Thai overlay: training work samples (id)
// สร้างจาก FT01 register v2 (D8 อนุมัติ 2026-12-10) ด้วยสคริปต์ ห้ามแก้ _src ด้วยมือ
import { WORK_SAMPLE_TRANSLATABLE, type ThOverlay } from "@/lib/i18n/overlay";

export const workSamplesTh: ThOverlay<typeof WORK_SAMPLE_TRANSLATABLE> = {
  "lesson-plan": {
    _src: "353513dd",
    fields: {
      "kind": "แผนการสอน 30 นาที",
      "description": "การสอนที่มีโครงสร้าง ผสมผสานความรู้สินค้า การสาธิต บทบาทสมมติ และฟีดแบ็กตามพฤติกรรม",
      "meta": "แผนการสอนสำหรับวิทยากร · 1 หน้า · PDF (ภาษาอังกฤษ)",
      "previewAlt": "หน้าแรกของแผนการสอนสำหรับวิทยากร 30 นาที เรื่อง Skincare to Foundation",
    },
  },
  "floor-coaching-guide": {
    _src: "47eacaa2",
    fields: {
      "kind": "คู่มือการโค้ชหน้าร้าน",
      "description": "เครื่องมือการโค้ชที่ใช้ได้จริง ออกแบบมาเพื่อสังเกตพฤติกรรมการขาย ให้ฟีดแบ็กแบบเจาะจง และสนับสนุนการนำไปใช้หน้าร้าน",
      "meta": "คู่มือการโค้ชหน้าร้าน · 1 หน้า · PDF (ภาษาอังกฤษ)",
      "previewAlt": "หน้าแรกของคู่มือการโค้ชหน้าร้าน Observe. Coach. Retry.",
    },
  },
};
