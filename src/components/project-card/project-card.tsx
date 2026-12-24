"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Project } from "@/types/project";
import type { ProjectHighlight } from "@/data/project-summaries";
import { Metric } from "@/components/ui/metric";
import { TypeBadge, ValidationBadge } from "@/components/ui/tag";
import type { ValidationStatus } from "@/data/hr-evidence";
import { cn } from "@/lib/utils";
import { T, useT } from "@/lib/i18n/t";
import { fill } from "@/lib/i18n/format";
import { useLang } from "@/lib/i18n/provider";
import { tx } from "@/i18n/th";
import { categoryLabel } from "@/i18n/labels-d8";
import { localProject } from "@/i18n/localize-data";

/** โครงแถวภาพคู่ข้อความ ใช้ร่วมกันระหว่าง ProjectCard กับ ArticleCard */
export const rowClasses = (lead = false) =>
  cn("grid items-center gap-5 sm:gap-8 lg:gap-12", lead ? "sm:grid-cols-2" : "sm:grid-cols-[1fr_2fr]");

/**
 * การ์ดผลงานกลาง
 * - featured: ภาพใหญ่คู่ข้อความ ใส่ highlight (ตัวเลข + สิ่งที่เปลี่ยน) ได้
 * - standard: ภาพบน ข้อความล่าง
 * - compact: ไม่มีภาพ ใช้ในรายการสั้น
 * - row: ภาพคู่ข้อความเป็นแถว (หน้า Home) ใส่ lead กับงานแรกให้ภาพและชื่อใหญ่ขึ้น
 */
export function ProjectCard({
  project,
  variant = "standard",
  lead = false,
  summary,
  highlight,
  validation,
  className,
}: {
  project: Project;
  variant?: "featured" | "standard" | "compact" | "row";
  /** ใช้กับ row เท่านั้น */
  lead?: boolean;
  summary?: { en: string; th: string };
  highlight?: ProjectHighlight;
  /** ใส่เฉพาะงานที่มีบันทึกรองรับ (คนละความหมายกับประเภทงาน) */
  validation?: ValidationStatus;
  className?: string;
}) {
  const featured = variant === "featured";
  const row = variant === "row";
  // งานที่เป็นข้อเสนอยังไม่ได้ทำจริง จึงไม่แสดงตัวเลขหรือผลที่เกิดขึ้น
  const shownHighlight = featured && project.projectType !== "Proposed Framework" ? highlight : undefined;
  const { lang } = useLang();
  const t = useT();
  const { value: p, langOf } = localProject(project, lang);
  const th = lang === "th";
  const attrLang = (l: "en" | "th") => (th ? l : undefined);
  return (
    <article
      data-testid={`project-card-${project.slug}`}
      className={cn("group flex h-full flex-col", className)}
    >
      <Link
        href={`/projects/${project.slug}`}
        data-testid={`project-card-link-${project.slug}`}
        // ไม่ใส่ aria-label: ชื่อลิงก์คือข้อความที่มองเห็นบนการ์ด (WCAG 2.5.3 Label in Name)
        className={
          featured ? "grid items-center gap-6 lg:grid-cols-[4fr_5fr] lg:gap-12" : row ? rowClasses(lead) : "flex h-full flex-col"
        }
      >
        {variant !== "compact" && (
          <div className="relative overflow-hidden border border-hairline bg-ivory-soft">
            <div className={cn("relative", featured ? "aspect-[16/10] lg:aspect-[4/5]" : "aspect-[16/10]")}>
              {project.coverImage ? (
                <Image
                  src={project.coverImage}
                  alt={th ? fill(tx("card.imgAlt"), { title: p.title }) : `${project.title} — project cover image`}
                  fill
                  sizes={
                    featured
                      ? "(min-width: 1024px) 88rem, 100vw"
                      : lead
                        ? "(min-width: 640px) 50vw, 100vw"
                        : "(min-width: 640px) 33vw, 100vw"
                  }
                  className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]"
                />
              ) : (
                <div
                  data-testid="project-card-image-fallback"
                  className="flex h-full items-center justify-center"
                  aria-label={t({ en: "Cover image to be added", th: tx("card.noImageAria") })}
                >
                  <span className="font-serif text-7xl font-light text-stone-light/50">T</span>
                  <span className="absolute bottom-3 left-3 text-xs text-stone">
                    <T en="Image to be added" th={tx("card.noImage")} />
                  </span>
                </div>
              )}
            </div>
          </div>
        )}

        <div className={cn("flex flex-1 flex-col", (featured || row) && "min-w-0")}>
          <div
            className={cn(
              "flex gap-x-3 gap-y-2",
              // compact เรียงบน-ล่างเสมอ หัวข้อของการ์ดที่อยู่แถวเดียวกันจึงเริ่มระดับเดียวกัน
              variant === "compact" ? "flex-col items-start" : "flex-wrap items-center",
              variant !== "compact" && !row && "mt-5"
            )}
          >
            <span className="text-sm font-medium text-teal">
              <T en={project.category} th={categoryLabel[project.category]?.th} />
            </span>
            <span className="flex max-w-full flex-wrap items-center gap-2">
              <TypeBadge type={project.projectType} />
              {validation && <ValidationBadge status={validation} />}
            </span>
          </div>

          <h3 lang={attrLang(langOf("title"))} className={cn("mt-3 font-serif text-xl leading-snug tracking-tight sm:text-2xl", lead && "lg:text-3xl")}>
            {p.title}
          </h3>
          {shownHighlight ? (
            <Highlight data={shownHighlight} />
          ) : (
            <p lang={summary ? lang : attrLang(langOf("summary"))} className={cn("mt-2 text-sm leading-relaxed text-stone", !summary && "line-clamp-3", row && "sm:line-clamp-none")}>
              {summary ? summary[lang] : p.summary}
            </p>
          )}

          <CardCta>
            <T en="View case study" th={tx("card.cta")} />
          </CardCta>
        </div>
      </Link>
    </article>
  );
}

/** ข้อความท้ายการ์ด (ทั้งการ์ดเป็นลิงก์อยู่แล้ว จึงไม่ใช่ปุ่ม) */
export function CardCta({ children }: { children: React.ReactNode }) {
  return (
    <span className="mt-auto inline-flex items-center gap-2 pt-5 text-sm font-medium text-teal underline-offset-4 group-hover:underline">
      {children}
      <ArrowUpRight
        className="h-4 w-4 transition-transform duration-control group-hover:-translate-y-0.5 group-hover:translate-x-0.5 motion-reduce:transition-none"
        aria-hidden
      />
    </span>
  );
}

function Highlight({ data }: { data: ProjectHighlight }) {
  return (
    <div className="mt-4 space-y-5 text-sm leading-relaxed text-stone">
      <p>
        <T {...data.intro} />
      </p>
      <dl className="grid grid-cols-2 gap-4 border-y border-hairline py-5 sm:grid-cols-4">
        {data.metrics.map((m) => (
          <Metric
            key={m.label.en}
            value={typeof m.value === "string" ? m.value : <T {...m.value} />}
            label={<T {...m.label} />}
            approximate={m.approximate}
          />
        ))}
      </dl>
      <p>
        <strong className="mb-1 block font-medium text-ink">
          <T {...data.changeTitle} />
        </strong>
        <T {...data.change} />
      </p>
    </div>
  );
}
