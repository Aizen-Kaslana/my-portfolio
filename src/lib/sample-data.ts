import {
  type Experience,
  type GithubSettings,
  type GithubSummary,
  type Profile,
  type Project,
  type SkillGroup,
} from "./types";

/** Data contoh tahap 2, diambil dari desain. Diganti data dari tRPC di tahap 3. */

export const profile: Profile = {
  name: "Zaky Rizzan Zain",
  headlineId: "Full-Stack Web Developer",
  headlineEn: "Full-Stack Web Developer",
  summaryId:
    "Mahasiswa Rekayasa Perangkat Lunak UPI yang membangun aplikasi web dengan Laravel, React, dan Next.js.",
  summaryEn:
    "Software Engineering student at UPI who builds web applications with Laravel, React, and Next.js.",
  photoUrl: "/sample/profile.jpg",
  location: null,
  email: "zakyrizzanzain.dev@gmail.com",
  githubUrl: "https://github.com/zakyrizzanzain",
  linkedinUrl: "https://www.linkedin.com/in/zakyrizzanzain",
  cvIdUrl: "Zaky-Rizzan-Zain-ID.pdf",
  cvEnUrl: "Zaky-Rizzan-Zain-EN.pdf",
};

const zenithContentId = `<h2>Tentang Zenith</h2><p>Saat uang saku masuk di awal bulan, sulit memperkirakan berapa yang masih bisa dibelanjakan setiap hari. Zenith membantu mahasiswa melihat arus kas tanpa harus menyusun lembar kerja sendiri.</p><p>Setiap transaksi dikelompokkan berdasarkan kategori. Ringkasan bulanan memperlihatkan selisih antara pemasukan dan pengeluaran, beserta perubahan dari bulan sebelumnya.</p><h2>Fitur utama</h2><ul><li>Catat pemasukan dan pengeluaran harian dalam rupiah.</li><li>Bandingkan pengeluaran untuk makan, transportasi, dan kebutuhan kuliah.</li><li>Tinjau sisa anggaran sebelum merencanakan pengeluaran berikutnya.</li></ul><h2>Cara kerja</h2><p>Saya menggunakan Next.js dan TypeScript untuk menyatukan formulir transaksi dan tampilan laporan. Data tersimpan di Turso, lalu dikelompokkan berdasarkan tanggal dan kategori.</p><p><a href="https://nextjs.org/docs">Dokumentasi Next.js</a> &nbsp; <a href="https://docs.turso.tech">Dokumentasi Turso</a></p>`;

const zenithContentEn = `<h2>About Zenith</h2><p>When an allowance arrives at the start of the month, it is hard to tell how much can still be spent each day. Zenith helps students see their cash flow without building their own spreadsheet.</p><p>Every transaction is grouped by category. The monthly summary shows the gap between income and spending, along with the change from the previous month.</p><h2>Main features</h2><ul><li>Record daily income and spending in rupiah.</li><li>Compare spending on food, transport, and college needs.</li><li>Review the remaining budget before planning the next expense.</li></ul><h2>How it works</h2><p>I used Next.js and TypeScript to bring the transaction form and the reports together. Data is stored in Turso, then grouped by date and category.</p><p><a href="https://nextjs.org/docs">Next.js documentation</a> &nbsp; <a href="https://docs.turso.tech">Turso documentation</a></p>`;

export const projects: Project[] = [
  {
    id: "khaslana",
    slug: "khaslana",
    title: "Khaslana",
    summaryId: "Marketplace UMKM berbasis lokasi",
    summaryEn: null,
    roleId: "Pengembang web",
    roleEn: null,
    contentId:
      "<h2>Tentang Khaslana</h2><p>Marketplace UMKM berbasis lokasi.</p>",
    contentEn: null,
    coverUrl: "/sample/khaslana.jpg",
    techStack: ["Laravel", "Inertia.js", "React"],
    repoUrl: "https://github.com/zakyrizzanzain/khaslana",
    demoUrl: null,
    startDate: null,
    endDate: null,
    status: "published",
    isFeatured: true,
    sortOrder: 1,
    updatedAt: new Date("2026-12-22T03:00:00Z"),
  },
  {
    id: "zenith",
    slug: "zenith",
    title: "Zenith",
    summaryId: "Analisis arus kas mahasiswa",
    summaryEn: "Cash flow analysis for students",
    roleId: "Pengembang web",
    roleEn: "Web developer",
    contentId: zenithContentId,
    contentEn: zenithContentEn,
    coverUrl: "/sample/zenith.jpg",
    techStack: ["Next.js", "TypeScript", "Turso"],
    repoUrl: "https://github.com/zakyrizzanzain/zenith",
    demoUrl: "https://zenith.vercel.app",
    startDate: "2026-11",
    endDate: "2026-12",
    status: "published",
    isFeatured: true,
    sortOrder: 2,
    updatedAt: new Date("2026-12-28T03:00:00Z"),
  },
  {
    id: "fabis",
    slug: "fabis",
    title: "FABIS",
    summaryId: "Website Fathul Baari Islamic School",
    summaryEn: null,
    roleId: "Pengembang antarmuka",
    roleEn: null,
    contentId:
      "<h2>Tentang FABIS</h2><p>Website Fathul Baari Islamic School.</p>",
    contentEn: null,
    coverUrl: "/sample/fabis.jpg",
    techStack: ["React", "Tailwind CSS"],
    repoUrl: null,
    demoUrl: "https://fabis.example.com",
    startDate: null,
    endDate: null,
    status: "published",
    isFeatured: true,
    sortOrder: 3,
    updatedAt: new Date("2026-12-14T03:00:00Z"),
  },
  {
    id: "ruang-baca",
    slug: "ruang-baca",
    title: "Ruang Baca",
    summaryId: "Katalog buku dan catatan bacaan",
    summaryEn: "Book catalogue and reading notes",
    roleId: "Pengembang web",
    roleEn: "Web developer",
    contentId:
      "<h2>Tentang Ruang Baca</h2><p>Katalog buku dan catatan bacaan.</p>",
    contentEn:
      "<h2>About Ruang Baca</h2><p>Book catalogue and reading notes.</p>",
    coverUrl: "/sample/ruang-baca.jpg",
    techStack: ["Laravel", "MySQL"],
    repoUrl: null,
    demoUrl: null,
    startDate: null,
    endDate: null,
    status: "published",
    isFeatured: true,
    sortOrder: 4,
    updatedAt: new Date("2026-12-06T03:00:00Z"),
  },
  {
    id: "catatan-kampus",
    slug: "catatan-kampus",
    title: "Catatan Kampus",
    summaryId: "",
    summaryEn: null,
    roleId: "",
    roleEn: null,
    contentId: "",
    contentEn: null,
    coverUrl: null,
    techStack: [],
    repoUrl: null,
    demoUrl: null,
    startDate: null,
    endDate: null,
    status: "draft",
    isFeatured: false,
    sortOrder: 5,
    updatedAt: new Date("2026-12-24T03:00:00Z"),
  },
];

export const experiences: Experience[] = [
  {
    id: "ssmm",
    type: "work",
    titleId: "Freelance Full-Stack Web Developer",
    titleEn: "Freelance Full-Stack Web Developer",
    organization: "Share Stories Make Memories",
    descriptionId:
      "Membangun dan mengelola situs web untuk berbagi cerita dan kenangan.",
    descriptionEn: null,
    startDate: "2026-07",
    endDate: "2026-08",
    sortOrder: 1,
  },
  {
    id: "rpl-goes-to-school",
    type: "organization",
    titleId: "Staf Media Visual",
    titleEn: "Visual Media Staff",
    organization: "RPL Goes To School",
    descriptionId: null,
    descriptionEn: null,
    startDate: "2025-01",
    endDate: "2025-12",
    sortOrder: 1,
  },
  {
    id: "upi",
    type: "education",
    titleId: "S1 Rekayasa Perangkat Lunak",
    titleEn: "Bachelor of Software Engineering",
    organization: "Universitas Pendidikan Indonesia",
    descriptionId: null,
    descriptionEn: null,
    startDate: "2024-08",
    endDate: null,
    sortOrder: 1,
  },
];

const group = (
  sortOrder: number,
  nameId: string,
  nameEn: string,
  names: string[],
): SkillGroup => ({
  id: nameEn.toLowerCase().replaceAll(" ", "-"),
  nameId,
  nameEn,
  sortOrder,
  skills: names.map((name, index) => ({
    id: name.toLowerCase().replaceAll(" ", "-"),
    name,
    sortOrder: index + 1,
  })),
});

export const skillGroups: SkillGroup[] = [
  group(1, "Bahasa pemrograman", "Programming languages", [
    "PHP",
    "TypeScript",
    "JavaScript",
    "SQL",
  ]),
  group(2, "Framework", "Frameworks", [
    "Laravel",
    "Inertia.js",
    "React",
    "Next.js",
    "Tailwind CSS",
  ]),
  group(3, "Database", "Databases", ["MySQL", "Turso", "Drizzle ORM"]),
  group(4, "Tools", "Tools", ["Git", "GitHub", "Vercel"]),
];

export const githubSettings: GithubSettings = {
  username: "zakyrizzanzain",
  includeForks: true,
  excludedRepos: ["latihan-laravel", "catatan-kuliah", "eksperimen-api"],
};

const repo = (name: string, language: string, date: string) => ({
  name,
  url: `https://github.com/zakyrizzanzain/${name}`,
  language,
  pushedAt: new Date(`${date}T03:00:00Z`),
});

export const githubSummary: GithubSummary = {
  publicRepos: 38,
  contributions: 1284,
  languages: [
    { name: "TypeScript", percent: 44 },
    { name: "PHP", percent: 28 },
    { name: "JavaScript", percent: 18 },
    { name: null, percent: 10 },
  ],
  recentRepos: [
    repo("zenith", "TypeScript", "2026-12-28"),
    repo("khaslana", "PHP", "2026-12-22"),
    repo("fabis", "JavaScript", "2026-12-14"),
    repo("ruang-baca", "PHP", "2026-12-06"),
  ],
  fetchedAt: new Date("2026-12-28T01:30:00Z"),
};
