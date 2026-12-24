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

export type Proof = { en: string; th: string; source: "owner" | "cv" | "qualitative"; hidden?: boolean };

/**
 * หลักฐานต่อทักษะ (key ต้องตรงกับ profile.skills)
 * source "cv" = ตรงกับ Master CV ของเจ้าของ
 * source "owner" = ตัวเลขที่เจ้าของให้มาเอง (150 VIP, SPT 1.7→3.1) ยังไม่มีเอกสารยืนยัน
 * source "qualitative" = บรรยายงานที่ทำ ไม่มีตัวเลข
 */
export const SKILL_PROOF: Record<string, Proof> = {
  "Luxury Sales & Clienteling": {
    en: "Raised units per transaction (UPT) from 1.7 to 3.1 items per bill by linking products to the client's needs.",
    th: "เพิ่มจำนวนชิ้นต่อบิล (UPT: Units per Transaction) จาก 1.7 เป็น 3.1 ชิ้น ด้วยการเชื่อมโยงสินค้า",
    source: "owner",
    hidden: true, // ซ่อนชั่วคราว: รอยืนยันช่วงเวลา/กลุ่มที่วัด/ขอบเขตผลลัพธ์ (อนุมัติ 2026-12-15)
  },
  "VIP Client Management": {
    en: "Managed a VIP client base of 150 clients with personal follow-up.",
    th: "บริหารฐานลูกค้า VIP 150 ราย",
    source: "owner",
    hidden: true, // ซ่อนชั่วคราว: รอยืนยันที่มาของตัวเลข (อนุมัติ 2026-12-15)
  },
  "Product Knowledge Development": {
    en: "Designed a selling-points job aid and short videos to help the team present skincare with confidence.",
    th: "ออกแบบคู่มือสรุปจุดขาย (Job Aid) และวิดีโอสั้น ช่วยให้ทีมนำเสนอสกินแคร์ได้มั่นใจขึ้น",
    source: "qualitative",
  },
  "Coaching & OJT Support": {
    en: "Supported coaching and skill development for approximately 30 colleagues, with store visits around twice a month, a 10-minute morning brief and on-the-floor shadowing.",
    th: "สนับสนุนการโค้ชและพัฒนาทักษะให้เพื่อนร่วมงานประมาณ 30 คน เยี่ยมร้านราวเดือนละ 2 ครั้ง พร้อม 10-minute morning brief และการประกบสอนหน้างาน",
    source: "cv",
  },
  Onboarding: {
    en: "Supported onboarding and OJT for approximately 50 new hires, with a practical rubric to check readiness to serve to luxury brand standard.",
    th: "ดูแล onboarding และ OJT พนักงานใหม่ประมาณ 50 คน พร้อม Practical Rubric ประเมินความพร้อมตามมาตรฐานแบรนด์ลักชัวรี",
    source: "cv",
  },
  "Visual Merchandising": {
    en: "Refreshed counter displays to brand guidelines alongside daily sales work.",
    th: "ดูแลการจัดเคาน์เตอร์และดิสเพลย์ตามไกด์ไลน์แบรนด์ควบคู่กับงานขาย",
    source: "qualitative",
  },
  "Workshop Facilitation": {
    en: "Supported retail training and on-the-job coaching. A customer-discovery workshop design is shown in Projects as a portfolio demonstration.",
    th: "สนับสนุนการฝึกอบรมพนักงานค้าปลีกและการโค้ชหน้างาน ส่วนงานออกแบบเวิร์กช็อป Customer Discovery แสดงอยู่ในหน้า Projects ในฐานะตัวอย่างผลงานสำหรับ Portfolio",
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
