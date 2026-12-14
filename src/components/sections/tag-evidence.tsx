"use client";

import Link from "next/link";
import { useId, useState } from "react";
import { projects } from "@/data/projects";
import { TAG_EVIDENCE } from "@/data/tag-evidence";
import { cn } from "@/lib/utils";
import { useLang } from "@/lib/i18n/provider";
import { localProject, localTagEvidence } from "@/i18n/localize-data";

/** แท็กกดได้ → เปิดลิ้นชักหลักฐานใต้แท็ก (กดซ้ำหรือกดแท็กอื่นเพื่อสลับ) */
export function TagEvidence({ tags }: { tags: string[] }) {
  const [open, setOpen] = useState<string | null>(null);
  const panelId = useId();
  const { lang } = useLang();
  const raw = open ? TAG_EVIDENCE[open] : undefined;
  const local = open && raw ? localTagEvidence(open, raw, lang) : undefined;
  const evidence = local?.value;
  const items = (evidence?.projects ?? [])
    .map((slug) => projects.find((p) => p.slug === slug && p.publicationStatus === "Published"))
    .filter((p): p is NonNullable<typeof p> => Boolean(p))
    .map((p) => localProject(p, lang));

  return (
    <div className="mt-5">
      <div className="flex flex-wrap gap-2">
        {tags.map((tag) => {
          const active = open === tag;
          return (
            <button
              key={tag}
              type="button"
              aria-expanded={active}
              aria-controls={panelId}
              onClick={() => setOpen(active ? null : tag)}
              className={cn(
                "border px-3 py-1.5 font-mono text-[10px] uppercase tracking-widest transition-colors",
                active
                  ? "border-teal bg-teal text-ivory"
                  : "border-hairline text-stone hover:border-teal hover:text-teal"
              )}
            >
              {lang === "th" ? <span lang="en">{tag}</span> : tag}
            </button>
          );
        })}
      </div>
      <div
        id={panelId}
        role="region"
        className={cn(
          "grid transition-[grid-template-rows] duration-300 ease-out motion-reduce:transition-none",
          open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
        )}
      >
        <div className="overflow-hidden">
          {evidence && (
            <div className="mt-4 border-l-2 border-teal bg-teal-wash px-4 py-3" data-testid="tag-evidence-panel">
              <p className="text-sm leading-relaxed text-ink-soft" lang={lang === "th" ? local?.langOf("note") : undefined}>{evidence.note}</p>
              <ul className="mt-3 space-y-1.5">
                {items.map(({ value: p, langOf }) => (
                  <li key={p.slug}>
                    <Link
                      href={`/projects/${p.slug}`}
                      lang={lang === "th" ? langOf("title") : undefined}
                      className="text-sm text-teal underline underline-offset-4 hover:text-teal-hover"
                    >
                      {p.title} →
                    </Link>
                  </li>
                ))}
                {evidence.extra?.map((l) => (
                  <li key={l.href}>
                    <Link
                      href={l.href}
                      lang={lang === "th" ? local?.langOf("extra[].label") : undefined}
                      className="text-sm text-teal underline underline-offset-4 hover:text-teal-hover"
                    >
                      {l.label} →
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
