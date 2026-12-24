"use client";

// เนื้อหาหน้า HR (client) เพื่อสลับภาษา
import { Reveal } from "@/components/layout/reveal";
import { ArrowButton } from "@/components/ui/arrow-button";
import { HrEvidenceTable, type HrEvidenceRow } from "@/components/sections/hr-evidence-table";
import { HR_ROLES } from "@/data/hr-evidence";
import { profile as baseProfile } from "@/data/profile";
import { T } from "@/lib/i18n/t";
import { useLang } from "@/lib/i18n/provider";
import { tx } from "@/i18n/th";
import { hrRoleLabel } from "@/i18n/labels-d8";
import { localProfile } from "@/i18n/localize-data";

// ข้อเท็จจริงทั้งหมดตรงกับหน้า Home / About ที่มีอยู่แล้ว ห้ามเพิ่มตัวเลขใหม่
const PROOF = [
  {
    id: "tenure",
    title: "15+ years in high-end retail, 10 with CHANEL",
    titleTh: tx("hr.proof.0.title"),
    note: "Beauty & skincare, Aug 2016 – Aug 2026 · Makeup Specialist to Senior Specialist",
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

export function HrContent({ rows: ROWS }: { rows: HrEvidenceRow[] }) {
  const { lang } = useLang();
  const th = lang === "th";
  const { value: profile, langOf } = localProfile(baseProfile, lang);
  return (
    <section data-testid="hr-page" className="pb-24 pt-28 sm:pb-32 sm:pt-36 lg:pt-44">
      <div className="mx-auto max-w-7xl px-6 sm:px-10 lg:px-16">
        <Reveal>
          <p className="font-mono text-[10px] uppercase tracking-widest text-teal"><T en="HR view · 30 seconds" th={tx("hr.eyebrow")} /></p>
          <h1 className="mt-6 max-w-3xl font-serif text-3xl font-light leading-[1.1] tracking-tight sm:text-4xl lg:text-5xl">
            <T en="The short version, for recruiters" th={tx("hr.title")} />
          </h1>
          <p lang={th ? langOf("careerDirection") : undefined} className="mt-6 max-w-2xl leading-relaxed text-stone">
            {profile.careerDirection}
          </p>
        </Reveal>

        <div className="mt-14 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          <Reveal className="lg:col-span-5">
            <div className="border border-hairline bg-ivory-soft p-6 sm:p-8" data-testid="hr-summary">
              <h2 className="font-serif text-2xl tracking-tight">
                <T en="Roles I am targeting" th={tx("hr.roles.title")} />
              </h2>
              <ul className="mt-4 divide-y divide-hairline border-y border-hairline">
                {HR_ROLES.map((r) => (
                  <li key={r.id} className="py-3 text-sm text-ink-soft">
                    <T en={r.label} th={hrRoleLabel[r.id]} />
                  </li>
                ))}
              </ul>

              <h2 className="mt-10 font-serif text-2xl tracking-tight">
                <T en="Three proof points" th={tx("hr.proof.title")} />
              </h2>
              <ol className="mt-4 space-y-5">
                {PROOF.map((p, i) => (
                  <li key={p.id} className="flex items-start gap-4">
                    <span className="mt-0.5 font-mono text-xs text-teal" aria-hidden>
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <div>
                      <p className="font-medium text-ink">
                        <T en={p.title} th={p.titleTh} />
                      </p>
                      <p className="mt-1 text-sm leading-relaxed text-stone">
                        <T en={p.note} th={p.noteTh} />
                      </p>
                    </div>
                  </li>
                ))}
              </ol>

              <div className="mt-10 flex flex-wrap gap-3">
                <ArrowButton href="/resume.pdf" variant="primary" external testId="hr-resume-button">
                  <T en="Download resume" th={tx("hr.cta.resume")} />
                </ArrowButton>
                <ArrowButton href="/contact" variant="secondary" testId="hr-contact-button">
                  <T en="Contact" th={tx("hr.cta.contact")} />
                </ArrowButton>
              </div>
              <p className="mt-4 text-sm text-stone"><T en={profile.email} th={profile.email} /></p>
            </div>
          </Reveal>

          <Reveal delay={0.06} className="lg:col-span-7">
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
      </div>
    </section>
  );
}
