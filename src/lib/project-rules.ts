import { type Project } from "./types";

export const MAX_FEATURED = 4;

/** Maksimal 4 pilihan admin. Kalau belum ada, 4 teratas menurut urutan (FR-13). */
export const getLandingProjects = (published: Project[]) => {
  const featured = published.filter((project) => project.isFeatured);
  return (featured.length > 0 ? featured : published).slice(0, MAX_FEATURED);
};

export const isMissingEnglish = (project: Project) =>
  !project.summaryEn || !project.roleEn || !project.contentEn;

export const isHttpsUrl = (value: string) =>
  /^https:\/\/\S+$/.test(value) && URL.canParse(value);

export const toSlug = (title: string) =>
  title
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "") || "project";
