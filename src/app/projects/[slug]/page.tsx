import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Reveal } from "@/components/layout/reveal";
import { ProjectCard } from "@/components/project-card/project-card";
import { ProjectDetailArticle, NextProjectBand } from "@/components/sections/project-detail";
import { T } from "@/lib/i18n/t";
import { tx } from "@/i18n/th";
import { TrainingWorkSamples } from "@/components/sections/training-work-samples";
import { WORK_SAMPLES } from "@/data/work-samples";
import { getPublishedProjects, getProjectBySlug, getNextProject, getRelatedProjects } from "@/lib/projects";

interface Props {
  params: Promise<{ slug: string }>;
}

export const dynamicParams = false;

export function generateStaticParams() {
  return getPublishedProjects().map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) return {};
  return {
    title: project.title,
    description: project.summary.slice(0, 155),
    openGraph: {
      title: project.title,
      description: project.summary.slice(0, 155),
      images: project.coverImage ? [{ url: project.coverImage }] : undefined,
    },
  };
}

export default async function ProjectDetailPage({ params }: Props) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) notFound();

  const related = getRelatedProjects(project, 2);
  const next = getNextProject(project);
  const workSamples = WORK_SAMPLES[project.slug] ?? [];

  return (
    <>
      <ProjectDetailArticle project={project} />

      {/* Portfolio Demonstration: แยกจากเนื้อหา case study (Historical Experience) ด้านบน */}
      {workSamples.length > 0 && <TrainingWorkSamples samples={workSamples} />}

      {related.length > 0 && (
        <section data-testid="related-projects-section" className="pb-24 sm:pb-32">
          <div className="mx-auto max-w-7xl px-6 sm:px-10 lg:px-16">
            <Reveal>
              <h2 className="font-mono text-xs uppercase tracking-widest2 text-teal">
                <T en="Related case studies" th={tx("case.related")} />
              </h2>
              <div className="mt-8 grid grid-cols-1 gap-8 sm:grid-cols-2">
                {related.map((p) => (
                  <ProjectCard key={p.id} project={p} />
                ))}
              </div>
            </Reveal>
          </div>
        </section>
      )}

      {next && <NextProjectBand next={next} />}
    </>
  );
}
