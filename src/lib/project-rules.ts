import { type Project } from "./types";

export const MAX_FEATURED = 4;
export const SUMMARY_MAX_LENGTH = 160;

const byOrder = (a: Project, b: Project) => a.sortOrder - b.sortOrder;

export const getPublishedProjects = (projects: Project[]) =>
  projects.filter((project) => project.status === "published").sort(byOrder);

/** Maksimal 4 pilihan admin. Kalau belum ada, 4 teratas menurut urutan (FR-13). */
export const getLandingProjects = (projects: Project[]) => {
  const published = getPublishedProjects(projects);
  const featured = published.filter((project) => project.isFeatured);
  return (featured.length > 0 ? featured : published).slice(0, MAX_FEATURED);
};

export const isMissingEnglish = (project: Project) =>
  !project.summaryEn || !project.roleEn || !project.contentEn;

export const isHttpsUrl = (value: string) => /^https:\/\/\S+$/.test(value);
