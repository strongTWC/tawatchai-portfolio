// Thai overlay: About journey images
// สร้างจาก FT01 register v2 (D8 อนุมัติ 2026-12-10) ด้วยสคริปต์ ห้ามแก้ _src ด้วยมือ
import { JOURNEY_TRANSLATABLE, type ThOverlay } from "@/lib/i18n/overlay";

export const journeyTh: ThOverlay<typeof JOURNEY_TRANSLATABLE> = {
  "01": {
    _src: "4a352a0d",
    fields: {
      "caption": "หน้าร้าน — สินค้า ขั้นตอนการบริการ และบทสนทนากับลูกค้า",
      "alt": "ขวดสกินแคร์และกระปุกผูกริบบิ้นสีเขียวอมฟ้า วางบนผ้าลินินสีงาช้าง",
    },
  },
  "02": {
    _src: "1fddf7b1",
    fields: {
      "caption": "ทักษะงาน — ความรู้สินค้า สี และเทคนิคที่แบ่งปันกับทีม",
      "alt": "สวอตช์เมกอัปและแปรงวางบนกระดาษทำมือ",
    },
  },
  "03": {
    _src: "ffd96104",
    fields: {
      "caption": "ทิศทาง — หน้ากระดาษว่างสำหรับการออกแบบการเรียนรู้",
      "alt": "สมุดเปล่าที่เปิดไว้และปากกาทองเหลืองข้างขวดสกินแคร์",
    },
  },
};
