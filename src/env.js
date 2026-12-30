import { createEnv } from "@t3-oss/env-nextjs";
import { z } from "zod";

export const env = createEnv({
  /**
   * Variabel yang hanya boleh dibaca di server.
   */
  server: {
    BETTER_AUTH_SECRET:
      process.env.NODE_ENV === "production"
        ? z.string()
        : z.string().optional(),
    GOOGLE_CLIENT_ID: z.string(),
    GOOGLE_CLIENT_SECRET: z.string(),
    // Dipisahkan dengan koma. Dibaca lewat `isAdminEmail`.
    ADMIN_EMAILS: z.string(),
    DATABASE_URL: z.string().url(),
    // Tidak diperlukan kalau DATABASE_URL memakai file lokal.
    TURSO_AUTH_TOKEN: z.string().optional(),
    // Boleh kosong: data GitHub atau unggah file tidak aktif, tetapi build tetap jalan.
    GITHUB_READ_TOKEN: z.string().optional(),
    GITHUB_ASSET_TOKEN: z.string().optional(),
    GITHUB_ASSET_OWNER: z.string().optional(),
    GITHUB_ASSET_REPO: z.string().optional(),
    NODE_ENV: z
      .enum(["development", "test", "production"])
      .default("development"),
  },

  /**
   * Variabel yang ikut terkirim ke browser. Wajib berawalan `NEXT_PUBLIC_`.
   */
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
  /**
   * Jalankan `build` atau `dev` dengan `SKIP_ENV_VALIDATION` untuk melewati validasi.
   */
  skipValidation: !!process.env.SKIP_ENV_VALIDATION,
  /**
   * String kosong dianggap belum diisi.
   */
  emptyStringAsUndefined: true,
});
