import { type NextRequest, NextResponse } from "next/server";

import { MAX_UPLOAD_BYTES, uploadKinds, type UploadKind } from "@/lib/assets";
import { isStorageConfigured, saveAsset } from "@/lib/github-storage";
import { auth } from "@/server/better-auth";
import { isAdminEmail } from "@/server/better-auth/admin";

/** Tambahan untuk pembungkus form di luar isi filenya. */
const FORM_OVERHEAD = 10 * 1024;

const fail = (message: string, status: number) =>
  NextResponse.json({ message }, { status });

/** Jenis file dibaca dari isinya, karena nama dan tipe dari browser bisa dipalsukan. */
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

const toPath = (kind: UploadKind, extension: string, name: string) => {
  const { folder } = uploadKinds[kind];
  const id = crypto.randomUUID();
  if (kind !== "cv") return `${folder}/${id}.${extension}`;
  // Nama asli CV dipertahankan, karena dilihat admin di dashboard.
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
  if (typeof kind !== "string" || !Object.hasOwn(uploadKinds, kind))
    return fail("Jenis unggahan tidak dikenal.", 400);
  if (!(file instanceof File)) return fail("File belum dipilih.", 400);
  if (file.size > MAX_UPLOAD_BYTES) return fail(tooLarge, 413);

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
    const path = toPath(kind as UploadKind, extension!, file.name);
    return NextResponse.json({ url: await saveAsset(path, data) });
  } catch (error) {
    console.error(
      "Unggah gagal:",
      error instanceof Error ? error.message : error,
    );
    return fail("File gagal disimpan ke repo aset. Coba lagi.", 502);
  }
}
