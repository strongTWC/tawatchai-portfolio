"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { projectSummaries } from "@/data/project-summaries";
import { Search } from "lucide-react";
import { PROJECT_CATEGORIES, type Project } from "@/types/project";
import { ProjectCard } from "@/components/project-card/project-card";
import { Button } from "@/components/ui/button";
import { SegmentedControl } from "@/components/ui/segmented-control";
import { EASE } from "@/components/layout/reveal";
import { SELECTED_WORK } from "@/lib/projects";
import { cn, slugify } from "@/lib/utils";
import { T, useT } from "@/lib/i18n/t";
import { fill } from "@/lib/i18n/format";
import { useLang } from "@/lib/i18n/provider";
import { tx } from "@/i18n/th";
import { categoryLabel } from "@/i18n/labels-d8";
import { localProject } from "@/i18n/localize-data";

export function ProjectGrid({ projects, children }: { projects: Project[]; children: React.ReactNode }) {
  const [category, setCategory] = useState<string>("All");
  const [query, setQuery] = useState("");
  const { lang } = useLang();
  const t = useT();

  const counts = useMemo(() => {
    const map: Record<string, number> = { All: projects.length };
    for (const c of PROJECT_CATEGORIES) {
      map[c] = projects.filter((p) => p.category === c).length;
    }
    return map;
  }, [projects]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return projects.filter((p) => {
      const inCategory = category === "All" || p.category === category;
      // OD-6: ค้นได้ทั้งคำอังกฤษและคำไทยไม่ว่าอยู่โหมดไหน (หมวดหมู่กรองด้วย key เดิม)
      const th = localProject(p, "th").value;
      const copy = projectSummaries[p.id];
      const haystack = `${copy?.en ?? ""} ${copy?.th ?? ""} ${p.title} ${p.summary} ${p.skills.join(" ")} ${th.title} ${th.summary}`.toLowerCase();
      return inCategory && (!q || haystack.includes(q));
    });
  }, [projects, category, query]);

  const browsing = category === "All" && !query.trim();
  const cards = browsing ? filtered.filter((p) => !SELECTED_WORK.some((id) => id === p.id)) : filtered;

  return (
    <div data-testid="project-grid">
      {/* ลำดับหน้า: ผลงานคัดสรร → Explore all projects + ตัวกรอง + กริด (แสดงผลงานคัดสรรเฉพาะตอนไม่ได้ค้น/กรอง) */}
      {browsing && children}
      <h2 className={cn("mb-6 font-serif text-3xl text-ink", browsing && children ? "mt-12" : "")}><T en="Explore all projects" th="สำรวจผลงานทั้งหมด" /></h2>
      <div className="flex flex-col gap-6 border-y border-hairline py-6 md:flex-row md:items-center md:justify-between">
        <SegmentedControl
          label={t({ en: "Filter projects by category", th: tx("grid.filterAria") })}
          value={category}
          onChange={setCategory}
          options={["All", ...PROJECT_CATEGORIES].map((c) => ({
            value: c,
            label: c === "All" ? <T en="All" th={tx("grid.all")} /> : <T en={c} th={categoryLabel[c]?.th} />,
            count: counts[c] ?? 0,
            testId: `filter-pill-${slugify(c)}`,
          }))}
        />
        <div className="relative w-full shrink-0 md:w-72">
          <Search
            className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-stone"
            aria-hidden
          />
          <input
            data-testid="project-search-input"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={t({ en: "Search projects", th: tx("grid.searchPlaceholder") })}
            aria-label={t({ en: "Search projects", th: tx("grid.searchAria") })}
            className="min-h-control w-full rounded-control border border-hairline bg-transparent py-3 pl-10 pr-4 text-sm text-ink placeholder:text-stone focus:border-teal"
          />
        </div>
      </div>

      <p
        data-testid="project-grid-count"
        aria-live="polite"
        className="mt-6 text-sm text-stone"
      >
        {lang === "th" ? (
          fill(tx("grid.count"), { filtered: filtered.length, total: projects.length })
        ) : (
          <>
            Showing {filtered.length} of {projects.length} projects
          </>
        )}
      </p>

      {filtered.length === 0 ? (
        <div
          data-testid="project-grid-empty"
          className="mt-12 border border-hairline bg-ivory-soft px-8 py-16 text-center"
        >
          <p className="font-serif text-2xl tracking-tight">
            <T en="No projects match your filters" th={tx("grid.emptyTitle")} />
          </p>
          <p className="mt-3 text-sm leading-relaxed text-stone">
            <T en="Try a different category or clear the search." th={tx("grid.emptyBody")} />
          </p>
          <Button
            data-testid="project-grid-clear-button"
            onClick={() => {
              setCategory("All");
              setQuery("");
            }}
            className="mt-8"
          >
            <T en="Clear filters" th={tx("grid.clear")} />
          </Button>
        </div>
      ) : (
        <motion.div
          layout
          className="mt-12 grid grid-cols-1 gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3"
        >
          <AnimatePresence mode="popLayout">
            {cards.map((project) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.5, ease: EASE }}
              >
                <ProjectCard project={project} summary={projectSummaries[project.id]} />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      )}
    </div>
  );
}
