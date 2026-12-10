// UI dictionary สำหรับ chrome ที่ใช้ร่วมกันทุกหน้า (Phase 1)
// approval บอกที่มาของคำไทย:
//   "N5"         = อนุมัติแล้วใน BL02 (2026-12-10)
//   "design"     = ข้อความใน switcher ตาม Design Lock (BL02 preview)
//   "draft"      = Claude ร่าง รอ GPT ตรวจและ Tong อนุมัติตาม D8 (ต้องอนุมัติก่อน release, gate G2)
import type { Localized } from "@/lib/i18n/types";

export type UiRef = "N5" | "design" | "draft";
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
    homeAria: { en: "Tawatchai — home", th: "Tawatchai — หน้าแรก", approval: "draft" },
    primaryNav: { en: "Primary", th: "เมนูหลัก", approval: "draft" },
    mobileNav: { en: "Mobile", th: "เมนูบนมือถือ", approval: "draft" },
    openMenu: { en: "Open menu", th: "เปิดเมนู", approval: "draft" },
    closeMenu: { en: "Close menu", th: "ปิดเมนู", approval: "draft" },
    tagline: { en: "Luxury Retail & Learning Development", th: "ค้าปลีกสินค้าลักชัวรีและการพัฒนาการเรียนรู้", approval: "draft" },
  },
  skipLink: { en: "Skip to content", th: "ข้ามไปที่เนื้อหา", approval: "draft" },
  switcher: {
    group: { en: "Language / ภาษา", th: "Language / ภาษา", approval: "design" },
    en: { en: "English", th: "English", approval: "design" },
    th: { en: "ภาษาไทย", th: "ภาษาไทย", approval: "design" },
    announceEn: { en: "English selected", th: "English selected", approval: "draft" },
    announceTh: { en: "เลือกภาษาไทยแล้ว", th: "เลือกภาษาไทยแล้ว", approval: "draft" },
  },
  footer: {
    home: { en: "Home", th: "หน้าแรก", approval: "draft" },
    projects: { en: "Projects", th: "ผลงาน", approval: "N5" },
    about: { en: "About", th: "เกี่ยวกับฉัน", approval: "N5" },
    contact: { en: "Contact", th: "ติดต่อ", approval: "N5" },
    nav: { en: "Footer", th: "ส่วนท้าย", approval: "draft" },
    tagline: {
      en: "Luxury Retail & Learning Development — building product knowledge, coaching and clienteling capability for luxury teams.",
      th: "ค้าปลีกสินค้าลักชัวรีและการพัฒนาการเรียนรู้ — เสริมความรู้สินค้า การโค้ช และทักษะการดูแลลูกค้าระยะยาว (clienteling) ให้ทีมแบรนด์ลักชัวรี",
      approval: "draft",
    },
  },
  notFound: {
    eyebrow: { en: "Error 404", th: "ข้อผิดพลาด 404", approval: "draft" },
    titleA: { en: "This page is ", th: "หน้านี้", approval: "draft" },
    titleEm: { en: "not on display", th: "ไม่ได้จัดแสดง", approval: "draft" },
    titleB: { en: "", th: "อยู่", approval: "draft" },
    body: {
      en: "The page you are looking for may have been moved, or the link is out of date.",
      th: "หน้าที่คุณกำลังหาอาจถูกย้ายไปแล้ว หรือลิงก์อาจไม่เป็นปัจจุบัน",
      approval: "draft",
    },
    back: { en: "Back to home", th: "กลับหน้าแรก", approval: "draft" },
  },
} as const satisfies Record<string, UiEntry | Record<string, UiEntry>>;
