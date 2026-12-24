"use client";

// เนื้อหาหน้า HR (client) เพื่อสลับภาษา
// ลำดับ (HR-UX-01): สรุป → ตำแหน่งที่มองหา → ตัวเลขสำคัญ → เรซูเม่และติดต่อ → ผลงานคัดสรร → ตารางทักษะ
import Link from "next/link";
import { Reveal } from "@/components/layout/reveal";
import { CardCta, ProjectCard } from "@/components/project-card/project-card";
import { ArrowButton } from "@/components/ui/arrow-button";
import { Metric } from "@/components/ui/metric";
import { TypeBadge } from "@/components/ui/tag";
import { HrEvidenceTable, type HrEvidenceRow } from "@/components/sections/hr-evidence-table";
import { HR_ROLES } from "@/data/hr-evidence";
import { KEY_METRICS } from "@/data/key-metrics";
import { profile as baseProfile } from "@/data/profile";
import { projectSummaries } from "@/data/project-summaries";
import type { Project } from "@/types/project";
import { T, useT } from "@/lib/i18n/t";
import { useLang } from "@/lib/i18n/provider";
import { tx } from "@/i18n/th";
import { hrRoleLabel } from "@/i18n/labels-d8";
import { localProfile } from "@/i18n/localize-data";

// ข้อเท็จจริงทั้งหมดตรงกับหน้า Home / About ที่มีอยู่แล้ว ห้ามเพิ่มตัวเลขใหม่
const PROOF = [
  {
    id: "tenure",
    title: "Makeup Specialist to Senior Specialist",
    titleTh: tx("hr.proof.0.title"),
    note: "Beauty & skincare at CHANEL, Aug 2016 – Aug 2026",
    noteTh: tx("hr.proof.0.note"),
  },
  {
    id: "coaching",
    title: "Coaching and onboarding on the floor",
    titleTh: tx("hr.proof.1.title"),
    // CI-5 (Tong 2026-12-11): คงรายละเอียดการโค้ชเดิม ตัดจำนวนเคาน์เตอร์ + ประโยค canonical
    note: "OJT, shadowing, guided practice and daily debriefs. Supported coaching and skill development for approximately 30 colleagues.",
    noteTh: tx("hr.proof.1.note"),
  },
  {
    id: "tools",
    title: "Learning tools you can try, not just read about",
    titleTh: tx("hr.proof.2.title"),
    note: "Practice scenarios, a skill-gap planner and four assessment forms",
    noteTh: tx("hr.proof.2.note"),
  },
];

const SAMPLES_HREF = "/projects/skincare-sales-development-initiative#training-work-samples-title";

export function HrContent({ rows: ROWS, selected }: { rows: HrEvidenceRow[]; selected: Project[] }) {
  const { lang } = useLang();
  const t = useT();
  const th = lang === "th";
  const { value: profile, langOf } = localProfile(baseProfile, lang);
  return (
    <section data-testid="hr-page" className="pb-24 pt-24 sm:pb-32 sm:pt-32">
      <div className="mx-auto max-w-7xl px-6 sm:px-10 lg:px-16">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:gap-x-12 lg:gap-y-8">
          <div className="lg:col-span-7">
            <p className="font-mono text-xs uppercase tracking-widest text-teal"><T en="HR view · 30 seconds" th={tx("hr.eyebrow")} /></p>
            <h1 className="mt-4 max-w-3xl font-serif text-3xl font-light leading-[1.1] tracking-tight sm:text-4xl lg:text-5xl">
              <T en="The short version, for recruiters" th={tx("hr.title")} />
            </h1>
            <p data-testid="hr-professional-summary" className="mt-4 max-w-2xl leading-relaxed text-ink-soft">
              <T
                en="15+ years in luxury retail, including 10 years with CHANEL and hands-on experience in product training, onboarding and floor coaching."
                th={tx("home.hero.lead")}
              />
            </p>
          </div>

          <div data-testid="hr-summary" className="border border-hairline bg-ivory-soft p-5 sm:p-6 lg:col-span-5 lg:row-span-2 lg:self-start">
            <h2 className="font-serif text-xl tracking-tight sm:text-2xl">
              <T en="Roles I am targeting" th={tx("hr.roles.title")} />
            </h2>
            <ul className="mt-3 divide-y divide-hairline border-y border-hairline">
              {HR_ROLES.map((r) => (
                <li key={r.id} className="py-2 text-sm font-medium text-ink-soft">
                  <T en={r.label} th={hrRoleLabel[r.id]} />
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-7">
            <dl
              data-testid="hr-metrics"
              aria-label={t({ en: "Key experience metrics", th: tx("hr.metrics.aria") })}
              className="grid grid-cols-2 gap-x-6 gap-y-4 border-t border-hairline pt-5 sm:grid-cols-4"
            >
              {KEY_METRICS.map((m) => (
                <Metric
                  key={m.id}
                  value={m.value}
                  approximate={m.approximate}
                  label={<T {...m.label} />}
                />
              ))}
            </dl>
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <ArrowButton href="/resume.pdf" external testId="hr-resume-button">
                <T en="Download resume" th={tx("hr.cta.resume")} />
              </ArrowButton>
              <ArrowButton href="/contact" variant="secondary" testId="hr-contact-button">
                <T en="Contact" th={tx("hr.cta.contact")} />
              </ArrowButton>
            </div>
            <p className="mt-3 text-sm text-stone"><T en={profile.email} th={profile.email} /></p>
            <p lang={th ? langOf("careerDirection") : undefined} className="mt-4 max-w-2xl text-sm leading-relaxed text-stone">
              {profile.careerDirection}
            </p>
          </div>
        </div>

        <section data-testid="hr-selected-work" aria-labelledby="hr-selected-title" className="mt-14 border-t border-hairline pt-10">
          <h2 id="hr-selected-title" className="font-serif text-2xl tracking-tight sm:text-3xl">
            <T en="Selected work" th={tx("hr.selected.title")} />
          </h2>
          <div className="mt-6 grid gap-10 md:grid-cols-3">
            {selected.map((p) => (
              <ProjectCard key={p.id} project={p} variant="compact" summary={projectSummaries[p.id]} />
            ))}
            {/* เอกสารตัวอย่างไม่ใช่ project record จึงลิงก์ไปยังส่วนที่มีอยู่แล้วใน case study */}
            <article data-testid="hr-work-samples-card" className="group flex h-full flex-col">
              <Link href={SAMPLES_HREF} className="flex h-full flex-col">
                <div className="flex flex-col items-start gap-y-2">
                  <span className="text-sm font-medium text-teal">
                    <T en="Lesson plan & coaching guide" th={tx("hr.selected.samples.kind")} />
                  </span>
                  <TypeBadge type="Portfolio Demonstration" />
                </div>
                <h3 className="mt-3 font-serif text-xl leading-snug tracking-tight sm:text-2xl">
                  <T en="Skincare Training Work Samples" th={tx("hr.selected.samples.title")} />
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-stone">
                  <T
                    en="A 30-minute lesson plan and a floor coaching guide, to view or download as PDFs."
                    th={tx("hr.selected.samples.body")}
                  />
                </p>
                <CardCta>
                  <T en="View work samples" th={tx("hr.selected.samples.cta")} />
                </CardCta>
              </Link>
            </article>
          </div>
          <ul data-testid="hr-proof" className="mt-10 grid gap-6 border-t border-hairline pt-8 md:grid-cols-3 md:gap-10">
            {PROOF.map((p) => (
              <li key={p.id}>
                <p className="font-medium text-ink">
                  <T en={p.title} th={p.titleTh} />
                </p>
                <p className="mt-1 text-sm leading-relaxed text-stone">
                  <T en={p.note} th={p.noteTh} />
                </p>
              </li>
            ))}
          </ul>
        </section>

        <Reveal className="mt-14 border-t border-hairline pt-10">
          <h2 className="font-serif text-2xl tracking-tight sm:text-3xl">
            <T en="Skills and where to see them" th={tx("hr.table.title")} />
          </h2>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-stone">
            <T
              en="Pick the role you are hiring for. Each link opens existing work on this site."
              th={tx("hr.table.lead")}
            />
          </p>
          <dl className="mt-4 grid max-w-2xl grid-cols-1 gap-2 text-sm leading-relaxed sm:grid-cols-[9rem_1fr]" data-testid="hr-evidence-legend">
            <dt className="font-medium text-ink">
              <T en="Experience type" th={tx("hr.legend.typeTerm")} />
            </dt>
            <dd className="text-stone">
              <T
                en="Where the work comes from: a real work setting, a self-initiated demonstration or a framework for future use."
                th={tx("hr.legend.typeDef")}
              />
            </dd>
            <dt className="font-medium text-ink">
              <T en="Validation" th={tx("hr.legend.valTerm")} />
            </dt>
            <dd className="text-stone">
              <T
                en="How far the work has been tested or reviewed. Shown only where there is a record of it."
                th={tx("hr.legend.valDef")}
              />
            </dd>
          </dl>
          <div className="mt-6">
            <HrEvidenceTable rows={ROWS} />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
