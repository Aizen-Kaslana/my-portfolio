/** Jumlah maksimum panggilan API dalam satu permintaan. */
export const MAX_BATCH_SIZE = 10;

/** Batas jumlah karakter untuk setiap input. */
export const LIMITS = {
  title: 100,
  projectSummary: 160,
  role: 100,
  name: 100,
  headline: 100,
  profileSummary: 1000,
  experienceTitle: 120,
  organization: 120,
  experienceDescription: 1000,
} as const;
