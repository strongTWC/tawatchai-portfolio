import type { Metadata } from "next";
import { Reveal } from "@/components/layout/reveal";
import { ArrowButton } from "@/components/ui/arrow-button";
import { CaseStepper } from "@/components/sections/case-stepper";
import { ModulePreview } from "@/components/sections/module-preview";
import { ToolkitThumb } from "@/components/sections/toolkit-thumb";
import { AssessmentFormsShowcase } from "@/components/sections/assessment-forms-showcase";
import { EnOnly, Label, T } from "@/lib/i18n/t";
import { contentLabel } from "@/i18n/labels";
import { withEm } from "@/lib/i18n/format";
import { tx } from "@/i18n/th";

// คำไทยที่เป็นคำอังกฤษอยู่แล้ว (เช่น "Coaching") ต้องระบุ lang="en" (AC-6)
const thText = (en: string, th: string) => (th === en ? <span lang="en">{th}</span> : th);

export const metadata: Metadata = {
  title: "Toolkit",
  description:
    "Retail training assessment and development toolkit: six connected tools from skill-gap analysis to coaching follow-up. Bilingual, Thai and English.",
};

const FLOW = [
  { id: "gap", en: "Skill gap", th: "ช่องว่างทักษะ", descEn: "Find what the employee needs to learn.", descTh: "หาว่าพนักงานต้องเรียนรู้อะไร" },
  { id: "training", en: "Training", th: "การอบรม", descEn: "Teach the skill with job aids and practice.", descTh: "สอนทักษะด้วยสื่อและการฝึกปฏิบัติ" },
  { id: "assessment", en: "Assessment", th: "การประเมิน", descEn: "Score what is observed on the job.", descTh: "ให้คะแนนตามสิ่งที่สังเกตได้จริง" },
  { id: "coaching", en: "Coaching", th: "Coaching", descEn: "Observe on the floor and give feedback.", descTh: "สังเกตหน้างานและให้ feedback" },
];

const MODULES = [
  {
    index: "01",
    en: "Training Needs Assessment (TNA)",
    th: "การวิเคราะห์ความต้องการพัฒนา",
    purposeEn: "Identify which skills an employee needs to develop, and why.",
    purposeTh: "วิเคราะห์ว่าพนักงานต้องพัฒนาทักษะด้านใดและเพราะอะไร",
    output: "Individual Skill Gap Report",
    exampleTh: tx("toolkit.module.01.example"),
    example:
      "A staff member knows the product well but cannot link its benefits to a customer's need. The gap is recommendation and storytelling, not product knowledge.",
  },
  {
    index: "02",
    en: "Training Presentation & Job Aid",
    th: "สื่อการสอนและเครื่องมือช่วยทำงาน",
    purposeEn: "Learning material people use on the floor, such as training decks and job aids.",
    purposeTh: "สื่อที่พนักงานนำไปใช้หน้างานได้ เช่น สไลด์อบรมและใบช่วยงาน",
    output: "Learning Materials Library",
    usedInPractice: true,
    exampleTh: tx("toolkit.module.02.example"),
    example:
      "Product training decks for beauty advisors, made in Thai and English with real product photos and icons. Each deck follows four parts: product knowledge, key selling points, customer benefits, and selling application.",
  },
  {
    index: "03",
    exampleTh: tx("toolkit.module.03.example"),
    exampleLabel: "How it works",
    en: "Trainer Guide",
    th: "คู่มือผู้สอน",
    purposeEn: "Tells a trainer how to run the session, not only what slides to show.",
    purposeTh: "กำหนดวิธีสอนให้เป็นระบบ ไม่ใช่แค่มีสไลด์",
    output: "Trainer Guide & Session Plan",
    example: "Example 60-minute flow: introduction 5, product knowledge 15, demonstration 10, guided practice 15, role-play 10, knowledge check 5.",
  },
  {
    index: "04",
    exampleTh: tx("toolkit.module.04.example"),
    exampleLabel: "How it works",
    en: "Practical Skills Assessment",
    th: "การประเมินทักษะการปฏิบัติจริง",
    purposeEn: "Checks whether knowledge turns into observable behaviour, scored on a five-level scale.",
    purposeTh: "ตรวจว่าความรู้ถูกนำไปใช้จริงหรือไม่ ให้คะแนนตามพฤติกรรมที่สังเกตได้",
    output: "Individual Competency Assessment",
    example:
      "Scored on a 1 to 5 scale: Not yet demonstrated, Developing, Competent, Advanced, Role model. Not observed (N/O) is excluded, not scored as zero.",
  },
  {
    index: "05",
    exampleTh: tx("toolkit.module.05.example"),
    exampleLabel: "How it works",
    en: "Training Evaluation Sheet",
    th: "แบบประเมินผลการอบรม",
    purposeEn: "Measures three levels: learning, practical application, and business impact.",
    purposeTh: "วัดผลสามระดับ: การเรียนรู้ การนำไปใช้ และผลต่อธุรกิจ",
    output: "Training Evaluation Report",
    example:
      "A real report states the period, the group, and the comparison conditions before and after coaching. No figures are shown here.",
  },
  {
    index: "06",
    exampleTh: tx("toolkit.module.06.example"),
    exampleLabel: "How it works",
    en: "Coaching & Follow-up Form",
    th: "แบบติดตามและ Coaching",
    purposeEn: "Tracks whether the employee applies what was learned, over time.",
    purposeTh: "ติดตามว่าพนักงานนำสิ่งที่เรียนไปใช้จริงหรือไม่",
    output: "Individual Development Record",
    example: "Cycle: Observe, Feedback, Practice, Follow-up, Re-assess.",
  },
];

// ประเภทภาพร่างของแต่ละการ์ด (ภาพสมมติ ไม่ใช่เอกสารจริง)
const THUMB_KIND = { "01": "table", "02": "cards", "03": "list", "04": "rubric", "05": "levels", "06": "form" } as const;

const LABEL = "font-mono text-xs uppercase tracking-widest2 text-teal";

export default function ToolkitPage() {
  return (
    <>
      <section data-testid="toolkit-hero" className="pt-28 sm:pt-36 lg:pt-44">
        <div className="mx-auto max-w-7xl px-6 sm:px-10 lg:px-16">
          <Reveal>
            <p className={LABEL}>
              <T en="Toolkit" th={tx("toolkit.eyebrow")} />
            </p>
            <h1 className="mt-6 max-w-4xl font-serif text-4xl font-light leading-[1.08] tracking-tight sm:text-5xl lg:text-6xl">
              <T
                en={
                  <>
                    Retail Training Assessment & <em className="italic text-teal">Development Toolkit</em>
                  </>
                }
                th={withEm(tx("toolkit.title"), "italic text-teal")}
              />
            </h1>
            <p lang="th" className="mt-6 max-w-2xl font-thai text-lg leading-relaxed text-stone">
              ระบบเครื่องมือตั้งแต่การค้นหาช่องว่างทักษะ จนถึงการติดตามผลหลังอบรม
            </p>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-stone">
              <T
                en="Six connected tools that follow one path: find the skill gap, teach it, assess it, coach it, and check whether it stuck."
                th={tx("toolkit.hero.lead")}
              />
            </p>
          </Reveal>
        </div>
      </section>

      <section data-testid="toolkit-flow" className="py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-6 sm:px-10 lg:px-16">
          <Reveal>
            <p className={LABEL}>
              <T en="How the tools connect" th={tx("toolkit.flow.label")} />
            </p>
            <p className="mt-3 text-sm text-stone"><T en="Cards 01–06 below follow these steps." th="การ์ด 01–06 ด้านล่างสอดคล้องกับขั้นตอนเหล่านี้" /></p>
            <ol className="mt-8 grid grid-cols-1 gap-px border border-hairline bg-hairline sm:grid-cols-2 lg:grid-cols-5">
              {FLOW.map((step, i) => (
                <li key={step.id} className="bg-ivory p-6">
                  <span className="font-mono text-xs text-teal">{String(i + 1).padStart(2, "0")}</span>
                  {/* D4: โหมด TH แสดงไทยเป็นหลัก ซ่อนบรรทัดไทยรองที่ซ้ำ; D3: โหมด EN เหมือนเดิม */}
                  <p className="mt-3 font-serif text-xl"><T en={step.en} th={thText(step.en, step.th)} /></p>
                  <EnOnly><p lang="th" className="mt-1 font-thai text-sm text-stone">{step.th}</p></EnOnly>
                  <p className="mt-3 text-sm leading-relaxed text-stone"><T en={step.descEn} th={step.descTh} /></p>
                </li>
              ))}
              <li className="bg-ivory-soft p-6 sm:col-span-2 lg:col-span-1">
                <span className="font-mono text-xs text-teal">?</span>
                <p className="mt-3 font-serif text-xl">
                  <T en="Gap closed?" th={tx("toolkit.flow.gapTitle")} />
                </p>
                <p className="mt-2 text-sm leading-relaxed text-stone">
                  <T
                    en="Yes: record the competency as achieved. No: add coaching or re-training, then re-assess."
                    th={tx("toolkit.flow.gapBody")}
                  />
                </p>
                <p className="mt-3 font-mono text-[11px] uppercase tracking-widest text-teal">
                  <T en="↺ No: loop back to Coaching or Training" th="↺ ไม่ปิด: วนกลับไป Coaching หรือ Training" />
                </p>
                {/* D4: บรรทัดไทยเดิมซ้ำกับสองบรรทัดบนในโหมด TH จึงแสดงเฉพาะโหมด EN */}
                <EnOnly>
                  <p lang="th" className="mt-2 font-thai text-sm leading-relaxed text-stone">
                    ปิดช่องว่างได้แล้วหรือยัง ถ้ายัง ให้ Coaching หรือฝึกซ้ำ แล้วประเมินใหม่
                  </p>
                </EnOnly>
              </li>
            </ol>
          </Reveal>
        </div>
      </section>

      <section data-testid="toolkit-legend" className="pb-12">
        <div className="mx-auto max-w-7xl px-6 sm:px-10 lg:px-16">
          <div className="flex flex-col gap-4 border border-hairline bg-ivory-soft p-6 text-sm text-ink-soft sm:flex-row sm:gap-10">
            <p>
              <span className="font-mono text-[10px] uppercase tracking-widest text-teal"><Label entry={contentLabel.usedInPractice} /></span>
              {/* RI-03: โหมด TH ซ่อนบรรทัดที่ซ้ำกับป้าย (D4) */}
              <EnOnly>
                <span lang="th" className="ml-3 font-thai text-stone">ใช้จริงในงาน</span>
              </EnOnly>
            </p>
            <p>
              <span className="font-mono text-[10px] uppercase tracking-widest text-stone"><Label entry={contentLabel.illustrativeExample} /></span>
              {/* RI-03: โหมด TH แสดงเฉพาะส่วนที่เพิ่มความหมาย (คำจากบรรทัดเดิม) */}
              <span lang="th" className="ml-3 font-thai text-stone">
                <T en="ตัวอย่างสมมติ ไม่ใช่ผลที่รายงาน" th="ไม่ใช่ผลที่รายงาน" />
              </span>
            </p>
          </div>
        </div>
      </section>

      <section data-testid="toolkit-modules" className="pb-20 sm:pb-28">
        <div className="mx-auto max-w-7xl px-6 sm:px-10 lg:px-16">
          <div className="grid grid-cols-1 gap-px border border-hairline bg-hairline md:grid-cols-2 lg:grid-cols-3">
            {MODULES.map((m, i) => {
              const exampleLabel =
                m.exampleLabel === "How it works"
                  ? contentLabel.howItWorks
                  : m.usedInPractice
                    ? contentLabel.fromPractice
                    : contentLabel.illustrativeExample;
              return (
                <Reveal key={m.index} delay={(i % 3) * 0.05} className="flex flex-col bg-ivory">
                  <article data-testid="toolkit-module" className="flex h-full flex-col p-8">
                    {/* Header: เลขและป้ายสถานะ อยู่ตำแหน่งเดียวกันทุกการ์ด */}
                    <div className="flex min-h-[2rem] items-center justify-between gap-4">
                      <span className="font-mono text-sm text-teal">{m.index}</span>
                      <span
                        data-testid="toolkit-status"
                        className={`inline-flex items-center border px-2.5 py-1 font-mono text-[10px] uppercase tracking-widest ${
                          m.usedInPractice ? "border-teal bg-teal/10 text-teal" : "border-hairline bg-ivory-soft text-stone"
                        }`}
                      >
                        <Label entry={m.usedInPractice ? contentLabel.usedInPractice : contentLabel.illustrativeExample} />
                      </span>
                    </div>
                    <h2 className="mt-5 font-serif text-2xl tracking-tight"><T en={m.en} th={m.th} /></h2>
                    <EnOnly><p lang="th" className="mt-1 font-thai text-sm text-stone">{m.th}</p></EnOnly>
                    {/* Body: สั้นให้สแกนเร็ว รายละเอียดและตัวอย่างเต็มอยู่ใน Preview */}
                    <div className="flex flex-1 flex-col pb-6">
                      <div className="mt-5">
                        <ToolkitThumb kind={THUMB_KIND[m.index as keyof typeof THUMB_KIND]} />
                      </div>
                      <p className="mt-5 text-sm leading-relaxed text-ink-soft"><T en={m.purposeEn} th={m.purposeTh} /></p>
                      <EnOnly><p lang="th" className="mt-2 font-thai text-sm leading-relaxed text-stone">{m.purposeTh}</p></EnOnly>
                      <p className="mt-5 border-t border-hairline pt-4 font-mono text-[10px] uppercase tracking-widest text-stone">
                        <T
                          en={<>Output: {m.output}</>}
                          th={
                            <>
                              {tx("toolkit.module.outputLabel").replace("{output}", "")}
                              <span lang="en">{m.output}</span>
                            </>
                          }
                        />
                      </p>
                    </div>
                    {/* Footer: ปุ่มอยู่ระดับเดียวกันทุกการ์ด */}
                    <div className="mt-auto border-t border-hairline pt-5">
                      <ModulePreview
                        index={m.index}
                        summary={
                          <>
                            <span className="font-mono text-[10px] uppercase tracking-widest text-stone">
                              <Label entry={exampleLabel} /> ·{" "}
                            </span>
                            {/* RI-02: แปลตัวอย่างทั้งย่อหน้า (ไม่มีป้ายไทยปนในย่อหน้าอังกฤษอีก) */}
                            <T en={m.example} th={m.exampleTh} />
                          </>
                        }
                      />
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <section data-testid="toolkit-form-gallery" className="pb-20 sm:pb-28">
        <div className="mx-auto max-w-7xl px-6 sm:px-10 lg:px-16">
          <Reveal>
            <p className={LABEL}>
              <T en="Form layouts" th={tx("toolkit.gallery.label")} />
            </p>
            <h2 className="mt-5 max-w-3xl font-serif text-3xl tracking-tight">
              <T en="Four assessment forms, at a glance" th={tx("toolkit.gallery.title")} />
            </h2>
            <p lang="th" className="mt-2 font-thai text-base text-stone">
              ตัวอย่างหน้าตาแบบฟอร์มประเมิน 4 ใบ (แสดงหน้าแรก) แตะเพื่อเปิดอ่านครบทั้ง 2 หน้า
            </p>
            <AssessmentFormsShowcase />
            <p className="mt-6 font-mono text-[10px] uppercase tracking-widest text-stone">
              <T
                en="Sample layouts from the Retail Assessment Toolkit · blank forms, no real data"
                th={tx("toolkit.gallery.footnote")}
              />
            </p>
          </Reveal>
        </div>
      </section>

      <section data-testid="toolkit-case-study" className="pb-20 sm:pb-28">
        <div className="mx-auto max-w-7xl px-6 sm:px-10 lg:px-16">
          <Reveal className="border border-hairline bg-ivory-soft p-8 md:p-12">
            <p className={LABEL}>
              <T en="Case study" th={tx("toolkit.case.label")} />
            </p>
            <h2 className="mt-5 max-w-3xl font-serif text-3xl tracking-tight">
              <T en="Improving product knowledge and selling confidence" th={tx("toolkit.case.title")} />
            </h2>
            <p lang="th" className="mt-2 font-thai text-base text-stone">
              จากการรู้ข้อมูลสินค้าแต่ยังแนะนำสินค้าได้ไม่มั่นใจ ไปสู่การพัฒนาที่ครบวงจร
            </p>
            <p className="mt-6 max-w-2xl text-base leading-relaxed text-ink-soft">
              <T
                en="This illustrative example follows a six-step cycle. A staff member knew the product but hesitated when recommending it. Each step matches the card with the same number, from gap analysis to follow-up."
                th={tx("toolkit.case.lead")}
              />
            </p>
            <CaseStepper />
            <p className="mt-6 font-mono text-[10px] uppercase tracking-widest text-stone">
              <T en="Illustrative example · Names anonymised · No results claimed here" th={tx("toolkit.case.footnote")} />
            </p>
          </Reveal>
        </div>
      </section>

      <section data-testid="toolkit-practice" className="pb-12">
        <div className="mx-auto max-w-7xl px-6 sm:px-10 lg:px-16">
          <Reveal className="flex flex-col items-start justify-between gap-8 border border-hairline bg-ivory-soft p-8 md:flex-row md:items-center md:p-12">
            <div>
              <p className={LABEL}><Label entry={contentLabel.illustrativePractice} /></p>
              <p className="mt-4 max-w-xl font-serif text-xl leading-snug tracking-tight sm:text-2xl">
                <T en="Try a retail and clinic practice scenario." th={tx("toolkit.practice.text")} />
                <EnOnly>
                  {" "}
                  <span lang="th" className="font-thai text-stone">ลองฝึกสถานการณ์หน้างานแบบเลือกคำตอบ</span>
                </EnOnly>
              </p>
            </div>
            <div className="flex w-full flex-col gap-3 sm:flex-row sm:flex-wrap md:w-auto">
              <ArrowButton href="/practice" testId="toolkit-practice-button">
                <T en="Open practice tool" th={tx("toolkit.practice.btn1")} />
              </ArrowButton>
              <ArrowButton href="/planner" variant="secondary" testId="toolkit-planner-button">
                <T en="Skill gap planner" th={tx("toolkit.practice.btn2")} />
              </ArrowButton>
              <ArrowButton href="/projects" variant="secondary" testId="toolkit-projects-button">
                <T en="Projects" th={tx("toolkit.practice.btn3")} />
              </ArrowButton>
            </div>
          </Reveal>
        </div>
      </section>

      <section data-testid="toolkit-article" className="pb-12">
        <div className="mx-auto max-w-7xl px-6 sm:px-10 lg:px-16">
          <Reveal className="flex flex-col items-start justify-between gap-8 border border-hairline bg-ivory-soft p-8 md:flex-row md:items-center md:p-12">
            <div>
              <p className={LABEL}>
                <T en="Related article" th={tx("toolkit.article.label")} />
              </p>
              <p className="mt-4 max-w-xl font-serif text-xl leading-snug tracking-tight sm:text-2xl">
                <T en="Where do these tools sit in an L&D career?" th={tx("toolkit.article.text")} /> <span lang="th" className="font-thai text-stone">แผนที่เส้นทางอาชีพ L&amp;D ในไทย</span>
              </p>
            </div>
            <ArrowButton href="/insights/ld-career-roadmap" variant="secondary" testId="toolkit-article-button">
              <T en="Read the interactive guide" th={tx("toolkit.article.btn")} />
            </ArrowButton>
          </Reveal>
        </div>
      </section>

      <section data-testid="toolkit-cta" className="pb-24 sm:pb-32">
        <div className="mx-auto max-w-7xl px-6 sm:px-10 lg:px-16">
          <Reveal className="flex flex-col items-start justify-between gap-8 border border-hairline bg-ivory-soft p-8 md:flex-row md:items-center md:p-12">
            <div>
              <p className={LABEL}>
                <T en="Next step" th={tx("toolkit.cta.label")} />
              </p>
              <p className="mt-4 max-w-xl font-serif text-xl leading-snug tracking-tight sm:text-2xl">
                <T en="Want to see how these tools fit your team?" th={tx("toolkit.cta.text")} />
                <EnOnly>
                  {" "}
                  <span lang="th" className="font-thai text-stone">อยากเห็นว่าเครื่องมือเหล่านี้เข้ากับทีมของคุณอย่างไร</span>
                </EnOnly>
              </p>
            </div>
            <ArrowButton href="/contact" testId="toolkit-contact-button">
              <T en="Start a conversation" th={tx("toolkit.cta.btn")} />
            </ArrowButton>
          </Reveal>
        </div>
      </section>
    </>
  );
}
