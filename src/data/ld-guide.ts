/**
 * ข้อมูลบทความ "แผนที่เส้นทางอาชีพ L&D ในไทย"
 * สรุปจากคู่มือ Career Roadmap for L&D Workbook (The L&D Academy) + ข้อมูลตลาดไทยที่ผู้เขียนรวบรวม
 * ตัวเลขทุกชุดอ้างตามแหล่งที่ระบุ ไม่ใช่ข้อมูลที่เว็บไซต์นี้สำรวจเอง
 */

// ตัวเลข 45/41 จาก CIPD Learning and Skills at Work 2020 (สรุปโดย TD Magazine) ส่วนโครงสร้างอื่นไม่มีตัวเลข
export const CIPD_STRUCTURES: { id: string; label: string; pct?: number; career: string; thai: string }[] = [
  { id: "hr-specialist", label: "อยู่ในทีม HR", pct: 45, career: "เติบโตตามสาย HRD/Talent ไปสู่ HR Director หรือ CHRO", thai: "พบในบริษัทขนาดกลางถึงใหญ่ ใช้ชื่อตำแหน่ง HRD หรือ L&D ภายใต้ฝ่ายทรัพยากรบุคคล" },
  { id: "separate", label: "แยกจาก HR ชัดเจน", pct: 41, career: "บริหารในรูป Learning Academy หรือขึ้นตรงต่อฝ่ายบริหาร", thai: "พบในเครือธุรกิจใหญ่หรือธุรกิจการเงิน เช่น Head of Learning Academy" },
  { id: "operations", label: "แบ่งงานกับฝ่ายปฏิบัติการ (เช่น Operations)", career: "เน้นทักษะหน้างาน มาตรฐานบริการ และผลิตภาพ", thai: "พบในค้าปลีก ร้านอาหาร โรงงาน สาขาธนาคาร เช่น Operation Trainer" },
  { id: "generalist", label: "เป็นส่วนหนึ่งของงาน HR ทั่วไป (องค์กรเล็ก)", career: "ทำงานแบบ HR Generalist ควบคู่สรรหาและสวัสดิการ", thai: "พบในธุรกิจขนาดย่อมหรือโรงงานที่ HR Officer ดูแลฝึกอบรมควบคู่" },
];

// PMAT / SHRM APAC Skill Intelligence (Thailand Spotlight): สัดส่วนองค์กรที่รายงานช่องว่างทักษะระดับสูง
export const SKILL_GAPS = [
  { label: "AI ดิจิทัล และข้อมูล", th: 85, apac: 78 },
  { label: "ภาวะผู้นำ และพฤติกรรม", th: 80, apac: 71 },
  { label: "นวัตกรรม และการแก้ปัญหา", th: 79, apac: 71 },
];

export const VERTICAL_ROLES = [
  {
    level: "ระดับ 1", title: "Administrator / Training Officer", range: "ประมาณ 23,000–35,000", mid: 29000, min: 23000, max: 35000,
    tasks: ["รวบรวมข้อมูลการเรียนรู้ ส่งหนังสือเชิญ ติดตามผู้เข้าอบรม", "สรุปรายงานการเข้าร่วมและแบบประเมิน", "ดูแลสื่ออุปกรณ์ จองสถานที่ และระบบ LMS", "จัดทำเอกสารโครงการและประชาสัมพันธ์หลักสูตร"],
    link: { label: "ฝึกจากแบบฟอร์ม Toolkit", href: "/toolkit" },
  },
  {
    level: "ระดับ 2", title: "Specialist / Instructional Designer", range: "ประมาณ 36,000–62,000", mid: 49000, min: 36000, max: 62000,
    tasks: ["วิเคราะห์ความจำเป็นในการพัฒนากับผู้เกี่ยวข้อง", "ออกแบบและจัดส่งการเรียนรู้ รวมถึงคอร์ส e-Learning", "ทำงานกับวิทยากรและผู้ให้บริการภายนอก", "ประเมินผลกระทบและบริหารงบรายโครงการ"],
    link: { label: "ดูกรณีศึกษา TNA → Follow-up", href: "/toolkit" },
  },
  {
    level: "ระดับ 3", title: "Manager / Capability Lead", range: "ประมาณ 45,000–120,000", mid: 82500, min: 45000, max: 120000,
    tasks: ["กำหนดยุทธศาสตร์การเรียนรู้ระยะยาว", "ผลักดันวัฒนธรรมการเรียนรู้และโน้มน้าวผู้บริหาร", "เชื่อมแผน L&D กับเป้าหมายธุรกิจ", "ออกแบบหลักสูตรและโค้ชผู้นำ"],
    link: { label: "ลองวางแผนช่องว่างทักษะทีม", href: "/planner" },
  },
  {
    level: "ระดับ 4", title: "Director / Head of Learning / CLO", range: "135,000 ขึ้นไป", mid: 167500, min: 135000, max: 200000,
    tasks: ["กำหนดทิศทางการพัฒนาคนทั้งองค์กร", "เป็นพันธมิตรเชิงกลยุทธ์กับ CEO และคณะกรรมการ", "ดูแลแผนสืบทอดตำแหน่งและกลุ่มศักยภาพสูง", "โค้ชผู้บริหารระดับสูง"],
    link: { label: "ดูวิธีคิดใน Toolkit", href: "/toolkit" },
  },
];

export const HORIZONTAL_ROLES = [
  { name: "Soft & Hard Skills Training", desc: "จัดฝึกอบรมทักษะเทคนิคที่วัดผลได้ และทักษะพฤติกรรม" },
  { name: "eLearning Creation", desc: "สร้างคอร์สออนไลน์และสื่อดิจิทัลบน LMS" },
  { name: "Leadership & Management", desc: "พัฒนาผู้นำและผู้จัดการทุกระดับ" },
  { name: "Team Development", desc: "วิเคราะห์พลวัตทีมและกิจกรรมเสริมการทำงานร่วมกัน" },
  { name: "HiPo Employee Development", desc: "โปรแกรมพนักงานศักยภาพสูงรองรับแผนสืบทอดตำแหน่ง" },
  { name: "Coaching", desc: "ช่วยผู้รับการโค้ชบรรลุเป้าหมายด้วยการตั้งคำถามและการฟัง" },
  { name: "Instructional Design", desc: "ออกแบบประสบการณ์เรียนรู้ตามช่องว่างทักษะอย่างเป็นระบบ" },
  { name: "L&D Cycle Specialist", desc: "เชี่ยวชาญขั้นใดขั้นหนึ่ง: วิเคราะห์ ออกแบบ จัดส่ง หรือประเมินผล" },
];

export type SkillCat = "strategy" | "design" | "leadership" | "stakeholder" | "personal";
export const CATEGORIES: { id: SkillCat; label: string }[] = [
  { id: "strategy", label: "กลยุทธ์ & ข้อมูล" },
  { id: "design", label: "ออกแบบการเรียนรู้" },
  { id: "leadership", label: "ผู้นำ & โครงการ" },
  { id: "stakeholder", label: "สื่อสาร & ผู้เกี่ยวข้อง" },
  { id: "personal", label: "คิดสร้างสรรค์ & พัฒนาตน" },
];

export const SKILLS: { name: string; cat: SkillCat; thaiPriority?: boolean }[] = [
  { name: "Analytical skills", cat: "strategy" }, { name: "Budgeting", cat: "strategy" },
  { name: "Business acumen", cat: "strategy", thaiPriority: true }, { name: "HR data analytics", cat: "strategy", thaiPriority: true },
  { name: "Organisational awareness", cat: "strategy" }, { name: "Organisational culture awareness", cat: "strategy" },
  { name: "Performance consulting", cat: "strategy", thaiPriority: true }, { name: "Risk management", cat: "strategy" },
  { name: "Strategy building", cat: "strategy" },
  { name: "Content curation", cat: "design", thaiPriority: true }, { name: "eLearning creation", cat: "design", thaiPriority: true },
  { name: "Facilitation", cat: "design" }, { name: "Instructional design", cat: "design" }, { name: "Needs analysis", cat: "design" },
  { name: "Programme planning and development", cat: "design" }, { name: "Training design", cat: "design" },
  { name: "Change management", cat: "leadership", thaiPriority: true }, { name: "Coaching", cat: "leadership", thaiPriority: true },
  { name: "Decision-making", cat: "leadership" }, { name: "Leadership theories", cat: "leadership", thaiPriority: true },
  { name: "People leadership", cat: "leadership" }, { name: "People management", cat: "leadership" }, { name: "Planning", cat: "leadership" },
  { name: "Project management", cat: "leadership" }, { name: "Time management", cat: "leadership" }, { name: "Vendor management", cat: "leadership" },
  { name: "Communication", cat: "stakeholder" }, { name: "Conflict management", cat: "stakeholder" }, { name: "Cross-cultural awareness", cat: "stakeholder" },
  { name: "Customer focus", cat: "stakeholder" }, { name: "Giving effective feedback", cat: "stakeholder" }, { name: "Influence", cat: "stakeholder" },
  { name: "Negotiations", cat: "stakeholder" }, { name: "Receiving feedback", cat: "stakeholder" }, { name: "Relationship building", cat: "stakeholder" },
  { name: "Stakeholder management", cat: "stakeholder", thaiPriority: true }, { name: "Teamwork and collaboration", cat: "stakeholder" },
  { name: "Continuous professional development", cat: "personal" }, { name: "Creativity and innovation", cat: "personal", thaiPriority: true },
  { name: "Critical thinking", cat: "personal", thaiPriority: true }, { name: "Emotional intelligence", cat: "personal" },
  { name: "Flexibility", cat: "personal" }, { name: "Problem-solving", cat: "personal" }, { name: "Productivity tools (MS Office, etc.)", cat: "personal" },
];

export const LEVELS = ["Beginner", "Emerging", "Developing", "Competent", "Expert"];

// แบบฝึกเลือกทิศทาง (จากหน้า Notion): คำถาม 4 ข้อแรกโยงกับสาย, ข้อ 5 เป็นทิศทางผู้เชี่ยวชาญ/ผู้บริหาร
export const DIRECTION_QUESTIONS = [
  { id: "analyse", q: "ฉันชอบวิเคราะห์ช่องว่างทักษะและปัญหาหน้างานแค่ไหน?", route: "capability" },
  { id: "design", q: "ฉันชอบออกแบบบทเรียน สื่อ และแบบฝึกแค่ไหน?", route: "design" },
  { id: "teach", q: "ฉันชอบสอน อำนวยกิจกรรม หรือโค้ชผู้เรียนแค่ไหน?", route: "coaching" },
  { id: "systems", q: "ฉันชอบจัดระบบข้อมูล กระบวนการ และติดตามผลแค่ไหน?", route: "operations" },
] as const;

export const DIRECTION_ROUTES: Record<string, { title: string; desc: string; href: string; link: string }> = {
  capability: { title: "Learning & Capability Development / Retail L&D", desc: "เชื่อมความรู้ L&D กับการพัฒนาทักษะทีมหน้าร้านและเป้าหมายธุรกิจ", href: "/toolkit", link: "ดู Toolkit: TNA → Follow-up" },
  design: { title: "Instructional Design / Learning Experience Design", desc: "ออกแบบบทเรียน คู่มือ microlearning แบบฝึก และประสบการณ์การเรียนรู้", href: "/practice", link: "ลองสถานการณ์ฝึกซ้อม" },
  coaching: { title: "Talent, Leadership & Coaching Development", desc: "พัฒนาผู้ฝึกสอน หัวหน้างาน และทักษะการโค้ช", href: "/planner", link: "ลอง Skill Gap & Coaching Planner" },
  operations: { title: "Training Operations / Learning Operations", desc: "จัดตารางอบรม ฐานข้อมูล กระบวนการประเมิน และรายงานผล", href: "/toolkit", link: "ดูแบบประเมินและแบบติดตามผล" },
};

export const SOURCES = [
  { label: "The L&D Academy — Career Roadmap for Learning and Development Workbook (ต้นฉบับคู่มือ ใช้อ้างอิงโครงสร้างบทบาทและรายการทักษะ)", href: "https://drive.google.com/open?id=1atvSri5qWEw_iISwvL8FchfNj9JKUESn" },
  { label: "PMAT / SHRM APAC Skill Intelligence — Thailand Spotlight", href: "https://www.pmat.or.th/blog/pmat-shrm-thailand-spotlight-asia-hrd-congress-2026" },
  { label: "JobsDB — Learning and Development Specialist salary", href: "https://th.jobsdb.com/career-advice/role/learning-and-development-specialist/salary" },
  { label: "JobsDB — Learning and Development Manager salary", href: "https://th.jobsdb.com/career-advice/role/learning-and-development-manager/salary" },
  { label: "CIPD — Learning and Skills at Work 2020", href: "https://www.cipd.org/en/knowledge/reports/learning-skills-work/" },
  { label: "TD Magazine — สรุปผลสำรวจ CIPD 2020 (ตัวเลข 45% / 41%)", href: "https://td.org/content/td-magazine/uk-companies-are-coming-up-short-in-confronting-skills-deficits" },
  { label: "STEMPlus — สิทธิประโยชน์ด้านการพัฒนากำลังคน", href: "https://www.stemplus.or.th/benefits" },
  { label: "กรมพัฒนาฝีมือแรงงาน (DSD) — พ.ร.บ.ส่งเสริมการพัฒนาฝีมือแรงงาน พ.ศ. 2545", href: "https://www.dsd.go.th" },
];
