/** Tipe data utama, sesuai dengan tabel database. */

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
  /** Format `YYYY-MM`. */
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
  /** Kosong jika masih berjalan. */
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
  /** Lima bahasa teratas, dengan `null` untuk gabungan sisanya. */
  languages: { name: string | null; percent: number }[];
  recentRepos: {
    name: string;
    url: string;
    language: string | null;
    pushedAt: Date;
  }[];
  fetchedAt: Date;
};

/** Data mentah dari GitHub. */
type GithubRepo = {
  name: string;
  url: string;
  isFork: boolean;
  /** Tanggal push terakhir dalam format ISO. */
  pushedAt: string | null;
  primaryLanguage: string | null;
  /** Ukuran kode per bahasa dalam byte. */
  languages: { name: string; size: number }[];
};

export type GithubData = {
  username: string;
  contributions: number;
  repos: GithubRepo[];
};
