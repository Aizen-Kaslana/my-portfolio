export const PORT = 3200;
export const BASE_URL = `http://localhost:${PORT}`;

/** Token sesi admin untuk tes. */
export const SESSION_TOKEN = "sesi-admin-khusus-tes-browser";

/** Variabel palsu untuk tes browser. */
export const testEnv = {
  NEXT_TELEMETRY_DISABLED: "1",
  NEXT_PUBLIC_APP_URL: BASE_URL,
  DATABASE_URL: "file:./e2e.db",
  TURSO_AUTH_TOKEN: "",
  BETTER_AUTH_SECRET: "rahasia-khusus-tes-bukan-untuk-produksi",
  GOOGLE_CLIENT_ID: "tes",
  GOOGLE_CLIENT_SECRET: "tes",
  ADMIN_EMAILS: "admin@contoh.test",
  GITHUB_READ_TOKEN: "",
  GITHUB_ASSET_TOKEN: "",
  GITHUB_ASSET_OWNER: "",
  GITHUB_ASSET_REPO: "",
};
