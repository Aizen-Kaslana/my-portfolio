/** Bentuk data mengikuti tabel di PRD bagian 8. */

export type Language = "id" | "en";

export type Profile = {
  name: string;
  headlineId: string;
  headlineEn: string | null;
  summaryId: string;
  summaryEn: string | null;
  photoUrl: string | null;
  email: string;
  githubUrl: string | null;
  linkedinUrl: string | null;
  cvIdUrl: string | null;
  cvEnUrl: string | null;
};

export type ProjectStatus = "draft" | "published";

export type Project = {
  id: string;
  slug: string;
  title: string;
  summaryId: string;
  summaryEn: string | null;
  roleId: string;
  roleEn: string | null;
  contentId: string;
  contentEn: string | null;
  coverUrl: string | null;
  techStack: string[];
  repoUrl: string | null;
  demoUrl: string | null;
  /** Bulan dalam format `YYYY-MM`. */
  startDate: string | null;
  endDate: string | null;
  status: ProjectStatus;
  isFeatured: boolean;
  sortOrder: number;
  updatedAt: Date;
};

export type ExperienceType = "work" | "organization" | "education";

export type Experience = {
  id: string;
  type: ExperienceType;
  titleId: string;
  titleEn: string | null;
  organization: string;
  descriptionId: string | null;
  descriptionEn: string | null;
  startDate: string;
  /** Kosong berarti masih berjalan. */
  endDate: string | null;
  sortOrder: number;
};

export type Skill = { id: string; name: string; sortOrder: number };

export type SkillGroup = {
  id: string;
  nameId: string;
  nameEn: string | null;
  sortOrder: number;
  skills: Skill[];
};

export type GithubSettings = {
  username: string;
  includeForks: boolean;
  excludedRepos: string[];
};

export type GithubSummary = {
  publicRepos: number;
  contributions: number;
  /** Lima bahasa teratas. `null` berarti gabungan sisanya. */
  languages: { name: string | null; percent: number }[];
  recentRepos: {
    name: string;
    url: string;
    language: string | null;
    pushedAt: Date;
  }[];
  fetchedAt: Date;
};

/** Data mentah dari GitHub, disimpan di `github_cache`. Ringkasannya dihitung saat dibaca. */
export type GithubRepo = {
  name: string;
  url: string;
  isFork: boolean;
  /** Tanggal ISO. Kosong kalau repo belum pernah di-push. */
  pushedAt: string | null;
  primaryLanguage: string | null;
  /** Ukuran kode per bahasa, dalam byte. */
  languages: { name: string; size: number }[];
};

export type GithubData = {
  username: string;
  contributions: number;
  repos: GithubRepo[];
};
