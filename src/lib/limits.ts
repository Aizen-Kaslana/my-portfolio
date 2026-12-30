/** Panggilan API terbanyak dalam satu permintaan, supaya tidak bisa dipakai membanjiri database. */
export const MAX_BATCH_SIZE = 10;

/** Batas jumlah karakter, dipakai pemeriksaan di server dan penghitung di form. */
export const LIMITS = {
  title: 100,
  projectSummary: 160,
  role: 100,
  name: 100,
  headline: 100,
  profileSummary: 500,
  experienceTitle: 120,
  organization: 120,
  experienceDescription: 1000,
} as const;
