// Thai overlay: tag evidence (id = tag key)
// สร้างจาก FT01 register v2 (D8 อนุมัติ 2026-12-10) ด้วยสคริปต์ ห้ามแก้ _src ด้วยมือ
import { TAG_EVIDENCE_TRANSLATABLE, type ThOverlay } from "@/lib/i18n/overlay";

export const tagEvidenceTh: ThOverlay<typeof TAG_EVIDENCE_TRANSLATABLE> = {
  "Clienteling": {
    _src: "c50bb186",
    fields: {
      "note": "คู่มือที่เขียนขึ้นสำหรับการสร้างความสัมพันธ์ระยะยาวกับลูกค้าหน้าร้าน",
    },
  },
  "Skincare & Fragrance": {
    _src: "2476a914",
    fields: {
      "note": "การพัฒนายอดขายสกินแคร์ และคู่มือการเล่าเรื่องน้ำหอม",
    },
  },
  "Service Excellence": {
    _src: "1ceabee8",
    fields: {
      "note": "สถานการณ์ด้านมาตรฐานการบริการที่ลองเล่นได้ พร้อมฟีดแบ็กในแต่ละตัวเลือก",
      "extra[].label": ["ลองเครื่องมือฝึก"],
    },
  },
  "Knowledge Design": {
    _src: "f108506e",
    fields: {
      "note": "ข้อมูลสินค้าที่ถูกเปลี่ยนเป็นโมดูลการเรียนรู้สั้น ๆ ที่ใช้ซ้ำได้",
    },
  },
  "OJT": {
    _src: "4fd8274b",
    fields: {
      "note": "การโค้ชในงานและการสนับสนุน Onboarding บันทึกไว้เป็นกรณีศึกษา",
      "extra[].label": ["เช็กลิสต์สังเกตการโค้ช"],
    },
  },
  "Workshops": {
    _src: "cc5cc266",
    fields: {
      "note": "งานออกแบบเวิร์กช็อปการค้นหาความต้องการลูกค้า จัดทำเป็นตัวอย่างผลงานสำหรับ Portfolio",
    },
  },
  "Curriculum Design": {
    _src: "ade86e4e",
    fields: {
      "note": "หลักสูตร Onboarding สำหรับ Beauty Advisor ใหม่",
      "extra[].label": ["ชุดเครื่องมือ L&D"],
    },
  },
  "Onboarding": {
    _src: "354d4628",
    fields: {
      "note": "หลักสูตร Onboarding สำหรับพนักงานขายใหม่ ตั้งแต่วันแรกจนพร้อมทำงานหน้าร้าน",
    },
  },
  "Facilitation": {
    _src: "572ea917",
    fields: {
      "note": "การออกแบบเวิร์กช็อปและการสอน พร้อมตัวอย่างแผนการสอน 60 นาทีในชุดเครื่องมือ",
      "extra[].label": ["ชุดเครื่องมือ L&D"],
    },
  },
};
