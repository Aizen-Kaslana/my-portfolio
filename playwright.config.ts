import { defineConfig } from "@playwright/test";

import { BASE_URL } from "./e2e/environment";

/** Konfigurasi tes browser dengan Google Chrome. */
export default defineConfig({
  testDir: "./e2e",
  outputDir: "./.e2e-results",
  forbidOnly: !!process.env.CI,
  // Dijalankan bergantian karena memakai satu database.
  workers: 1,
  reporter: "list",
  use: {
    baseURL: BASE_URL,
    channel: "chrome",
    reducedMotion: "reduce",
    screenshot: "only-on-failure",
  },
  webServer: {
    command: "bun --no-env-file e2e/server.ts",
    url: BASE_URL,
    timeout: 300_000,
  },
});
