import { SectionHeading } from "@/components/ui/section-heading";
import { ArrowButton } from "@/components/ui/arrow-button";
import { ProjectCard } from "@/components/project-card/project-card";
import { ArticleCard } from "@/components/project-card/article-card";
import { Reveal } from "@/components/layout/reveal";
import { getSelectedProjects } from "@/lib/projects";
import { T } from "@/lib/i18n/t";
import { withEm } from "@/lib/i18n/format";
import { tx } from "@/i18n/th";

export function FeaturedProjects() {
  const featured = getSelectedProjects(3);

  return (
    <section data-testid="featured-projects-section" className="pb-24 pt-8 sm:pb-32 sm:pt-12 lg:pb-40 lg:pt-16">
      <div className="mx-auto max-w-7xl px-6 sm:px-10 lg:px-16">
        <div className="flex flex-col justify-between gap-10 md:flex-row md:items-end">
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

        <ul className="mt-14 divide-y divide-hairline">
          {featured.map((project, i) => (
            <li key={project.id} className="py-8 first:pt-0 lg:py-10">
              <Reveal>
                <ProjectCard project={project} variant="row" lead={i === 0} />
              </Reveal>
            </li>
          ))}
          <li className="pt-8 lg:pt-10">
            <Reveal>
              <ArticleCard />
            </Reveal>
          </li>
        </ul>
      </div>
    </section>
  );
}
