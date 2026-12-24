import { Project } from "@/types/project";
import { projects } from "@/data/projects";

export function getPublishedProjects(): Project[] {
  return projects.filter((p) => p.publicationStatus === "Published");
}

/**
 * ผลงานคัดสรรสำหรับ recruiter สาย Retail Training / L&D เรียงตามลำดับที่ Owner อนุมัติ (PROJECT-UX-01)
 * หน้า Home ใช้ 3 รายการแรก หน้า Projects ใช้ทั้งหมด (Retail Assessment Toolkit อยู่คนละ route จึงเป็นการ์ดลิงก์ ไม่ใช่ project record)
 */
export const SELECTED_WORK = ["p01", "p04", "p02", "p18"] as const;

export function getSelectedProjects(limit = SELECTED_WORK.length as number): Project[] {
  const published = getPublishedProjects();
  return SELECTED_WORK.slice(0, limit)
    .map((id) => published.find((p) => p.id === id))
    .filter((p) => p !== undefined);
}

export function getProjectBySlug(slug: string): Project | undefined {
  return getPublishedProjects().find((p) => p.slug === slug);
}

export function getRelatedProjects(project: Project, limit = 2): Project[] {
  const sameCategory = getPublishedProjects().filter(
    (p) => p.id !== project.id && p.category === project.category
  );
  const others = getPublishedProjects().filter(
    (p) => p.id !== project.id && p.category !== project.category
  );
  return [...sameCategory, ...others].slice(0, limit);
}

export function getNextProject(project: Project): Project | undefined {
  const published = getPublishedProjects();
  const index = published.findIndex((p) => p.id === project.id);
  return index >= 0 ? published[(index + 1) % published.length] : undefined;
}
