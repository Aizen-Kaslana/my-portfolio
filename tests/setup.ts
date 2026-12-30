/**
 * Dijalankan sebelum semua tes. Semua variabel ditimpa dengan nilai palsu, jadi tes tidak pernah
 * menyentuh database, akun Google, atau repo aset yang asli.
 */
import { mock } from "bun:test";
import { mkdtempSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { pathToFileURL } from "node:url";

const folder = mkdtempSync(join(tmpdir(), "portfolio-test-"));

Object.assign(process.env, {
  NODE_ENV: "test",
  NEXT_PUBLIC_APP_URL: "http://localhost:3000",
  DATABASE_URL: pathToFileURL(join(folder, "test.db")).href,
  TURSO_AUTH_TOKEN: "",
  BETTER_AUTH_SECRET: "rahasia-khusus-tes-bukan-untuk-produksi",
  GOOGLE_CLIENT_ID: "tes",
  GOOGLE_CLIENT_SECRET: "tes",
  ADMIN_EMAILS: "admin@contoh.test, Kedua@Contoh.test",
  GITHUB_READ_TOKEN: "tes",
  GITHUB_ASSET_TOKEN: "tes",
  GITHUB_ASSET_OWNER: "pemilik",
  GITHUB_ASSET_REPO: "aset",
});

// Penanda milik Next.js yang tidak bisa jalan di luar Next.js.
void mock.module("server-only", () => ({}));
void mock.module("next/cache", () => ({
  revalidateTag: mock(),
  unstable_cache: (load: unknown) => load,
}));

// Tes yang butuh jaringan harus memasang tiruannya sendiri.
globalThis.fetch = Object.assign(
  async () => {
    throw new Error("Tes tidak boleh memakai jaringan.");
  },
  { preconnect: () => undefined },
);
