import { createEnv } from "@t3-oss/env-nextjs";
import { z } from "zod";

export const env = createEnv({
  /** Variabel khusus server. */
  server: {
    BETTER_AUTH_SECRET:
      process.env.NODE_ENV === "production"
        ? z.string()
        : z.string().optional(),
    GOOGLE_CLIENT_ID: z.string(),
    GOOGLE_CLIENT_SECRET: z.string(),
    // Daftar email admin, dipisahkan dengan koma.
    ADMIN_EMAILS: z.string(),
    DATABASE_URL: z.string().url(),
    // Opsional jika database memakai file lokal.
    TURSO_AUTH_TOKEN: z.string().optional(),
    // Opsional, untuk data GitHub dan unggah file.
    GITHUB_READ_TOKEN: z.string().optional(),
    GITHUB_ASSET_TOKEN: z.string().optional(),
    GITHUB_ASSET_OWNER: z.string().optional(),
    GITHUB_ASSET_REPO: z.string().optional(),
    NODE_ENV: z
      .enum(["development", "test", "production"])
      .default("development"),
  },

  /** Variabel yang dapat diakses browser. */
  client: {
    NEXT_PUBLIC_APP_URL: z.string().url(),
  },

  runtimeEnv: {
    BETTER_AUTH_SECRET: process.env.BETTER_AUTH_SECRET,
    GOOGLE_CLIENT_ID: process.env.GOOGLE_CLIENT_ID,
    GOOGLE_CLIENT_SECRET: process.env.GOOGLE_CLIENT_SECRET,
    ADMIN_EMAILS: process.env.ADMIN_EMAILS,
    DATABASE_URL: process.env.DATABASE_URL,
    TURSO_AUTH_TOKEN: process.env.TURSO_AUTH_TOKEN,
    GITHUB_READ_TOKEN: process.env.GITHUB_READ_TOKEN,
    GITHUB_ASSET_TOKEN: process.env.GITHUB_ASSET_TOKEN,
    GITHUB_ASSET_OWNER: process.env.GITHUB_ASSET_OWNER,
    GITHUB_ASSET_REPO: process.env.GITHUB_ASSET_REPO,
    NODE_ENV: process.env.NODE_ENV,
    NEXT_PUBLIC_APP_URL: process.env.NEXT_PUBLIC_APP_URL,
  },
  /** Melewati validasi jika `SKIP_ENV_VALIDATION` diisi. */
  skipValidation: !!process.env.SKIP_ENV_VALIDATION,
  /** String kosong dianggap belum diisi. */
  emptyStringAsUndefined: true,
});
