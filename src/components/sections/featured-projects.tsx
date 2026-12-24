import { SectionHeading } from "@/components/ui/section-heading";
import { ArrowButton } from "@/components/ui/arrow-button";
import { ProjectCard } from "@/components/project-card/project-card";
import { ArticleCard } from "@/components/project-card/article-card";
import { Reveal } from "@/components/layout/reveal";
import { getFeaturedProjects } from "@/lib/projects";
import { T } from "@/lib/i18n/t";
import { withEm } from "@/lib/i18n/format";
import { tx } from "@/i18n/th";

export function FeaturedProjects() {
  const featured = getFeaturedProjects().slice(0, 3);

  return (
    <section data-testid="featured-projects-section" className="py-24 sm:py-32 lg:py-40">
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

        <div className="mt-14 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
          {featured.map((project, i) => (
            <Reveal key={project.id} delay={i * 0.08} className="lg:col-span-6">
              <ProjectCard project={project} />
            </Reveal>
          ))}
          <Reveal delay={0.24} className="lg:col-span-6">
            <ArticleCard />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
