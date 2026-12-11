"use client";

// เนื้อหาหน้า About (client) เพื่อสลับภาษา: ข้อมูล profile ผ่าน overlay ไทย
import { Reveal } from "@/components/layout/reveal";
import { ArrowButton } from "@/components/ui/arrow-button";
import { profile as baseProfile } from "@/data/profile";
import { CareerJourney } from "@/components/sections/career-journey";
import { SkillProof } from "@/components/sections/skill-proof";
import { T } from "@/lib/i18n/t";
import { withEm } from "@/lib/i18n/format";
import { useLang } from "@/lib/i18n/provider";
import type { PROFILE_TRANSLATABLE } from "@/lib/i18n/overlay";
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

const RESPONSIBILITIES = [
  { en: "Delivering luxury sales and clienteling to brand standard", th: tx("about.resp.0") },
  { en: "Developing product knowledge for beauty advisors", th: tx("about.resp.1") },
  { en: "Supporting OJT, shadowing and onboarding", th: tx("about.resp.2") },
  { en: "Coaching confidence in client conversations", th: tx("about.resp.3") },
  { en: "Translating brand guidelines into daily floor practice", th: tx("about.resp.4") },
  { en: "Collaborating with managers on team engagement", th: tx("about.resp.5") },
];

export function AboutContent() {
  const { lang } = useLang();
  const th = lang === "th";
  const { value: profile, langOf } = localProfile(baseProfile, lang);
  const L = (f: (typeof PROFILE_TRANSLATABLE)[number]) => (th ? langOf(f) : undefined);
  return (
    <>
      <section data-testid="about-hero" className="pt-28 sm:pt-36 lg:pt-44">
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
            <p lang={L("professionalSummary")} className="mt-8 max-w-2xl text-lg leading-relaxed text-stone">
              {profile.professionalSummary}
            </p>
          </Reveal>
        </div>
      </section>

      <section data-testid="about-journey-section" className="py-20 sm:py-28 lg:py-32">
        <CareerJourney steps={JOURNEY} />
      </section>

      <section data-testid="about-history-section" className="pb-20 sm:pb-28">
        <div className="mx-auto max-w-7xl px-6 sm:px-10 lg:px-16">
          <Reveal>
            <h2 className="font-mono text-xs uppercase tracking-widest2 text-teal">
              <T en="Employment History" th={tx("about.history.title")} />
            </h2>
            <div className="mt-8 border-t border-hairline" data-testid="employment-history-list">
              {profile.employmentHistory.map((entry) => (
                <div
                  key={entry.company}
                  data-testid="employment-entry"
                  className="flex flex-col gap-3 border-b border-hairline py-8 md:flex-row md:items-baseline md:justify-between"
                >
                  <div>
                    <p className="flex flex-wrap items-center gap-3 font-serif text-xl tracking-tight sm:text-2xl">
                      <T en={entry.company} th={entry.company} />
                    </p>
                    <p lang={th ? "en" : undefined} className="mt-2 text-sm text-stone">
                      {entry.role}
                    </p>
                    {entry.note && (
                      <p lang={L("employmentHistory[].note")} className="mt-3 max-w-xl text-sm leading-relaxed text-stone">
                        {entry.note}
                      </p>
                    )}
                  </div>
                  <p
                    lang={L("employmentHistory[].period")}
                    className="font-mono text-[10px] uppercase tracking-widest text-stone-light md:shrink-0 md:pl-10"
                  >
                    {entry.period}
                  </p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      <section data-testid="about-responsibilities-section" className="pb-20 sm:pb-28">
        <div className="mx-auto max-w-7xl px-6 sm:px-10 lg:px-16">
          <Reveal>
            <h2 className="font-mono text-xs uppercase tracking-widest2 text-teal">
              <T en="Key Responsibilities" th={tx("about.resp.title")} />
            </h2>
            <ul className="mt-8 grid grid-cols-1 gap-4 border-t border-hairline pt-8 sm:grid-cols-2" data-testid="responsibilities-list">
              {RESPONSIBILITIES.map((item, i) => (
                <li key={i} className="flex items-start gap-3 text-sm leading-relaxed text-ink-soft">
                  <svg className="mt-1.5 h-2 w-2 shrink-0 text-teal" viewBox="0 0 8 8" aria-hidden>
                    <rect x="1.6" y="1.6" width="4.8" height="4.8" transform="rotate(45 4 4)" fill="currentColor" />
                  </svg>
                  <T en={item.en} th={item.th} />
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      <section data-testid="about-skills-section" className="pb-20 sm:pb-28">
        <div className="mx-auto max-w-7xl px-6 sm:px-10 lg:px-16">
          <Reveal>
            <h2 className="font-mono text-xs uppercase tracking-widest2 text-teal">
              <T en="Skills & Competencies" th={tx("about.skills.title")} />
            </h2>
            <div className="mt-8 border-t border-hairline pt-8">
              <SkillProof skills={profile.skills} />
            </div>
          </Reveal>
        </div>
      </section>

      <section data-testid="about-education-section" className="pb-20 sm:pb-28">
        <div className="mx-auto max-w-7xl px-6 sm:px-10 lg:px-16">
          <Reveal>
            <h2 className="font-mono text-xs uppercase tracking-widest2 text-teal">
              <T en="Education & Professional Development" th={tx("about.edu.title")} />
            </h2>
            <div className="mt-8 border-t border-hairline" data-testid="education-list">
              {profile.education.map((entry, i) => (
                <div
                  // K: id คงที่ (ชื่อหลักสูตรเปลี่ยนตามภาษา)
                  key={baseProfile.education[i]?.title ?? i}
                  data-testid="education-entry"
                  className="flex flex-col gap-2 border-b border-hairline py-8 md:flex-row md:items-baseline md:justify-between"
                >
                  <div>
                    {/* ชื่อคณะ/สาขาภาษาอังกฤษ = ชื่อเฉพาะที่อนุมัติ (education exception) */}
                    <p lang={th ? "en" : undefined} className="flex flex-wrap items-center gap-3 text-base sm:text-lg">
                      {entry.title}
                    </p>
                    {entry.issuer && (
                      <p lang={L("education[].issuer")} className="mt-2 text-sm text-stone">
                        {entry.issuer}
                      </p>
                    )}
                    {entry.note && (
                      <p className="mt-2 max-w-xl text-sm leading-relaxed text-stone">{entry.note}</p>
                    )}
                  </div>
                  {entry.period && (
                    <p
                      lang={L("education[].period")}
                      className="font-mono text-[10px] uppercase tracking-widest text-stone-light md:shrink-0 md:pl-10"
                    >
                      {entry.period}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      <section data-testid="about-cta-section" className="pb-24 sm:pb-32">
        <div className="mx-auto max-w-7xl px-6 sm:px-10 lg:px-16">
          <Reveal className="relative flex flex-col items-start justify-between gap-8 border border-gold/30 bg-ivory-soft p-8 md:flex-row md:items-center md:p-12">
            {/* มุมการ์ดเชิญสีทอง */}
            <span aria-hidden className="absolute -left-px -top-px h-5 w-5 border-l border-t border-gold" />
            <span aria-hidden className="absolute -right-px -top-px h-5 w-5 border-r border-t border-gold" />
            <span aria-hidden className="absolute -bottom-px -left-px h-5 w-5 border-b border-l border-gold" />
            <span aria-hidden className="absolute -bottom-px -right-px h-5 w-5 border-b border-r border-gold" />
            <div>
              <p className="font-mono text-[10px] uppercase tracking-widest text-teal">
                <T en="Career direction" th={tx("about.direction.label")} />
              </p>
              <p lang={L("careerDirection")} className="mt-4 max-w-xl font-serif text-xl leading-snug tracking-tight sm:text-2xl">
                {profile.careerDirection}
              </p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row md:shrink-0">
              <ArrowButton href="/contact" className="whitespace-nowrap" testId="about-contact-button">
                <T en="Start a conversation" th={tx("about.cta.contact")} />
              </ArrowButton>
              <ArrowButton href="/resume.pdf" variant="outline" external className="whitespace-nowrap" testId="about-resume-button">
                <T en="Download resume (PDF)" th={tx("about.cta.resume")} />
              </ArrowButton>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
