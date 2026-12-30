import "server-only";

import { env } from "@/env";
import { ASSET_CDN } from "./assets";

const { GITHUB_ASSET_TOKEN, GITHUB_ASSET_OWNER, GITHUB_ASSET_REPO } = env;

export const isStorageConfigured = Boolean(
  GITHUB_ASSET_TOKEN && GITHUB_ASSET_OWNER && GITHUB_ASSET_REPO,
);

/** Mengunggah file ke repo aset dan mengembalikan URL-nya. */
export const saveAsset = async (path: string, data: Buffer) => {
  const repo = `${GITHUB_ASSET_OWNER}/${GITHUB_ASSET_REPO}`;
  const response = await fetch(
    `https://api.github.com/repos/${repo}/contents/${path}`,
    {
      method: "PUT",
      headers: {
        Accept: "application/vnd.github+json",
        Authorization: `Bearer ${GITHUB_ASSET_TOKEN}`,
        "User-Agent": "portfolio-website",
      },
      body: JSON.stringify({
        message: `Tambah ${path}`,
        content: data.toString("base64"),
      }),
      signal: AbortSignal.timeout(30_000),
    },
  );
  if (!response.ok) {
    throw new Error(`Repo aset menolak file (status ${response.status}).`);
  }

  const { commit } = (await response.json()) as { commit: { sha: string } };
  // Memakai hash commit agar URL tidak terkena cache lama.
  return `${ASSET_CDN}${repo}@${commit.sha}/${path}`;
};
