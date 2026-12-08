import type { Metadata } from "next";
import { Reveal } from "@/components/layout/reveal";
import { ArrowButton } from "@/components/ui/arrow-button";
import { HrEvidenceTable, type HrEvidenceRow } from "@/components/sections/hr-evidence-table";
import { HR_EVIDENCE, HR_ROLES } from "@/data/hr-evidence";
import { getProjectBySlug } from "@/lib/projects";
import { profile } from "@/data/profile";

export const metadata: Metadata = {
  title: "HR view",
  description:
    "A one-page summary for recruiters: target roles, three proof points, and a map from common Retail Training and L&D job requirements to the work on this site.",
};

// ข้อเท็จจริงทั้งหมดตรงกับหน้า Home / About ที่มีอยู่แล้ว ห้ามเพิ่มตัวเลขใหม่
const PROOF = [
  {
    title: "15+ years in high-end retail, 10 with CHANEL",
    note: "Beauty & skincare, Aug 2016 – Aug 2026 · Makeup Specialist to Senior Specialist",
  },
  {
    title: "Coaching and onboarding on the floor",
    note: "OJT, shadowing, guided practice and daily debriefs for a team of 30+ across 4 main counters",
  },
  {
    title: "Learning tools you can try, not just read about",
    note: "Practice scenarios, a skill-gap planner and four assessment forms",
  },
];

// แปลง target เป็นลิงก์จริง และตัดรายการที่ project ไม่ได้ Published ออก
// Experience Type ของ project มาจาก projectType ใน projects.ts (แหล่งเดียว ไม่กำหนดซ้ำ)
const ROWS: HrEvidenceRow[] = HR_EVIDENCE.flatMap((e) => {
  const base = { skill: e.skill, format: e.format, validation: e.validation, roles: e.roles };
  if (e.target.startsWith("/")) {
    return [{ ...base, href: e.target, label: e.label ?? e.target, experienceType: e.experienceType }];
  }
  const p = getProjectBySlug(e.target);
  return p
    ? [{ ...base, href: `/projects/${p.slug}`, label: e.label ?? p.title, experienceType: p.projectType }]
    : [];
});

export default function HrPage() {
  return (
    <section data-testid="hr-page" className="pb-24 pt-28 sm:pb-32 sm:pt-36 lg:pt-44">
      <div className="mx-auto max-w-7xl px-6 sm:px-10 lg:px-16">
        <Reveal>
          <p className="font-mono text-[10px] uppercase tracking-widest text-teal">HR view · 30 seconds</p>
          <h1 className="mt-6 max-w-3xl font-serif text-3xl font-light leading-[1.1] tracking-tight sm:text-4xl lg:text-5xl">
            The short version, for recruiters
          </h1>
          <p className="mt-6 max-w-2xl leading-relaxed text-stone">{profile.careerDirection}</p>
        </Reveal>

        <div className="mt-14 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          <Reveal className="lg:col-span-5">
            <div className="border border-hairline bg-ivory-soft p-6 sm:p-8" data-testid="hr-summary">
              <h2 className="font-serif text-2xl tracking-tight">Roles I am targeting</h2>
              <ul className="mt-4 divide-y divide-hairline border-y border-hairline">
                {HR_ROLES.map((r) => (
                  <li key={r.id} className="py-3 text-sm text-ink-soft">
                    {r.label}
                  </li>
                ))}
              </ul>

              <h2 className="mt-10 font-serif text-2xl tracking-tight">Three proof points</h2>
              <ol className="mt-4 space-y-5">
                {PROOF.map((p, i) => (
                  <li key={p.title} className="flex items-start gap-4">
                    <span className="mt-0.5 font-mono text-xs text-teal" aria-hidden>
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <div>
                      <p className="font-medium text-ink">{p.title}</p>
                      <p className="mt-1 text-sm leading-relaxed text-stone">{p.note}</p>
                    </div>
                  </li>
                ))}
              </ol>

              <div className="mt-10 flex flex-wrap gap-3">
                <ArrowButton href="/resume.pdf" variant="teal" external testId="hr-resume-button">
                  Download resume
                </ArrowButton>
                <ArrowButton href="/contact" variant="outline" testId="hr-contact-button">
                  Contact
                </ArrowButton>
              </div>
              <p className="mt-4 text-sm text-stone">{profile.email}</p>
            </div>
          </Reveal>

          <Reveal delay={0.06} className="lg:col-span-7">
            <h2 className="font-serif text-2xl tracking-tight sm:text-3xl">Skills and where to see them</h2>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-stone">
              Pick the role you are hiring for. Each link opens existing work on this site.
            </p>
            <dl className="mt-4 grid max-w-2xl grid-cols-1 gap-2 text-sm leading-relaxed sm:grid-cols-[9rem_1fr]" data-testid="hr-evidence-legend">
              <dt className="font-medium text-ink">Experience type</dt>
              <dd className="text-stone">Where the work comes from: a real work setting, a self-initiated demonstration or a framework for future use.</dd>
              <dt className="font-medium text-ink">Validation</dt>
              <dd className="text-stone">How far the work has been tested or reviewed. Shown only where there is a record of it.</dd>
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
