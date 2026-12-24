import type { Metadata } from "next";
import { Reveal } from "@/components/layout/reveal";
import { ProjectCard } from "@/components/project-card/project-card";
import { projectHighlights, projectSummaries } from "@/data/project-summaries";
import { ProjectGrid } from "@/components/project-grid/project-grid";
import { getPublishedProjects } from "@/lib/projects";
import { T } from "@/lib/i18n/t";
import { withEm } from "@/lib/i18n/format";
import { tx } from "@/i18n/th";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Case studies from luxury retail: product knowledge training, skincare sales development, clienteling frameworks, onboarding and coaching.",
};

export default function ProjectsPage() {
  const published = getPublishedProjects();
  const featured = published.find((p) => p.id === "p02");

  return (
    <>
      <section data-testid="projects-header" className="pt-28 sm:pt-36 lg:pt-44">
        <div className="mx-auto max-w-7xl px-6 sm:px-10 lg:px-16">
          <Reveal>
            <p className="font-mono text-xs uppercase tracking-widest2 text-teal"><T en="Portfolio" th={tx("projects.eyebrow")} /></p>
            <h1 className="mt-6 max-w-4xl font-serif text-4xl font-light leading-[1.08] tracking-tight sm:text-5xl lg:text-6xl">
              <T
                en={
                  <>
                    Work built to move <em className="italic text-teal">teams forward</em>
                  </>
                }
                th={withEm(tx("projects.title"), "italic text-teal")}
              />
            </h1>
            <p className="mt-8 max-w-2xl text-lg leading-relaxed text-stone">
              <T
                en="Case studies from the boutique floor and the classroom — historical experience, self-initiated demonstrations and proposed frameworks. Every record states which, honestly."
                th={tx("projects.lead")}
              />
            </p>
          </Reveal>
        </div>
      </section>

      <section className="py-16 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-6 sm:px-10 lg:px-16">
          <ProjectGrid projects={published}>
            {featured && (
              <section data-testid="featured-case-study-section" className="mt-10 border-b border-hairline pb-14">
                <div className="w-full">
                  <Reveal>
                    <h2 className="font-mono text-xs uppercase tracking-widest2 text-teal">
                      <T en="Featured case study" th={tx("projects.featuredLabel")} />
                    </h2>
                    <div className="mt-6">
                      <ProjectCard project={featured} variant="featured" highlight={projectHighlights[featured.id]} />
                    </div>
                  </Reveal>
                  <div className="mt-12 grid gap-10 sm:grid-cols-2">
                    {published.filter((p) => p.id === "p01" || p.id === "p04").map((project) => (
                      <ProjectCard key={project.id} project={project} summary={projectSummaries[project.id]} />
                    ))}
                  </div>
                </div>
              </section>
            )}
          </ProjectGrid>
          <p className="mt-16 text-xs text-stone">
            <T en="AI-generated illustration" th={tx("projects.aiNote")} />
          </p>
        </div>
      </section>
    </>
  );
}
