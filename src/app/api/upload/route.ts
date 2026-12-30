import { type NextRequest, NextResponse } from "next/server";

import { MAX_UPLOAD_BYTES, uploadKinds, type UploadKind } from "@/lib/assets";
import { formatFileDate } from "@/lib/format";
import { isStorageConfigured, saveAsset } from "@/lib/github-storage";
import { LIMITS } from "@/lib/limits";
import { toSlug } from "@/lib/project-rules";
import { auth } from "@/server/better-auth";
import { isAdminEmail } from "@/server/better-auth/admin";

/** Toleransi ukuran untuk data form selain isi file. */
const FORM_OVERHEAD = 10 * 1024;

const fail = (message: string, status: number) =>
  NextResponse.json({ message }, { status });

/** Mengenali jenis file dari isinya. */
const detectExtension = (data: Buffer) => {
  if (data.subarray(0, 3).equals(Buffer.from([0xff, 0xd8, 0xff]))) return "jpg";
  if (data.subarray(0, 8).equals(Buffer.from("89504e470d0a1a0a", "hex")))
    return "png";
  if (
    data.toString("latin1", 0, 4) === "RIFF" &&
    data.toString("latin1", 8, 12) === "WEBP"
  )
    return "webp";
  if (data.toString("latin1", 0, 5) === "%PDF-") return "pdf";
  return null;
};

type FileInfo = { extension: string; name: string; project: string };

/** Menentukan lokasi file di repo aset, contoh: `project/zenith/2026-12-30-1a2b3c4d.jpg`. */
const toPath = (kind: UploadKind, { extension, name, project }: FileInfo) => {
  const { folder } = uploadKinds[kind];
  const id = `${formatFileDate(new Date())}-${crypto.randomUUID().slice(0, 8)}`;
  if (kind === "cover") return `${folder}/${project}/${id}.${extension}`;
  if (kind === "photo") return `${folder}/${id}.${extension}`;
  // Mempertahankan nama asli file CV.
  const safeName = name
    .replace(/\.pdf$/i, "")
    .replace(/[^a-zA-Z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 80);
  return `${folder}/${id}/${safeName || "CV"}.pdf`;
};

export async function POST(request: NextRequest) {
  const session = await auth.api.getSession({ headers: request.headers });
  if (!session) return fail("Sesi sudah berakhir. Masuk lagi.", 401);
  if (!isAdminEmail(session.user.email))
    return fail("Akun ini tidak terdaftar sebagai admin.", 403);

  const tooLarge = "Ukuran file maksimal 4 MB.";
  const length = Number(request.headers.get("content-length"));
  if (length > MAX_UPLOAD_BYTES + FORM_OVERHEAD) return fail(tooLarge, 413);

  const form = await request.formData().catch(() => null);
  const kind = form?.get("kind");
  const file = form?.get("file");
  const project = form?.get("project");
  if (typeof kind !== "string" || !Object.hasOwn(uploadKinds, kind))
    return fail("Jenis unggahan tidak dikenal.", 400);
  if (!(file instanceof File)) return fail("File belum dipilih.", 400);
  if (file.size > MAX_UPLOAD_BYTES) return fail(tooLarge, 413);
  const projectName = typeof project === "string" ? project.trim() : "";
  if (kind === "cover" && !projectName)
    return fail("Isi judul project dulu sebelum mengunggah sampul.", 400);

  const data = Buffer.from(await file.arrayBuffer());
  const extension = detectExtension(data);
  if (kind === "cv" ? extension !== "pdf" : !extension || extension === "pdf")
    return fail(
      kind === "cv"
        ? "CV harus berupa file PDF."
        : "Gambar harus berupa JPG, PNG, atau WebP.",
      415,
    );

  if (!isStorageConfigured)
    return fail("Repo aset belum diatur. Isi GITHUB_ASSET_* di .env.", 503);

  try {
    const path = toPath(kind as UploadKind, {
      extension: extension!,
      name: file.name,
      project: toSlug(projectName.slice(0, LIMITS.title)),
    });
    return NextResponse.json({ url: await saveAsset(path, data) });
  } catch (error) {
    console.error(
      "Unggah gagal:",
      error instanceof Error ? error.message : error,
    );
    return fail("File gagal disimpan ke repo aset. Coba lagi.", 502);
  }
}
