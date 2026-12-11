"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Project } from "@/types/project";
import { TypeBadge } from "@/components/ui/tag";
import { cn } from "@/lib/utils";
import { T, useT } from "@/lib/i18n/t";
import { fill } from "@/lib/i18n/format";
import { useLang } from "@/lib/i18n/provider";
import { tx } from "@/i18n/th";
import { categoryLabel } from "@/i18n/labels-d8";
import { localProject } from "@/i18n/localize-data";

export function ProjectCard({
  project,
  wide = false,
  className,
}: {
  project: Project;
  wide?: boolean;
  className?: string;
}) {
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
        aria-label={th ? fill(tx("card.aria"), { title: p.title }) : `View case study: ${project.title}`}
        className="flex h-full flex-col"
      >
        <div className="relative overflow-hidden border border-hairline bg-ivory-soft">
          <div className={cn("relative", wide ? "aspect-[16/9] lg:aspect-[21/9]" : "aspect-[16/10]")}>
            {project.coverImage ? (
              <Image
                src={project.coverImage}
                alt={th ? fill(tx("card.imgAlt"), { title: p.title }) : `${project.title} — project cover image`}
                fill
                sizes={wide ? "(min-width: 1024px) 88rem, 100vw" : "(min-width: 640px) 33vw, 100vw"}
                className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]"
              />
            ) : (
              <div
                data-testid="project-card-image-fallback"
                className="flex h-full items-center justify-center"
                aria-label={t({ en: "Cover image to be added", th: tx("card.noImageAria") })}
              >
                <span className="font-serif text-7xl font-light text-stone-light/50">T</span>
                <span className="absolute bottom-3 left-3 font-mono text-[10px] uppercase tracking-widest text-stone-light">
                  <T en="Image to be added" th={tx("card.noImage")} />
                </span>
              </div>
            )}
          </div>
        </div>

        <div className="mt-5 flex flex-wrap items-center gap-x-3 gap-y-2">
          <span className="font-mono text-[10px] uppercase tracking-widest text-teal">
            <T en={project.category} th={categoryLabel[project.category]?.th} />
          </span>
          <TypeBadge type={project.projectType} />
        </div>

        <h3 lang={attrLang(langOf("title"))} className="mt-3 font-serif text-xl leading-snug tracking-tight sm:text-2xl">
          {p.title}
        </h3>
        <p lang={attrLang(langOf("summary"))} className="mt-2 line-clamp-3 text-sm leading-relaxed text-stone">
          {p.summary}
        </p>

        <span className="mt-auto inline-flex items-center gap-2 pt-5 font-mono text-[10px] uppercase tracking-widest text-ink">
          <T en="View case study" th={tx("card.cta")} />
          <ArrowUpRight
            className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            aria-hidden
          />
        </span>
      </Link>
    </article>
  );
}
