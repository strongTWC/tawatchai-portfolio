import type { Metadata } from "next";
import Image from "next/image";
import { Reveal } from "@/components/layout/reveal";
import { ArrowButton } from "@/components/ui/arrow-button";
import { profile } from "@/data/profile";
import { CareerJourney } from "@/components/sections/career-journey";
import { SkillProof } from "@/components/sections/skill-proof";

export const metadata: Metadata = {
  title: "About",
  description:
    "Professional background of Tawatchai — luxury retail, product knowledge development and the transition into Learning & Development.",
};

const JOURNEY = [
  {
    index: "01",
    title: "The floor",
    body: "Experience in high-end beauty and luxury retail, including luxury sales, clienteling and service. CHANEL employment concluded on 31 August 2026.",
  },
  {
    index: "02",
    title: "The craft",
    body: "Alongside frontline sales, the work included product knowledge sharing, visual merchandising, OJT, onboarding and coaching support for team members.",
  },
  {
    index: "03",
    title: "The direction",
    body: "The next career focus is Retail Training and Learning & Development, bringing practical boutique experience into product learning and team capability development.",
  },
];

const RESPONSIBILITIES = [
  "Delivering luxury sales and clienteling to brand standard",
  "Developing product knowledge for beauty advisors",
  "Supporting OJT, shadowing and onboarding",
  "Coaching confidence in client conversations",
  "Translating brand guidelines into daily floor practice",
  "Collaborating with managers on team engagement",
];

export default function AboutPage() {
  return (
    <>
      <section data-testid="about-hero" className="pt-28 sm:pt-36 lg:pt-44">
        <div className="mx-auto max-w-7xl px-6 sm:px-10 lg:px-16">
          <Reveal>
            <p className="font-mono text-xs uppercase tracking-widest2 text-teal">About</p>
            <h1 className="mt-6 max-w-4xl font-serif text-4xl font-light leading-[1.08] tracking-tight sm:text-5xl lg:text-6xl">
              From the boutique floor to{" "}
              <em className="italic text-teal">Learning & Development</em>
            </h1>
            <p className="mt-8 max-w-2xl text-lg leading-relaxed text-stone">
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
              Employment History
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
                      {entry.company}
                    </p>
                    <p className="mt-2 text-sm text-stone">{entry.role}</p>
                    {entry.note && (
                      <p className="mt-3 max-w-xl text-sm leading-relaxed text-stone">{entry.note}</p>
                    )}
                  </div>
                  <p className="font-mono text-[10px] uppercase tracking-widest text-stone-light md:shrink-0 md:pl-10">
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
              Key Responsibilities
            </h2>
            <ul className="mt-8 grid grid-cols-1 gap-4 border-t border-hairline pt-8 sm:grid-cols-2" data-testid="responsibilities-list">
              {RESPONSIBILITIES.map((item) => (
                <li key={item} className="flex items-start gap-3 text-sm leading-relaxed text-ink-soft">
                  <svg className="mt-1.5 h-2 w-2 shrink-0 text-teal" viewBox="0 0 8 8" aria-hidden>
                    <rect x="1.6" y="1.6" width="4.8" height="4.8" transform="rotate(45 4 4)" fill="currentColor" />
                  </svg>
                  {item}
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
              Skills & Competencies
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
              Education & Professional Development
            </h2>
            <div className="mt-8 border-t border-hairline" data-testid="education-list">
              {profile.education.map((entry) => (
                <div
                  key={entry.title}
                  data-testid="education-entry"
                  className="flex flex-col gap-2 border-b border-hairline py-8 md:flex-row md:items-baseline md:justify-between"
                >
                  <div>
                    <p className="flex flex-wrap items-center gap-3 text-base sm:text-lg">
                      {entry.title}
                    </p>
                    {entry.issuer && <p className="mt-2 text-sm text-stone">{entry.issuer}</p>}
                    {entry.note && (
                      <p className="mt-2 max-w-xl text-sm leading-relaxed text-stone">{entry.note}</p>
                    )}
                  </div>
                  {entry.period && (
                    <p className="font-mono text-[10px] uppercase tracking-widest text-stone-light md:shrink-0 md:pl-10">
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
                Career direction
              </p>
              <p className="mt-4 max-w-xl font-serif text-xl leading-snug tracking-tight sm:text-2xl">
                {profile.careerDirection}
              </p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row md:shrink-0">
              <ArrowButton href="/contact" className="whitespace-nowrap" testId="about-contact-button">
                Start a conversation
              </ArrowButton>
              <ArrowButton href="/resume.pdf" variant="outline" external className="whitespace-nowrap" testId="about-resume-button">
                Download resume (PDF)
              </ArrowButton>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
