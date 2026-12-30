/** Menjalankan salinan website di `.e2e/` untuk tes browser. */
import { cp, rm } from "node:fs/promises";

import { PORT, testEnv } from "./environment";

const folder = ".e2e";
const copied = [
  "src",
  "public",
  "messages",
  "tests/create-tables.ts",
  "e2e/environment.ts",
  "e2e/prepare-database.ts",
  "next.config.js",
  "postcss.config.js",
  "tsconfig.json",
  "package.json",
];

await rm(folder, { recursive: true, force: true });
for (const path of copied) {
  await cp(path, `${folder}/${path}`, { recursive: true });
}

const run = (...command: string[]) =>
  Bun.spawn([process.execPath, "--no-env-file", ...command], {
    cwd: folder,
    env: { ...process.env, ...testEnv },
    stdio: ["ignore", "inherit", "inherit"],
  });

const steps = [
  ["e2e/prepare-database.ts"],
  ["src/server/db/seed.ts"],
  ["x", "next", "build", "--no-lint"],
];
for (const step of steps) {
  const code = await run(...step).exited;
  if (code !== 0) process.exit(code);
}

process.exit(await run("x", "next", "start", "-p", String(PORT)).exited);
