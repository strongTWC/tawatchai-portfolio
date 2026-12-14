"use client";

// เนื้อหาหน้า case study (client) เพื่อสลับภาษาได้: ข้อความมาจาก overlay ไทย (ไฟล์อังกฤษเดิมไม่ถูกแก้)
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { Reveal } from "@/components/layout/reveal";
import { ProjectTypeNote } from "@/components/ui/project-type-note";
import { TypeBadge } from "@/components/ui/tag";
import { CaseGlance } from "@/components/sections/case-glance";
import type { Project } from "@/types/project";
import { formatDate, formatDateTh } from "@/lib/utils";
import { T, useT } from "@/lib/i18n/t";
import { fill } from "@/lib/i18n/format";
import { useLang } from "@/lib/i18n/provider";
import type { PROJECT_TRANSLATABLE } from "@/lib/i18n/overlay";
import { tx } from "@/i18n/th";
import { categoryLabel } from "@/i18n/labels-d8";
import { localProject } from "@/i18n/localize-data";

export function ProjectDetailArticle({ project }: { project: Project }) {
  const { lang } = useLang();
  const t = useT();
  const th = lang === "th";
  const { value: p, langOf } = localProject(project, lang);
  const L = (path: (typeof PROJECT_TRANSLATABLE)[number]) => (th ? langOf(path) : undefined);
  const cs = p.caseStudy;

  return (
    <article data-testid="project-detail-page" className="pt-28 sm:pt-36 lg:pt-44">
      <div className="mx-auto max-w-7xl px-6 sm:px-10 lg:px-16">
        <Reveal>
          <Link
            href="/projects"
            data-testid="back-to-projects-link"
            className="link-sweep inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-stone transition-colors hover:text-ink"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden />
            <T en="All projects" th={tx("case.back")} />
          </Link>

          <div className="mt-10 flex flex-wrap items-center gap-x-4 gap-y-3">
            <span className="font-mono text-[10px] uppercase tracking-widest text-teal">
              <T en={project.category} th={categoryLabel[project.category]?.th} />
            </span>
            <TypeBadge type={project.projectType} />
            <span
              data-testid="project-completed-at"
              className="font-mono text-[10px] uppercase tracking-widest text-stone-light"
            >
              {th
                ? project.completedAt
                  ? fill(tx("case.completed"), { date: formatDateTh(project.completedAt) })
                  : tx("case.noDate")
                : project.completedAt
                  ? `Completed ${formatDate(project.completedAt)}`
                  : "Date not specified"}
            </span>
          </div>

          <h1 lang={L("title")} className="mt-6 max-w-5xl font-serif text-3xl font-light leading-[1.1] tracking-tight sm:text-4xl lg:text-5xl">
            {p.title}
          </h1>

          <ProjectTypeNote
            type={project.projectType}
            note={project.caseStudy?.relatedNotes}
            noteTh={langOf("caseStudy.relatedNotes") === "th" ? cs?.relatedNotes : undefined}
            className="mt-8 max-w-3xl"
          />
        </Reveal>

        {cs?.glance && (
          <CaseGlance
            glance={cs.glance}
            glanceLang={langOf("caseStudy.glance.problem[]")}
            // คำว่า "target" ในภาพ ใช้เฉพาะ case ที่มีเป้ายอดขายจริง
            showTargetLabel={project.slug === "skincare-sales-development-initiative"}
          />
        )}

        <Reveal delay={0.05} className="mt-12">
          <div className="relative overflow-hidden border border-hairline bg-ivory-soft" data-testid="project-hero-media">
            {project.coverImage ? (
              <div className="relative aspect-[16/9]">
                <Image
                  src={project.coverImage}
                  alt={th ? fill(tx("case.heroAlt"), { title: p.title }) : `${project.title} — supporting visual`}
                  fill
                  priority
                  sizes="(min-width: 1280px) 88rem, 100vw"
                  className="object-cover"
                />
              </div>
            ) : (
              <div
                data-testid="project-hero-media-fallback"
                className="flex aspect-[16/9] flex-col items-center justify-center gap-4"
                aria-label={t({ en: "Cover image to be added", th: tx("case.noImageAria") })}
              >
                <span className="font-serif text-8xl font-light text-stone-light/50">T</span>
                <span className="font-mono text-[10px] uppercase tracking-widest text-stone-light">
                  <T en="Image to be added" th={tx("case.noImage")} />
                </span>
              </div>
            )}
          </div>
        </Reveal>

        {cs ? (
          <div className="mt-16 grid grid-cols-1 gap-12 pb-24 sm:pb-32 lg:grid-cols-12 lg:gap-16">
            <aside className="lg:col-span-4">
              <div className="lg:sticky lg:top-28">
                <Reveal>
                  <p className="font-mono text-xs uppercase tracking-widest2 text-teal">
                    <T en="My Role" th={tx("case.myRole")} />
                  </p>
                  <p lang={L("caseStudy.role")} className="mt-4 text-base leading-relaxed text-ink-soft">
                    {cs.role}
                  </p>
                  <p className="mt-10 font-mono text-xs uppercase tracking-widest2 text-teal">
                    <T en="Skills Demonstrated" th={tx("case.skills")} />
                  </p>
                  <ul className="mt-4 flex flex-wrap gap-2" data-testid="detail-skills-list" lang={th ? "en" : undefined}>
                    {project.skills.map((skill) => (
                      <li
                        key={skill}
                        data-testid="detail-skill-chip"
                        className="border border-hairline bg-white px-3 py-2 font-mono text-[10px] uppercase tracking-widest text-ink-soft"
                      >
                        {skill}
                      </li>
                    ))}
                  </ul>
                </Reveal>
              </div>
            </aside>

            <div className="lg:col-span-8">
              {[
                { id: "01", title: "Overview", titleTh: tx("case.overview"), body: cs.overview, path: "caseStudy.overview" as const },
                {
                  id: "02",
                  title: "Business Context",
                  titleTh: tx("case.context"),
                  body: cs.businessContext,
                  path: "caseStudy.businessContext" as const,
                },
                { id: "03", title: "Objective", titleTh: tx("case.objective"), body: cs.objective, path: "caseStudy.objective" as const },
              ].map((section, i) => (
                <Reveal key={section.id} delay={i * 0.04} className="border-t border-hairline py-10">
                  <p className="font-mono text-xs text-stone-light">{section.id}</p>
                  <h2 className="mt-3 font-serif text-2xl tracking-tight sm:text-3xl">
                    <T en={section.title} th={section.titleTh} />
                  </h2>
                  <p lang={L(section.path)} className="mt-5 max-w-2xl leading-relaxed text-ink-soft">
                    {section.body}
                  </p>
                </Reveal>
              ))}

              <Reveal className="border-t border-hairline py-10">
                <p className="font-mono text-xs text-stone-light">04</p>
                <h2 className="mt-3 font-serif text-2xl tracking-tight sm:text-3xl">
                  <T en="Approach & Activities" th={tx("case.approach")} />
                </h2>
                <ol className="mt-6 space-y-5" data-testid="detail-approach-list" lang={L("caseStudy.approach[]")}>
                  {cs.approach.map((step, i) => (
                    <li key={i} className="flex items-start gap-4 text-base leading-relaxed text-ink-soft">
                      <span className="mt-0.5 font-mono text-xs text-teal">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      {step}
                    </li>
                  ))}
                </ol>
              </Reveal>

              {/* ภาพจำลองประกอบการอธิบายกิจกรรมฝึกอบรม (เฉพาะเคส Skincare) — ไม่ใช่สื่อฝึกอบรมจริงในอดีต
                  คำบรรยายภาษาไทยฝังอยู่ในภาพแล้ว โหมด TH จึงไม่ซ้ำ โหมด EN แสดง figcaption */}
              {project.slug === "skincare-sales-development-initiative" && (
                <Reveal className="pb-10">
                  <figure data-testid="skincare-storyboard" className="mx-auto w-full max-w-[520px]">
                    <Image
                      src="/images/skincare-training-storyboard.png"
                      alt={
                        th
                          ? "ภาพจำลองสี่ช่อง เห็นเฉพาะมือ: บีบโลชั่นลงหลังมือ พูดคุยกับลูกค้าระหว่างที่โลชั่นซึมลงสู่ผิว และเปรียบเทียบมือทั้งสองข้างหลังแต่งหน้าเสร็จ"
                          : "Simulated four-panel, hands-only illustration: dispensing lotion onto the back of a hand, talking with the client while the lotion absorbs, and comparing both hands after makeup is finished."
                      }
                      width={1247}
                      height={1261}
                      sizes="(min-width: 1024px) 520px, 100vw"
                      className="h-auto w-full border border-hairline"
                    />
                    {!th && (
                      <figcaption className="mt-3 font-mono text-[10px] uppercase tracking-widest text-stone-light">
                        Simulated illustration to explain the training activity. Not original training media.
                      </figcaption>
                    )}
                  </figure>
                </Reveal>
              )}

              <Reveal className="border-t border-b border-hairline py-10">
                <p className="font-mono text-xs text-stone-light">05</p>
                <h2 className="mt-3 font-serif text-2xl tracking-tight sm:text-3xl">
                  <T en="Key Outcomes" th={tx("case.outcomes")} />
                </h2>
                <ul className="mt-6 space-y-4" data-testid="detail-outcomes-list" lang={L("caseStudy.outcomes[]")}>
                  {cs.outcomes.map((outcome, i) => (
                    <li key={i} className="flex items-start gap-3 leading-relaxed text-ink-soft">
                      <svg className="mt-2 h-2 w-2 shrink-0 text-teal" viewBox="0 0 8 8" aria-hidden>
                        <rect x="1.6" y="1.6" width="4.8" height="4.8" transform="rotate(45 4 4)" fill="currentColor" />
                      </svg>
                      {outcome}
                    </li>
                  ))}
                </ul>
              </Reveal>
            </div>
          </div>
        ) : (
          <p className="py-16 text-stone">
            <T en="Full case study coming soon." th={tx("case.comingSoon")} />
          </p>
        )}
      </div>
    </article>
  );
}

export function NextProjectBand({ next }: { next: Project }) {
  const { lang } = useLang();
  const { value, langOf } = localProject(next, lang);
  const nextTitle = value.title;
  const nextLang = lang === "th" ? langOf("title") : undefined;
  return (
    <section data-testid="next-project-band" className="bg-ink-deep text-ivory">
      <Link
        href={`/projects/${next.slug}`}
        data-testid={`next-project-link-${next.slug}`}
        className="group mx-auto flex max-w-7xl flex-col gap-6 px-6 py-16 sm:px-10 sm:py-20 lg:flex-row lg:items-center lg:justify-between lg:px-16"
      >
        <div>
          <p className="font-mono text-xs uppercase tracking-widest2 text-teal-hover">
            <T en="Next case study" th={tx("case.next")} />
          </p>
          <p lang={nextLang} className="mt-4 max-w-3xl font-serif text-2xl font-light tracking-tight transition-opacity duration-300 group-hover:opacity-70 sm:text-3xl lg:text-4xl">
            {nextTitle}
          </p>
        </div>
        <ArrowRight
          className="h-8 w-8 shrink-0 transition-transform duration-300 group-hover:translate-x-2"
          aria-hidden
        />
      </Link>
    </section>
  );
}
