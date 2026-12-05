/**
 * ข้อมูลบทความ "แผนที่เส้นทางอาชีพ L&D ในไทย"
 * สรุปจากคู่มือ Career Roadmap for L&D Workbook (The L&D Academy) + ข้อมูลตลาดไทยที่ผู้เขียนรวบรวม
 * ตัวเลขทุกชุดอ้างตามแหล่งที่ระบุ ไม่ใช่ข้อมูลที่เว็บไซต์นี้สำรวจเอง
 */

// CIPD Learning and Skills at Work 2020, Figure 6 (ทุกองค์กร n=1,217, ส่วนใหญ่อยู่ในสหราชอาณาจักร) รวม 100%
export const CIPD_STRUCTURES: { id: string; label: string; pct: number; note: string }[] = [
  { id: "hr-specialist", label: "ฝ่าย/ตำแหน่งเฉพาะทางภายใน HR", pct: 29, note: "เส้นทางมักต่อยอดไปสาย HRD, Talent หรือ HR Director" },
  { id: "operations", label: "อยู่กับฝ่ายปฏิบัติการและ/หรือผู้จัดการสายงาน", pct: 18, note: "เน้นทักษะหน้างานและการโค้ชทีม ตัวอย่างเช่นงานเทรนเนอร์ในธุรกิจบริการ" },
  { id: "generalist", label: "เป็นส่วนหนึ่งของงาน HR ทั่วไป", pct: 16, note: "งานกว้างและหลากหลาย ฝึกอบรมเป็นหนึ่งในหลายหน้าที่" },
  { id: "split", label: "บางส่วนอยู่ใน HR บางส่วนรายงานที่อื่น", pct: 14, note: "ต้องประสานงานข้ามทีมและแยกบทบาทให้ชัด" },
  { id: "separate", label: "แยกจาก HR โดยมีสายรายงานต่างหาก", pct: 11, note: "เส้นทางแยกอิสระ เช่น Academy ที่ขึ้นตรงต่อผู้บริหาร" },
  { id: "ops-delivery", label: "เป็นส่วนหนึ่งของงานปฏิบัติการในสายธุรกิจ", pct: 10, note: "ผสานกับการส่งมอบงานของสายธุรกิจโดยตรง" },
  { id: "compliance", label: "รายงานต่อฝ่ายกำกับดูแลและกฎระเบียบ", pct: 2, note: "พบน้อย มักเกี่ยวกับงานที่มีข้อกำหนดเข้มงวด" },
];

// PMAT / SHRM APAC Skill Intelligence (Thailand Spotlight): สัดส่วนองค์กรที่รายงานช่องว่างทักษะระดับสูง
export const SKILL_GAPS = [
  { label: "AI ดิจิทัล และข้อมูล", th: 85, apac: 78 },
  { label: "ภาวะผู้นำ และพฤติกรรม", th: 80, apac: 71 },
  { label: "นวัตกรรม และการแก้ปัญหา", th: 79, apac: 71 },
];

export const VERTICAL_ROLES = [
  {
    level: "ระดับ 1", title: "Training Officer / Coordinator", range: "ประมาณ 23,000–35,000", min: 23000, max: 35000,
    tasks: ["ดูแลงานประจำวันของการอบรม: นัดหมาย เอกสาร ข้อมูลผู้เข้าเรียน", "ประสานวิทยากร สถานที่ และระบบเรียนออนไลน์", "รวบรวมแบบประเมินและทำรายงานสรุป"],
    link: { label: "ฝึกจากแบบฟอร์ม Toolkit", href: "/toolkit" },
  },
  {
    level: "ระดับ 2", title: "Specialist / Instructional Designer", range: "ประมาณ 36,000–62,000", min: 36000, max: 62000,
    tasks: ["สำรวจความจำเป็นในการพัฒนากับหัวหน้างาน", "ออกแบบหลักสูตร สื่อ และกิจกรรมการเรียนรู้", "วัดผลหลังอบรมและบริหารงบรายโครงการ"],
    link: { label: "ดูกรณีศึกษา TNA → Follow-up", href: "/toolkit" },
  },
  {
    level: "ระดับ 3", title: "Manager / Head of Learning", range: "ประมาณ 45,000–120,000", min: 45000, max: 120000,
    tasks: ["วางทิศทางการพัฒนาคนให้ตรงกับเป้าหมายธุรกิจ", "โน้มน้าวผู้บริหารให้ลงทุนกับการเรียนรู้", "พัฒนาผู้นำและโค้ชผู้บริหาร"],
    link: { label: "ลองวางแผนช่องว่างทักษะทีม", href: "/planner" },
  },
];

export type Pillar = "strategy" | "design" | "leadership" | "business";
export const PILLARS: { id: Pillar; label: string }[] = [
  { id: "strategy", label: "กลยุทธ์ & ข้อมูล" },
  { id: "design", label: "ออกแบบการเรียนรู้" },
  { id: "leadership", label: "ผู้นำ & เปลี่ยนแปลง" },
  { id: "business", label: "ธุรกิจ & ผู้เกี่ยวข้อง" },
];

// 12 สมรรถนะ จัดกลุ่มโดยผู้เขียน อ้างแนวคิดจาก ATD Capability Model และ CIPD Profession Map
// star = ตรงกับด้านที่ PMAT/SHRM รายงานช่องว่างสูง (ข้อมูล, ภาวะผู้นำ, นวัตกรรม/ดิจิทัล)
export const COMPETENCIES: { name: string; pillar: Pillar; desc: string; star?: boolean }[] = [
  { name: "Business insight", pillar: "strategy", desc: "โยงแผนพัฒนาทักษะกับรายได้ ต้นทุน และ KPI ของธุรกิจ" },
  { name: "People & learning analytics", pillar: "strategy", desc: "ใช้ข้อมูลการเรียนรู้เทียบกับผลงานและการรักษาคน", star: true },
  { name: "Evaluating impact", pillar: "strategy", desc: "วัดผลลัพธ์ให้มากกว่าความพึงพอใจของผู้เรียน" },
  { name: "Labour law & tax awareness", pillar: "strategy", desc: "เข้าใจโควตาฝึกอบรมและสิทธิภาษีที่เกี่ยวกับงบอบรมในไทย" },
  { name: "Needs & capability analysis", pillar: "design", desc: "หาช่องว่างทักษะของคนและทีมก่อนออกแบบหลักสูตร" },
  { name: "Instructional design", pillar: "design", desc: "ออกแบบการเรียนรู้ให้เหมาะกับผู้ใหญ่และใช้ได้จริงหน้างาน" },
  { name: "Digital & AI-enabled learning", pillar: "design", desc: "เลือกใช้เทคโนโลยีและ AI ให้ช่วยการเรียนรู้", star: true },
  { name: "Coaching", pillar: "leadership", desc: "ใช้การฟังและตั้งคำถามช่วยให้ผู้อื่นพัฒนา", star: true },
  { name: "Career & leadership development", pillar: "leadership", desc: "วางเส้นทางเติบโตและเตรียมผู้นำรุ่นต่อไป", star: true },
  { name: "Change & culture", pillar: "leadership", desc: "ช่วยให้คนปรับตัวกับการเปลี่ยนแปลงและวิธีทำงานใหม่" },
  { name: "Consulting & business partnering", pillar: "business", desc: "เป็นที่ปรึกษาให้หัวหน้าสายงานและโน้มน้าวด้วยข้อมูล" },
  { name: "Facilitation & learner engagement", pillar: "business", desc: "นำกระบวนการเรียนรู้และกระตุ้นให้นำไปใช้หน้างาน" },
];

// เกณฑ์ 3 ระดับ (ผู้เขียนกำหนดเอง ใช้เพื่อประเมินตนเอง)
export const LEVELS = ["Exploring", "Capable", "Advanced"];
export const LEVEL_HINT = ["เพิ่งเริ่มเรียนรู้", "ทำได้เองสม่ำเสมอ", "สอนหรือวางระบบให้ผู้อื่นได้"];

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
  { label: "CIPD — Learning and Skills at Work 2020 (รูปที่ 6 โครงสร้างฝ่าย L&D)", href: "https://prod.cipd.org/globalassets/media/comms/news/asd1learning-skills-work-report-1_tcm18-79434.pdf" },
  { label: "ATD — Talent Development Capability Model (3 กลุ่ม 23 สมรรถนะ)", href: "https://www.td.org/capability-model/FAQs" },
  { label: "CIPD — Profession Map (ความรู้และพฤติกรรมวิชาชีพ 4 ระดับ)", href: "https://www.cipd.org/uk/the-people-profession/the-profession-map/how-it-works/" },
  { label: "PMAT / SHRM APAC Skill Intelligence — Thailand Spotlight", href: "https://www.pmat.or.th/blog/pmat-shrm-thailand-spotlight-asia-hrd-congress-2026" },
  { label: "JobsDB — Learning and Development Specialist salary", href: "https://th.jobsdb.com/career-advice/role/learning-and-development-specialist/salary" },
  { label: "JobsDB — Learning and Development Manager salary", href: "https://th.jobsdb.com/career-advice/role/learning-and-development-manager/salary" },
  { label: "STEMPlus — สิทธิประโยชน์ด้านการพัฒนากำลังคน", href: "https://www.stemplus.or.th/benefits" },
  { label: "กรมพัฒนาฝีมือแรงงาน (DSD) — พ.ร.บ.ส่งเสริมการพัฒนาฝีมือแรงงาน พ.ศ. 2545", href: "https://www.dsd.go.th" },
  { label: "The L&D Academy — Career Roadmap for Learning and Development (อ้างอิงโดยได้รับอนุญาตจากผู้จัดทำ ดาวน์โหลดต้นฉบับได้ที่ลิงก์นี้)", href: "https://www.thelndacademy.com/product-page/career-roadmap-for-learning-and-development" },
];


// รายการ 44 ทักษะและสมรรถนะสำหรับมืออาชีพสาย L&D จาก "Career Roadmap for L&D" หน้า 16 (© The L&D Academy)
// ใช้โดยได้รับอนุญาตเป็นลายลักษณ์อักษร มีเงื่อนไขคือต้องให้เครดิตและลิงก์กลับไปที่ ACADEMY_SOURCE_URL
export const ACADEMY_SOURCE_URL = "https://www.thelndacademy.com/product-page/career-roadmap-for-learning-and-development";
export const ACADEMY_SKILLS: string[] = [
  "Analytical skills", "Budgeting", "Business acumen", "Change management", "Coaching", "Communication",
  "Conflict management", "Content curation", "Continuous professional development", "Creativity and innovation",
  "Critical thinking", "Cross-cultural awareness", "Customer focus", "Decision-making", "eLearning creation",
  "Emotional intelligence", "Facilitation", "Flexibility", "Giving effective feedback", "HR data analytics",
  "Influence", "Instructional design", "Leadership theories", "Needs analysis", "Negotiations",
  "Organisational awareness", "Organisational culture awareness", "People leadership", "People management",
  "Performance consulting", "Planning", "Problem-solving", "Productivity tools (MS Office, etc.)",
  "Programme planning and development", "Project management", "Receiving feedback", "Relationship building",
  "Risk management", "Stakeholder management", "Strategy building", "Teamwork and collaboration",
  "Time management", "Training design", "Vendor management",
];
