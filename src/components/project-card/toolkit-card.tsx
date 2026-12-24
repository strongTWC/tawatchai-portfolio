"use client";

import Link from "next/link";
import { CardCta } from "@/components/project-card/project-card";
import { TypeBadge } from "@/components/ui/tag";
import { T } from "@/lib/i18n/t";
import { tx } from "@/i18n/th";

// Toolkit อยู่ที่ /toolkit ไม่ใช่ project record การ์ดนี้จึงเป็นลิงก์เท่านั้น (โครงเดียวกับ ProjectCard แบบ compact)
export function ToolkitCard() {
  return (
    <article data-testid="toolkit-link-card" className="group flex h-full flex-col">
      <Link href="/toolkit" className="flex h-full flex-col">
        <div className="flex flex-col items-start gap-y-2">
          <span className="text-sm font-medium text-teal">
            <T en="Toolkit" th={tx("toolkit.eyebrow")} />
          </span>
          <TypeBadge type="Portfolio Demonstration" />
        </div>
        <h3 lang="en" className="mt-3 font-serif text-xl leading-snug tracking-tight sm:text-2xl">
          Retail Assessment Toolkit
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-stone">
          <T
            en="Six connected tools that follow one path: find the skill gap, teach it, assess it, coach it, and check whether it stuck."
            th={tx("toolkit.hero.lead")}
          />
        </p>
        <CardCta>
          <T en="View toolkit" th={tx("projects.toolkitCta")} />
        </CardCta>
      </Link>
    </article>
  );
}
