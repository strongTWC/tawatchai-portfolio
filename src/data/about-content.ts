/** เนื้อหาหน้า About ที่โต้ตอบได้ — แก้รูป/ข้อความที่นี่ที่เดียว */

export const JOURNEY_IMAGES: Record<string, { src: string; alt: string; caption: string }> = {
  "01": {
    src: "/images/journey-01.jpg", // แทนรูปได้ที่นี่ (ไฟล์ใน public/images)
    alt: "Skincare bottles and a jar tied with a teal ribbon on ivory linen",
    caption: "The floor — products, ritual, client conversation",
  },
  "02": {
    src: "/images/journey-02.jpg",
    alt: "Makeup swatches and brushes laid out on handmade paper",
    caption: "The craft — product knowledge, colour and technique shared with the team",
  },
  "03": {
    src: "/images/journey-03.jpg",
    alt: "An open blank notebook and a brass pen beside a skincare bottle",
    caption: "The direction — a blank page for learning design",
  },
};

export type Proof = { en: string; th: string; source: "owner" | "qualitative" };

/**
 * หลักฐานต่อทักษะ (key ต้องตรงกับ profile.skills)
 * source "owner" = ตัวเลขที่เจ้าของเว็บไซต์ให้มาเอง (ยังไม่มีเอกสารยืนยันในโปรเจกต์)
 * source "qualitative" = บรรยายงานที่ทำ ไม่มีตัวเลข
 */
export const SKILL_PROOF: Record<string, Proof> = {
  "Luxury Sales & Clienteling": {
    en: "Lifted units per transaction (UPT) from 1.7 to 3.1 by linking products to the client's needs.",
    th: "เพิ่มยอดขายต่อบิล (SPT) จาก 1.7 เป็น 3.1 ชิ้น ด้วยการเชื่อมโยงสินค้า",
    source: "owner",
  },
  "VIP Client Management": {
    en: "Managed a VIP client base of 150 clients with personal follow-up.",
    th: "บริหารฐานลูกค้า VIP 150 ราย",
    source: "owner",
  },
  "Product Knowledge Development": {
    en: "Designed a selling-points job aid and short videos that supported skincare sales in a team of 40 within one month.",
    th: "ออกแบบคู่มือสรุปจุดขาย (Job Aid) และวิดีโอสั้น ช่วยดันยอดกลุ่มสกินแคร์ในทีม 40 คนภายใน 1 เดือน",
    source: "owner",
  },
  "Coaching & OJT Support": {
    en: "Coached a team of 30 across 4 counters with a 10-minute morning brief and on-the-floor shadowing.",
    th: "ดูแลและโค้ชชิ่งทีมงาน 30 คน ใน 4 เคาน์เตอร์ ด้วย 10-minute morning brief และการประกบสอนหน้างาน",
    source: "owner",
  },
  Onboarding: {
    en: "Set up orientation and a practical rubric to assess new staff so they are ready to serve to luxury brand standard.",
    th: "วางระบบปฐมนิเทศและประเมินทักษะพนักงานใหม่ (Practical Rubric) ให้พร้อมรับลูกค้าตามมาตรฐานแบรนด์ลักชัวรี",
    source: "owner",
  },
  "Visual Merchandising": {
    en: "Refreshed counter displays to brand guidelines alongside daily sales work.",
    th: "ดูแลการจัดเคาน์เตอร์และดิสเพลย์ตามไกด์ไลน์แบรนด์ควบคู่กับงานขาย",
    source: "qualitative",
  },
  "Workshop Facilitation": {
    en: "Designed and ran short floor workshops, such as a customer-discovery session (see Projects).",
    th: "ออกแบบและเป็นวิทยากรเวิร์กช็อปสั้นหน้างาน เช่น Customer Discovery (ดูในหน้า Projects)",
    source: "qualitative",
  },
  "Learning & Development": {
    en: "Built an L&D toolkit and an interactive practice scenario tool to show the approach (see Toolkit and Practice).",
    th: "สร้าง L&D Toolkit และเครื่องมือฝึกซ้อมสถานการณ์เพื่อแสดงวิธีคิด (ดูหน้า Toolkit และ Practice)",
    source: "qualitative",
  },
  "Service Excellence": {
    en: "Delivered client service to a luxury brand standard on the boutique floor, and now practises it through scenario design.",
    th: "ให้บริการลูกค้าตามมาตรฐานลักชัวรีหน้าบูติก และนำมาออกแบบเป็นสถานการณ์ฝึกซ้อม",
    source: "qualitative",
  },
};
