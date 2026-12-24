// Short bilingual copy for /projects only. Other views use the full project summary.
export const projectSummaries: Partial<Record<string, { en: string; th: string }>> = {
  p01: {
    en: "How can advisors explain an ingredient without reciting a list? The programme linked skincare science to daily routines and client conversations.",
    th: "ทีมฝึกอธิบายส่วนผสมผ่านขั้นตอนดูแลผิวในชีวิตประจำวัน เพื่อให้ลูกค้าเข้าใจว่าสินค้าแต่ละชิ้นเหมาะกับตัวเองอย่างไร",
  },
  p02: {
    en: "A one-month project across four counters used short videos and weekly tips to help advisors pair N1 skincare with makeup such as foundation.",
    th: "โครงการ 1 เดือนใน 4 เคาน์เตอร์ ใช้วิดีโอสั้นและการแชร์เทคนิคทุกสัปดาห์ เพื่อให้ทีมลองแนะนำสกินแคร์ N1 ควบคู่กับเมคอัพ เช่น รองพื้น",
  },
  p03: {
    en: "When clients are unsure what they want, how do you start? This workshop gives advisors practice in asking, listening and knowing when to pause.",
    th: "เมื่อลูกค้ายังบอกไม่ได้ว่าต้องการอะไร BA ควรถามอย่างไร? เวิร์กชอปนี้ชวนฝึกตั้งคำถาม ฟัง และเว้นจังหวะก่อนแนะนำสินค้า",
  },
  p04: {
    en: "I supported new hires and colleagues changing roles through floor shadowing, guided practice and feedback during their first weeks.",
    th: "ช่วงสัปดาห์แรกของการทำงาน พนักงานใหม่และผู้ที่เปลี่ยนบทบาทได้สังเกตการให้บริการ ลองปฏิบัติจริง และรับคำแนะนำหลังฝึก",
  },
  p05: {
    en: "A guide to planning personal follow-ups after a purchase, from organising client records to deciding when a handwritten note fits better than a digital message.",
    th: "หลังการขายควรติดต่อลูกค้าเมื่อไรและด้วยวิธีไหน? คู่มือนี้เสนอวิธีจัดข้อมูลลูกค้าและเลือกใช้ทั้งข้อความดิจิทัลและการ์ดเขียนมือ",
  },
  p06: {
    en: "What should a new beauty advisor be ready to do at 30, 60 and 90 days? This plan moves from brand and product knowledge to supervised consultations.",
    th: "เมื่อครบ 30, 60 และ 90 วัน BA ใหม่ควรทำอะไรได้บ้าง? แผนนี้เรียงลำดับจากการรู้จักแบรนด์และสินค้าไปสู่การดูแลลูกค้าภายใต้การแนะนำ",
  },
  p07: {
    en: "Interview role-plays, first-90-day check-ins and peer recognition activities give store managers practical ways to support a new team member.",
    th: "ผู้จัดการร้านใช้ชุดตัวอย่างนี้ฝึกสัมภาษณ์ วางแผนพูดคุยกับพนักงานใหม่ใน 90 วันแรก และชวนทีมชื่นชมผลงานของเพื่อนร่วมงาน",
  },
  p08: {
    en: "When sales fall short, which skill should the team practise next? This framework turns sales targets into a weekly practice plan.",
    th: "เมื่อยอดขายต่ำกว่าเป้า ทีมควรฝึกทักษะไหนต่อ? กรอบนี้ช่วยผู้จัดการแปลงเป้าหมายการขายเป็นกิจกรรมฝึกทักษะรายสัปดาห์",
  },
  p09: {
    en: "A guide to describing fragrance families and layering through stories that help clients imagine how a scent might feel.",
    th: "คู่มือฝึกเล่าเรื่องน้ำหอมผ่านกลุ่มกลิ่นและการจับคู่กลิ่น ช่วยให้ BA ถ่ายทอดความรู้สึกของกลิ่นด้วยภาษาที่ลูกค้าเข้าใจง่าย",
  },
  p10: {
    en: "What should a coach watch for during a consultation? This checklist connects observed behaviour to follow-up questions and specific feedback.",
    th: "ระหว่างที่ BA ดูแลลูกค้า ผู้โค้ชควรสังเกตอะไร? เช็กลิสต์นี้เชื่อมพฤติกรรมที่เห็นกับคำถามและคำแนะนำที่นำไปฝึกต่อได้",
  },
  p18: {
    en: "Where do employees need more support? This Canva prototype combines a learning needs survey, a product quiz and assessment rules. It has not been deployed for staff use.",
    th: "พนักงานต้องการความช่วยเหลือด้านไหน? ต้นแบบใน Canva รวมแบบสำรวจความต้องการ แบบทดสอบความรู้สินค้า และเกณฑ์ประเมินไว้ด้วยกัน ยังไม่ได้เปิดใช้กับพนักงานจริง",
  },
};

type Copy = { en: string; th: string };

/** เนื้อหาเสริมของการ์ดแบบ featured ตัวเลขต้องมาจาก case study ที่ Owner ยืนยันแล้วเท่านั้น */
export type ProjectHighlight = {
  intro: Copy;
  metrics: { value: string | Copy; label: Copy; approximate?: boolean }[];
  changeTitle: Copy;
  change: Copy;
};

export const projectHighlights: Partial<Record<string, ProjectHighlight>> = {
  p02: {
    intro: {
      en: "N1 skincare sales were below target. Some advisors assumed makeup clients would decline skincare before asking. I led a one-month project at one store, working with skincare specialists and trainers to show how to introduce lotion during a foundation consultation.",
      th: "เมื่อยอดขายสกินแคร์ N1 ต่ำกว่าเป้า พบว่าพนักงานบางคนคิดว่าลูกค้าที่มาซื้อเมคอัพคงไม่สนใจสกินแคร์ จึงริเริ่มโครงการ 1 เดือนในสาขาเดียว ร่วมกับผู้เชี่ยวชาญด้านสกินแคร์และทีมฝึกอบรม สาธิตวิธีแนะนำโลชั่นขณะช่วยลูกค้าเลือกรองพื้น",
    },
    metrics: [
      { value: "40", approximate: true, label: { en: "Team size", th: "ขนาดทีม (คน)" } },
      { value: "4", label: { en: "Short videos", th: "วิดีโอ (คลิป)" } },
      { value: "8", label: { en: "Visuals", th: "ภาพประกอบ" } },
      { value: { en: "Weekly", th: "ทุกสัปดาห์" }, label: { en: "Progress reviews", th: "ติดตามผล" } },
    ],
    changeTitle: { en: "What changed on the floor", th: "สิ่งที่เปลี่ยนไปที่เคาน์เตอร์" },
    change: {
      en: "Advisors reported successful sales after pairing lotion with foundation. Colleagues then adapted the approach to serums and creams on their own.",
      th: "พนักงานรายงานว่าขายได้เมื่อแนะนำโลชั่นคู่กับรองพื้น เพื่อนร่วมทีมจึงลองนำวิธีนี้ไปปรับใช้กับเซรั่มและครีมด้วยตัวเอง",
    },
  },
};
