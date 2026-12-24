"use client";

// เนื้อหาหน้า About (client) เพื่อสลับภาษา
// ข้อความ EN/TH ตาม "ABOUT ME — Editorial Review 01 (Implementation Copy)" ที่เจ้าของอนุมัติ 2026-12-15
// ห้ามเพิ่มตัวเลขหรือคำกล่าวอ้างนอกเหนือจากข้อความที่อนุมัติ
import { Reveal } from "@/components/layout/reveal";
import { CareerJourney } from "@/components/sections/career-journey";
import { ArrowButton } from "@/components/ui/arrow-button";
import { KEY_METRICS, type KeyMetric } from "@/data/key-metrics";
import { profile } from "@/data/profile";
import { T } from "@/lib/i18n/t";
import { withEm } from "@/lib/i18n/format";
import { useLang } from "@/lib/i18n/provider";
import { tx } from "@/i18n/th";
import { localProfile } from "@/i18n/localize-data";

const JOURNEY = [
  {
    index: "01",
    title: "The floor",
    titleTh: tx("about.journey.01.title"),
    bodyTh: tx("about.journey.01.body"),
    body: "Experience in high-end beauty and luxury retail, including luxury sales, clienteling and service. CHANEL employment concluded on 31 August 2026.",
  },
  {
    index: "02",
    title: "The craft",
    titleTh: tx("about.journey.02.title"),
    bodyTh: tx("about.journey.02.body"),
    body: "Alongside frontline sales, the work included product knowledge sharing, visual merchandising, OJT, onboarding and coaching support for team members.",
  },
  {
    index: "03",
    title: "The direction",
    titleTh: tx("about.journey.03.title"),
    bodyTh: tx("about.journey.03.body"),
    body: "The next career focus is Retail Training and Learning & Development, bringing practical boutique experience into product learning and team capability development.",
  },
];

const PROGRESSION = ["Beauty Advisor", "Makeup Specialist", "Senior Specialist"];

const RESPONSIBILITIES = [
  {
    en: "Supported coaching and skill development for approximately 30 colleagues across approximately 4 counters.",
    th: "สนับสนุนการโค้ชและพัฒนาทักษะให้เพื่อนร่วมงานประมาณ 30 คน ในราว 4 เคาน์เตอร์",
  },
  {
    en: "Supported onboarding for approximately 50 new hires.",
    th: "สนับสนุน Onboarding ให้พนักงานใหม่ประมาณ 50 คน",
  },
  {
    en: "Shared product knowledge and helped colleagues practise customer consultations.",
    th: "แบ่งปันความรู้สินค้าและช่วยเพื่อนร่วมทีมฝึกพูดคุยกับลูกค้า",
  },
  {
    en: "Observed selling conversations, provided feedback and encouraged staff to retry.",
    th: "สังเกตการแนะนำสินค้า ให้ Feedback และเปิดโอกาสให้พนักงานลองทำอีกครั้ง",
  },
];

// ตัวเลขตาม Approved Brief ABOUT-UI-03 (ห้ามเพิ่มหรือเปลี่ยนค่าเอง)
// ~30 และ ~50 ใช้ค่าและป้ายเดียวกับ Home/HR จาก KEY_METRICS คนละขอบเขตกัน ห้ามรวมยอด
const METRICS: Pick<KeyMetric, "value" | "approximate" | "label">[] = [
  { value: "4", label: { en: "Counters", th: "เคาน์เตอร์" } },
  ...KEY_METRICS.filter((m) => m.id === "colleagues"),
  ...KEY_METRICS.filter((m) => m.id === "hires"),
];

const SKILLS = [
  {
    name: "Product Knowledge Development",
    en: "Turned product information into short explanations and job aids that colleagues could use with customers.",
    th: "สรุปข้อมูลสินค้าเป็นคำอธิบายสั้น ๆ และใบช่วยงานที่ทีมใช้แนะนำลูกค้าได้",
  },
  {
    name: "Coaching & OJT",
    en: "Observed customer conversations, gave specific feedback and supported a second attempt.",
    th: "สังเกตการพูดคุยกับลูกค้า ให้ Feedback ที่เจาะจง และช่วยให้พนักงานลองทำซ้ำ",
  },
  {
    name: "Onboarding",
    en: "Supported new team members as they learned product knowledge, service routines and daily floor practice.",
    th: "ช่วยพนักงานใหม่เรียนรู้สินค้า ขั้นตอนบริการ และการทำงานประจำวันหน้าร้าน",
  },
  {
    name: "Learning Design",
    en: "Studied ADDIE, SAM, GROW, Bloom’s Taxonomy and Kirkpatrick through independent learning and applied relevant concepts to portfolio projects.",
    th: "ศึกษา ADDIE, SAM, GROW, Bloom’s Taxonomy และ Kirkpatrick ด้วยตนเอง และนำแนวคิดที่เหมาะสมมาประยุกต์ใช้กับงานใน Portfolio",
  },
];

const SUMMARY_EN =
  "Luxury retail professional with 15+ years of experience, including 10 years at CHANEL. Progressed from Beauty Advisor to Makeup Specialist and Senior Specialist, with an Assistant Trainer assignment supporting product training, onboarding and floor coaching. Now focused on Retail Training and Learning & Development.";
const SUMMARY_TH =
  "มีประสบการณ์ในธุรกิจค้าปลีกระดับไฮเอนด์กว่า 15 ปี รวมถึง 10 ปีกับ CHANEL เติบโตจาก Beauty Advisor สู่ Makeup Specialist และ Senior Specialist พร้อมได้รับมอบหมายให้สนับสนุนงาน Assistant Trainer ทั้งการอบรมสินค้า Onboarding และการโค้ชหน้างาน ปัจจุบันมุ่งสู่งาน Retail Training และ Learning & Development";

const SECTION_LABEL = "font-mono text-xs uppercase tracking-widest2 text-teal";

export function AboutContent() {
  const employment = profile.employmentHistory[0];
  const { lang } = useLang();
  const th = lang === "th";
  const { value: localized, langOf } = localProfile(profile, lang);
  return (
    <>
      <section data-testid="about-hero" className="pt-24 sm:pt-28 lg:pt-32">
        <div className="mx-auto max-w-7xl px-6 sm:px-10 lg:px-16">
          <Reveal>
            <p className="font-mono text-xs uppercase tracking-widest2 text-teal"><T en="About" th={tx("about.eyebrow")} /></p>
            <h1 className="mt-6 max-w-4xl font-serif text-4xl font-light leading-[1.08] tracking-tight sm:text-5xl lg:text-6xl">
              <T
                en={
                  <>
                    From the boutique floor to <em className="italic text-teal">Learning & Development</em>
                  </>
                }
                th={withEm(tx("about.title"), "italic text-teal")}
              />
            </h1>
            <p className="mt-8 max-w-2xl text-lg leading-relaxed text-stone">
              <T en={SUMMARY_EN} th={SUMMARY_TH} />
            </p>
          </Reveal>
        </div>
      </section>

      <section data-testid="about-history-section" className="pb-12 pt-16 sm:pb-16 sm:pt-20">
        <div className="mx-auto max-w-7xl px-6 sm:px-10 lg:px-16">
          <Reveal>
            <h2 className={SECTION_LABEL}>
              <T en="Career Progression" th="เส้นทางความก้าวหน้าในอาชีพ" />
            </h2>
            <div className="mt-8 grid grid-cols-1 gap-10 border-t border-hairline pt-8 md:grid-cols-2 md:gap-10" data-testid="employment-history-list">
              <div data-testid="employment-entry">
                <p lang={th ? "en" : undefined} className="font-serif text-xl tracking-tight sm:text-2xl">{employment.company}</p>
                <p className="mt-1 font-mono text-[10px] uppercase tracking-widest text-stone"><T en={employment.period} th="สิ้นสุดการทำงาน 31 สิงหาคม 2026" /></p>
                <ol className="relative mt-6 flex flex-col gap-3 pl-6 before:absolute before:bottom-2 before:left-[3px] before:top-2 before:w-px before:bg-teal/40" data-testid="progression-list">
                  {PROGRESSION.map((title, i) => (
                    <li key={title} className="relative flex items-baseline gap-4">
                      <span aria-hidden className="absolute -left-6 top-2 h-[7px] w-[7px] rounded-full border border-teal bg-ivory" />
                      <span className="font-mono text-[10px] text-teal">0{i + 1}</span>
                      <span lang="en" className="font-serif text-lg sm:text-xl">{title}</span>
                    </li>
                  ))}
                </ol>
              </div>
              <div data-testid="assignment-block" className="flex h-full flex-col border-l-2 border-gold bg-ivory-soft px-6 py-5">
                <p className="font-mono text-[10px] uppercase tracking-widest text-teal">
                  <T en="Training responsibilities" th="ความรับผิดชอบด้านการอบรม" />
                </p>
                <p lang="en" className="mt-3 font-serif text-lg">Assistant Trainer assignment</p>
                <p className="mt-3 text-sm leading-relaxed text-ink-soft">
                  <T
                    en="Supported product training, onboarding and floor coaching through an Assistant Trainer assignment alongside my retail responsibilities."
                    th="ได้รับมอบหมายให้สนับสนุนงาน Assistant Trainer ทั้งการอบรมสินค้า Onboarding และการโค้ชหน้างาน ควบคู่กับหน้าที่ขาย"
                  />
                </p>
                <ul className="mt-4 flex flex-col gap-1 text-sm text-ink-soft" data-testid="assignment-focus-list">
                  <li><T en="Product Training" th="การอบรมสินค้า" /></li>
                  <li><T en="Onboarding" th="Onboarding" /></li>
                  <li><T en="Floor Coaching" th="การโค้ชหน้างาน" /></li>
                </ul>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section data-testid="about-journey-section" className="py-20 sm:py-28 lg:py-32">
        <CareerJourney steps={JOURNEY} />
      </section>

      <section data-testid="about-responsibilities-section" className="pb-20 sm:pb-28">
        <div className="mx-auto max-w-7xl px-6 sm:px-10 lg:px-16">
          <Reveal>
            <div>
              <div>
                <h2 className={SECTION_LABEL}>
                  <T en="Key Responsibilities" th={tx("about.resp.title")} />
                </h2>
                <ul className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-3" data-testid="metric-cards">
                  {METRICS.map((metric) => (
                    <li key={metric.label.en} data-testid="metric-card" className="border border-hairline bg-ivory-soft px-6 py-5">
                      <p className="font-serif text-4xl font-light text-teal">
                        {metric.approximate && (
                          <>
                            <span aria-hidden>~</span>
                            <span className="sr-only"><T en="approximately" th="ประมาณ" />{" "}</span>
                          </>
                        )}
                        {metric.value}
                      </p>
                      <p className="mt-2 text-sm leading-relaxed text-ink-soft"><T {...metric.label} /></p>
                    </li>
                  ))}
                </ul>
                <ul className="mt-8 flex flex-col gap-5 border-t border-hairline pt-8" data-testid="responsibilities-list">
                  {RESPONSIBILITIES.map((item) => (
                    <li key={item.en} className="flex items-start gap-3 text-sm leading-relaxed text-ink-soft">
                      <svg className="mt-1.5 h-2 w-2 shrink-0 text-teal" viewBox="0 0 8 8" aria-hidden>
                        <rect x="1.6" y="1.6" width="4.8" height="4.8" transform="rotate(45 4 4)" fill="currentColor" />
                      </svg>
                      <T en={item.en} th={item.th} />
                    </li>
                  ))}
                </ul>
              </div>
              <div data-testid="about-skills-section" className="mt-16 sm:mt-20">
                <h2 className={SECTION_LABEL}>
                  <T en="Skills & Competencies" th={tx("about.skills.title")} />
                </h2>
                <dl className="mt-8 grid grid-cols-1 gap-x-12 gap-y-8 border-t border-hairline pt-8 md:grid-cols-2" data-testid="skills-list">
                  {SKILLS.map((skill) => (
                    <div key={skill.name} data-testid="skill-item">
                      <dt lang="en" className="font-mono text-[10px] uppercase tracking-widest text-teal">{skill.name}</dt>
                      <dd className="mt-2 text-sm leading-relaxed text-ink-soft">
                        <T en={skill.en} th={skill.th} />
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section data-testid="about-education-section" className="pb-20 sm:pb-28">
        <div className="mx-auto max-w-7xl px-6 sm:px-10 lg:px-16">
          <Reveal>
            <h2 className={SECTION_LABEL}>
              <T en="Education & Professional Development" th={tx("about.edu.title")} />
            </h2>
            <div className="mt-8 grid grid-cols-1 gap-12 border-t border-hairline pt-8 md:grid-cols-2 md:gap-16" data-testid="education-list">
              <div data-testid="education-entry">
                <p className="font-mono text-[10px] uppercase tracking-widest text-stone">
                  <T en="Education" th="การศึกษา" />
                </p>
                <p className="mt-3 text-base leading-relaxed">
                  <T en="Faculty of Arts — English for Business Communication" th="คณะศิลปศาสตร์ สาขาภาษาอังกฤษเพื่อการสื่อสารธุรกิจ" />
                </p>
                <p className="mt-2 text-sm text-stone">
                  <T en="Krirk University · Graduated 2013" th="มหาวิทยาลัยเกริก · สำเร็จการศึกษา 2013" />
                </p>
                <p className="mt-8 font-mono text-[10px] uppercase tracking-widest text-stone">
                  <T en="Professional Development" th="การพัฒนาวิชาชีพ" />
                </p>
                <p className="mt-3 text-base leading-relaxed">
                  <T en="Modern Professional Supervisory Skills" th="หลักสูตร Modern Professional Supervisory Skills" />
                </p>
                <p lang="en" className="mt-6 text-base leading-relaxed">ITU Academy — How to Design and Develop an Online Course</p>
                <p lang="en" className="mt-2 text-sm text-stone">Course completed; course-completion badge issued 11 November 2026. This is a course-completion badge, not a professional certification. Exact final assessment score is not stated.</p>
                <p lang="en" className="mt-6 text-base leading-relaxed">The L&D Academy — L&D Foundations Learning Path</p>
                <p lang="en" className="mt-2 text-sm text-stone">Certificate of Completion awarded 11 November 2026.</p>
              </div>
              <div data-testid="independent-learning-entry">
                <p className="font-mono text-[10px] uppercase tracking-widest text-stone">
                  <T en="Independent Learning · frameworks studied, not certificates" th="กรอบแนวคิดที่ศึกษาด้วยตนเอง · ไม่ใช่ใบรับรอง" />
                </p>
                <p lang="en" className="mt-3 text-base leading-relaxed">ADDIE · SAM · GROW · Bloom’s Taxonomy · Kirkpatrick</p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section data-testid="about-cta-section" className="pb-24 sm:pb-32">
        <div className="mx-auto max-w-7xl px-6 sm:px-10 lg:px-16">
          <Reveal className="relative flex flex-col items-start justify-between gap-8 border border-gold/30 bg-ivory-soft p-8 md:p-12 lg:flex-row lg:items-center">
            {/* มุมการ์ดเชิญสีทอง */}
            <span aria-hidden className="absolute -left-px -top-px h-5 w-5 border-l border-t border-gold" />
            <span aria-hidden className="absolute -right-px -top-px h-5 w-5 border-r border-t border-gold" />
            <span aria-hidden className="absolute -bottom-px -left-px h-5 w-5 border-b border-l border-gold" />
            <span aria-hidden className="absolute -bottom-px -right-px h-5 w-5 border-b border-r border-gold" />
            <div>
              <p className="font-mono text-[10px] uppercase tracking-widest text-teal">
                <T en="Career direction" th={tx("about.direction.label")} />
              </p>
              <p lang={th ? langOf("careerDirection") : undefined} className="mt-4 max-w-xl font-serif text-xl leading-snug tracking-tight sm:text-2xl">
                {localized.careerDirection}
              </p>
            </div>
            <div className="flex w-full min-w-0 flex-col gap-3 sm:w-auto sm:flex-row md:shrink-0">
              <ArrowButton href="/contact" className="max-w-full whitespace-normal sm:whitespace-nowrap" testId="about-contact-button">
                <T en="Start a conversation" th={tx("about.cta.contact")} />
              </ArrowButton>
              <ArrowButton href="/resume.pdf" variant="secondary" external className="max-w-full whitespace-normal sm:whitespace-nowrap" testId="about-resume-button">
                <T en="Download resume (PDF)" th={tx("about.cta.resume")} />
              </ArrowButton>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
