// UI dictionary สำหรับ chrome ที่ใช้ร่วมกันทุกหน้า (Phase 1)
// approval บอกที่มาของคำไทย:
//   "N5"         = อนุมัติแล้วใน BL02 (2026-12-10)
//   "design"     = ข้อความใน switcher ตาม Design Lock (BL02 preview)
//   "D8"         = ผ่านขั้นตอน D8 ครบ: GPT ตรวจ (PR #67 QA) และ Tong อนุมัติ T01–T18 (2026-12-10)
import type { Localized } from "@/lib/i18n/types";

export type UiRef = "N5" | "design" | "D8";
export type UiEntry = Localized & { approval: UiRef };

export const ui = {
  nav: {
    projects: { en: "Projects", th: "ผลงาน", approval: "N5" },
    toolkit: { en: "Toolkit", th: "ชุดเครื่องมือ", approval: "N5" },
    practice: { en: "Try it", th: "ทดลองฝึก", approval: "N5" },
    about: { en: "About", th: "เกี่ยวกับฉัน", approval: "N5" },
    contact: { en: "Contact", th: "ติดต่อ", approval: "N5" },
    hr: { en: "HR view · 30s", th: "สำหรับ HR · 30 วิ", approval: "N5" },
  },
  header: {
    homeAria: { en: "Tawatchai — home", th: "Tawatchai — หน้าแรก", approval: "D8" },
    primaryNav: { en: "Primary", th: "เมนูหลัก", approval: "D8" },
    mobileNav: { en: "Mobile", th: "เมนูบนมือถือ", approval: "D8" },
    openMenu: { en: "Open menu", th: "เปิดเมนู", approval: "D8" },
    closeMenu: { en: "Close menu", th: "ปิดเมนู", approval: "D8" },
    tagline: { en: "Luxury Retail & Learning Development", th: "ธุรกิจค้าปลีกลักชัวรีและการพัฒนาการเรียนรู้", approval: "D8" },
  },
  skipLink: { en: "Skip to content", th: "ข้ามไปยังเนื้อหาหลัก", approval: "D8" },
  switcher: {
    group: { en: "Language / ภาษา", th: "Language / ภาษา", approval: "design" },
    en: { en: "English", th: "English", approval: "design" },
    th: { en: "ภาษาไทย", th: "ภาษาไทย", approval: "design" },
    announceEn: { en: "English selected", th: "English selected", approval: "D8" },
    announceTh: { en: "เลือกภาษาไทยแล้ว", th: "เลือกภาษาไทยแล้ว", approval: "D8" },
  },
  footer: {
    home: { en: "Home", th: "หน้าแรก", approval: "D8" },
    projects: { en: "Projects", th: "ผลงาน", approval: "N5" },
    about: { en: "About", th: "เกี่ยวกับฉัน", approval: "N5" },
    contact: { en: "Contact", th: "ติดต่อ", approval: "N5" },
    nav: { en: "Footer", th: "เมนูส่วนท้าย", approval: "D8" },
    tagline: {
      en: "Luxury Retail & Learning Development — building product knowledge, coaching and clienteling capability for luxury teams.",
      th: "ธุรกิจค้าปลีกลักชัวรีและการพัฒนาการเรียนรู้ — พัฒนาความรู้ด้านผลิตภัณฑ์ ทักษะการโค้ช และการสร้างความสัมพันธ์ระยะยาวกับลูกค้า (Clienteling) สำหรับทีมแบรนด์ลักชัวรี",
      approval: "D8",
    },
  },
  notFound: {
    eyebrow: { en: "Error 404", th: "ข้อผิดพลาด 404", approval: "D8" },
    titleA: { en: "This page is ", th: "ไม่พบ", approval: "D8" },
    titleEm: { en: "not on display", th: "หน้าที่คุณต้องการ", approval: "D8" },
    titleB: { en: "", th: "", approval: "D8" },
    body: {
      en: "The page you are looking for may have been moved, or the link is out of date.",
      th: "หน้าที่คุณกำลังหาอาจถูกย้ายไปแล้ว หรือลิงก์อาจไม่เป็นปัจจุบัน",
      approval: "D8",
    },
    back: { en: "Back to home", th: "กลับหน้าแรก", approval: "D8" },
  },
} as const satisfies Record<string, UiEntry | Record<string, UiEntry>>;
