import { SectionHeading } from "@/components/ui/section-heading";
import { ArrowButton } from "@/components/ui/arrow-button";
import { ProjectCard } from "@/components/project-card/project-card";
import { ArticleCard } from "@/components/project-card/article-card";
import { Reveal } from "@/components/layout/reveal";
import { getSelectedProjects } from "@/lib/projects";
import { T } from "@/lib/i18n/t";
import { withEm } from "@/lib/i18n/format";
import { cn } from "@/lib/utils";
import { tx } from "@/i18n/th";

/** งานที่เด่นที่สุดบนหน้า Home ลำดับผลงานยังเป็นไปตาม SELECTED_WORK (HOME-UX-02B) */
const LEAD_SLUG = "ojt-onboarding-coaching-support";

export function FeaturedProjects() {
  const featured = getSelectedProjects(3);

  return (
    <section data-testid="featured-projects-section" className="pb-24 pt-8 sm:pb-32 lg:pb-40 lg:pt-10">
      <div className="mx-auto max-w-7xl px-6 sm:px-10 lg:px-16">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <SectionHeading
            eyebrow={<T en="Featured Projects" th={tx("home.featured.eyebrow")} />}
            title={
              <T
                en={
                  <>
                    Selected work, from the floor <em className="italic text-teal">to the classroom</em>
                  </>
                }
                th={withEm(tx("home.featured.title"), "italic text-teal")}
              />
            }
          />
          <Reveal delay={0.1} className="shrink-0">
            <ArrowButton href="/projects" variant="secondary" testId="view-all-projects-button">
              <T en="View all projects" th={tx("home.featured.viewAll")} />
            </ArrowButton>
          </Reveal>
        </div>

        <ul className="mt-10 divide-y divide-hairline">
          {featured.map((project) => {
            const lead = project.slug === LEAD_SLUG;
            return (
              <li
                key={project.id}
                className={cn(
                  "py-8 first:pt-0",
                  lead && "lg:py-12 lg:[&_a]:grid-cols-[3fr_2fr] max-sm:[&_h3]:text-2xl md:[&_h3]:text-3xl"
                )}
              >
                <Reveal>
                  <ProjectCard project={project} variant="row" lead={lead} />
                </Reveal>
              </li>
            );
          })}
          <li className="pt-8">
            <Reveal>
              <ArticleCard />
            </Reveal>
          </li>
        </ul>
      </div>
    </section>
  );
}
