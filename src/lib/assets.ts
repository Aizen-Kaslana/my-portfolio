/** Aturan jenis dan ukuran file unggahan. */

export const MAX_UPLOAD_BYTES = 4 * 1024 * 1024;

export const uploadKinds = {
  cover: { folder: "project", accept: "image/jpeg,image/png,image/webp" },
  photo: { folder: "profile", accept: "image/jpeg,image/png,image/webp" },
  cv: { folder: "cv", accept: "application/pdf" },
} as const;

export type UploadKind = keyof typeof uploadKinds;

export const ASSET_CDN = "https://cdn.jsdelivr.net/gh/";

/** Memeriksa apakah URL berasal dari repo aset. Folder `covers` dipakai file lama. */
export const isAssetUrl = (url: string) =>
  /^https:\/\/cdn\.jsdelivr\.net\/gh\/[\w.-]+\/[\w.-]+@[0-9a-f]{40}\/(project|covers|profile|cv)\/[\w./-]+$/.test(
    url,
  ) && !url.includes("..");

export const isImageUrl = (url: string) =>
  isAssetUrl(url) || /^\/sample\/[\w-]+\.jpg$/.test(url);

export const getFileName = (url: string) => url.split("/").pop() ?? url;
