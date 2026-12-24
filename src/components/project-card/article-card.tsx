"use client";

import Image from "next/image";
import Link from "next/link";
import { CardCta } from "@/components/project-card/project-card";
import { T, useT } from "@/lib/i18n/t";
import { tx } from "@/i18n/th";

// การ์ดบทความ ขนาด/โครงเดียวกับ ProjectCard เพื่อวางในกริดเดียวกัน
export function ArticleCard() {
  const t = useT();
  return (
    <article data-testid="article-card-ld-roadmap" className="group flex h-full flex-col">
      <Link href="/insights/ld-career-roadmap" aria-label={t({ en: "Read the interactive guide: L&D career roadmap, Thailand", th: tx("home.article.aria") })} className="flex h-full flex-col">
        <div className="relative overflow-hidden border border-hairline bg-ivory-soft">
          <div className="relative aspect-[16/10]">
            <Image
              src="/images/cover_ld_roadmap.jpg"
              alt={t({ en: "Article cover: L&D career roadmap", th: tx("home.article.imgAlt") })}
              fill
              sizes="(min-width: 640px) 33vw, 100vw"
              className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]"
            />
          </div>
        </div>
        <div className="mt-5 flex flex-wrap items-center gap-x-3 gap-y-2">
          <span className="text-sm font-medium text-teal"><T en="Article · L&D" th={tx("home.article.kicker")} /></span>
          <span className="rounded-control border border-gold/60 px-2.5 py-1 text-xs font-medium text-ink"><T en="Interactive guide" th={tx("home.article.badge")} /></span>
        </div>
        <h3 className="mt-3 font-serif text-xl leading-snug tracking-tight sm:text-2xl">
          <T en="L&D career roadmap, Thailand" th={tx("home.article.title")} />
        </h3>
        <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-stone">
          <T
            en="Roles, a 12-competency self-assessment, a direction finder and the training-law basics, in one interactive page. In English and Thai."
            th={tx("home.article.body")}
          />
        </p>
        <CardCta>
          <T en="Open the guide" th={tx("home.article.cta")} />
        </CardCta>
      </Link>
    </article>
  );
}
