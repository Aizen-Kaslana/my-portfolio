import { db } from "./index";
import {
  experience,
  githubSettings,
  profile,
  project,
  skill,
  skillGroup,
} from "./schema";

/** Isi awal (PRD bagian 8). Tabel yang sudah berisi tidak disentuh. Jalankan dengan `bun run db:seed`. */

const zenithContentId = `<h2>Tentang Zenith</h2><p>Saat uang saku masuk di awal bulan, sulit memperkirakan berapa yang masih bisa dibelanjakan setiap hari. Zenith membantu mahasiswa melihat arus kas tanpa harus menyusun lembar kerja sendiri.</p><p>Setiap transaksi dikelompokkan berdasarkan kategori. Ringkasan bulanan memperlihatkan selisih antara pemasukan dan pengeluaran, beserta perubahan dari bulan sebelumnya.</p><h2>Fitur utama</h2><ul><li>Catat pemasukan dan pengeluaran harian dalam rupiah.</li><li>Bandingkan pengeluaran untuk makan, transportasi, dan kebutuhan kuliah.</li><li>Tinjau sisa anggaran sebelum merencanakan pengeluaran berikutnya.</li></ul><h2>Cara kerja</h2><p>Saya menggunakan Next.js dan TypeScript untuk menyatukan formulir transaksi dan tampilan laporan. Data tersimpan di Turso, lalu dikelompokkan berdasarkan tanggal dan kategori.</p><p><a href="https://nextjs.org/docs">Dokumentasi Next.js</a> &nbsp; <a href="https://docs.turso.tech">Dokumentasi Turso</a></p>`;

const zenithContentEn = `<h2>About Zenith</h2><p>When an allowance arrives at the start of the month, it is hard to tell how much can still be spent each day. Zenith helps students see their cash flow without building their own spreadsheet.</p><p>Every transaction is grouped by category. The monthly summary shows the gap between income and spending, along with the change from the previous month.</p><h2>Main features</h2><ul><li>Record daily income and spending in rupiah.</li><li>Compare spending on food, transport, and college needs.</li><li>Review the remaining budget before planning the next expense.</li></ul><h2>How it works</h2><p>I used Next.js and TypeScript to bring the transaction form and the reports together. Data is stored in Turso, then grouped by date and category.</p><p><a href="https://nextjs.org/docs">Next.js documentation</a> &nbsp; <a href="https://docs.turso.tech">Turso documentation</a></p>`;

const seedProfile: typeof profile.$inferInsert = {
  name: "Zaky Rizzan Zain",
  headlineId: "Full-Stack Web Developer",
  headlineEn: "Full-Stack Web Developer",
  summaryId:
    "Mahasiswa Rekayasa Perangkat Lunak UPI yang membangun aplikasi web dengan Laravel, React, dan Next.js.",
  summaryEn:
    "Software Engineering student at UPI who builds web applications with Laravel, React, and Next.js.",
  photoUrl: "/sample/profile.jpg",
  email: "zakyrizzanzain.dev@gmail.com",
  githubUrl: "https://github.com/Aizen-Khaslana",
  linkedinUrl: "https://www.linkedin.com/in/zakyrizzanzain",
};

const seedProjects: (typeof project.$inferInsert)[] = [
  {
    slug: "khaslana",
    title: "Khaslana",
    summaryId: "Marketplace UMKM berbasis lokasi",
    roleId: "Pengembang web",
    contentId:
      "<h2>Tentang Khaslana</h2><p>Marketplace UMKM berbasis lokasi.</p>",
    coverUrl: "/sample/khaslana.jpg",
    techStack: ["Laravel", "Inertia.js", "React"],
    status: "published",
    isFeatured: true,
    sortOrder: 1,
  },
  {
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
    startDate: "2026-11",
    endDate: "2026-12",
    status: "published",
    isFeatured: true,
    sortOrder: 2,
  },
  {
    slug: "fabis",
    title: "FABIS",
    summaryId: "Website Fathul Baari Islamic School",
    roleId: "Pengembang antarmuka",
    contentId:
      "<h2>Tentang FABIS</h2><p>Website Fathul Baari Islamic School.</p>",
    coverUrl: "/sample/fabis.jpg",
    techStack: ["React", "Tailwind CSS"],
    repoUrl: "https://github.com/Aizen-Khaslana/fabis",
    status: "published",
    isFeatured: true,
    sortOrder: 3,
  },
];

const seedExperiences: (typeof experience.$inferInsert)[] = [
  {
    type: "work",
    titleId: "Freelance Full-Stack Web Developer",
    titleEn: "Freelance Full-Stack Web Developer",
    organization: "Share Stories Make Memories",
    descriptionId:
      "Membangun dan mengelola situs web untuk berbagi cerita dan kenangan.",
    startDate: "2026-07",
    endDate: "2026-08",
    sortOrder: 1,
  },
  {
    type: "organization",
    titleId: "Staf Media Visual",
    titleEn: "Visual Media Staff",
    organization: "RPL Goes To School",
    startDate: "2025-01",
    endDate: "2025-12",
    sortOrder: 2,
  },
  {
    type: "education",
    titleId: "S1 Rekayasa Perangkat Lunak",
    titleEn: "Bachelor of Software Engineering",
    organization: "Universitas Pendidikan Indonesia",
    startDate: "2024-08",
    sortOrder: 3,
  },
];

const seedSkills = [
  {
    nameId: "Bahasa pemrograman",
    nameEn: "Programming languages",
    skills: ["PHP", "TypeScript", "JavaScript", "SQL"],
  },
  {
    nameId: "Framework",
    nameEn: "Frameworks",
    skills: ["Laravel", "Inertia.js", "React", "Next.js", "Tailwind CSS"],
  },
  {
    nameId: "Database",
    nameEn: "Databases",
    skills: ["MySQL", "Turso", "Drizzle ORM"],
  },
  { nameId: "Tools", nameEn: "Tools", skills: ["Git", "GitHub", "Vercel"] },
];

const seedGithubSettings: typeof githubSettings.$inferInsert = {
  username: "Aizen-Khaslana",
  includeForks: true,
  excludedRepos: [],
};

const report = (table: string, inserted: number) =>
  console.log(
    `${table}: ${inserted > 0 ? `${inserted} baris ditambahkan` : "sudah berisi, dilewati"}`,
  );

await db.transaction(async (tx) => {
  const profiles = (await tx.$count(profile)) === 0 ? [seedProfile] : [];
  if (profiles.length > 0) await tx.insert(profile).values(profiles);
  report("profile", profiles.length);

  const projects = (await tx.$count(project)) === 0 ? seedProjects : [];
  if (projects.length > 0) await tx.insert(project).values(projects);
  report("project", projects.length);

  const experiences =
    (await tx.$count(experience)) === 0 ? seedExperiences : [];
  if (experiences.length > 0) await tx.insert(experience).values(experiences);
  report("experience", experiences.length);

  const groups = (await tx.$count(skillGroup)) === 0 ? seedSkills : [];
  for (const [index, { skills, ...group }] of groups.entries()) {
    const groupId = crypto.randomUUID();
    await tx
      .insert(skillGroup)
      .values({ id: groupId, ...group, sortOrder: index + 1 });
    await tx
      .insert(skill)
      .values(skills.map((name, i) => ({ groupId, name, sortOrder: i + 1 })));
  }
  report("skill_group", groups.length);

  const settings =
    (await tx.$count(githubSettings)) === 0 ? [seedGithubSettings] : [];
  if (settings.length > 0) await tx.insert(githubSettings).values(settings);
  report("github_settings", settings.length);
});

process.exit(0);
