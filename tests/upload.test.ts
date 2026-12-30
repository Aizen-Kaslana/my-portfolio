import { beforeAll, expect, test } from "bun:test";
import { NextRequest } from "next/server";

import { POST } from "@/app/api/upload/route";
import { isAssetUrl, MAX_UPLOAD_BYTES } from "@/lib/assets";
import { ADMIN, mockFetch, resetDatabase, signIn, STRANGER } from "./helpers";

const jpg = Buffer.from([0xff, 0xd8, 0xff, 0xe0, 0, 0]);
const pdf = Buffer.from("%PDF-1.4");
let admin: Headers;

const upload = async (
  headers: Headers,
  kind: string,
  data: Buffer,
  name = "a.jpg",
  project = "",
) => {
  const body = new FormData();
  body.set("kind", kind);
  body.set("file", new File([new Uint8Array(data)], name));
  body.set("project", project);
  const response = await POST(
    new NextRequest("http://localhost:3000/api/upload", {
      method: "POST",
      headers,
      body,
    }),
  );
  const { url } = (await response.json()) as { url?: string };
  return { status: response.status, url };
};

beforeAll(async () => {
  await resetDatabase();
  admin = await signIn(ADMIN);
});

test("hanya admin yang bisa mengunggah", async () => {
  expect((await upload(new Headers(), "photo", jpg)).status).toBe(401);
  const stranger = await signIn(STRANGER);
  expect((await upload(stranger, "photo", jpg)).status).toBe(403);
});

test("jenis file dibaca dari isinya", async () => {
  const svg = Buffer.from("<svg onload=alert(1)>");
  expect((await upload(admin, "photo", svg, "a.jpg")).status).toBe(415);
  expect((await upload(admin, "cover", pdf, "a.jpg", "A")).status).toBe(415);
  expect((await upload(admin, "cv", jpg, "a.pdf")).status).toBe(415);
});

test("folder tujuan hanya dari daftar tetap", async () => {
  for (const kind of ["../rahasia", "__proto__", "constructor", ""])
    expect((await upload(admin, kind, jpg)).status).toBe(400);
});

test("file di atas 4 MB ditolak", async () => {
  const large = Buffer.concat([jpg, Buffer.alloc(MAX_UPLOAD_BYTES)]);
  expect((await upload(admin, "photo", large)).status).toBe(413);
});

test("file yang sah disimpan ke repo aset dengan nama aman", async () => {
  const sha = "a".repeat(40);
  const fetchMock = mockFetch(() => Response.json({ commit: { sha } }));
  const { status, url } = await upload(
    admin,
    "cv",
    pdf,
    "../../CV Zaky (2).pdf",
  );
  expect(status).toBe(200);
  expect(url).toMatch(/@a{40}\/cv\/[\w-]+\/CV-Zaky-2\.pdf$/);
  expect(isAssetUrl(url!)).toBe(true);
  expect(fetchMock.mock.calls[0]?.[0]).toStartWith(
    "https://api.github.com/repos/pemilik/aset/contents/cv/",
  );
});

test("gambar dipisah per folder dengan nama berawalan tanggal", async () => {
  const sha = "a".repeat(40);
  mockFetch(() => Response.json({ commit: { sha } }));

  const photo = await upload(admin, "photo", jpg);
  expect(photo.url).toMatch(
    /@a{40}\/profile\/\d{4}-\d\d-\d\d-[0-9a-f]{8}\.jpg$/,
  );
  expect(isAssetUrl(photo.url!)).toBe(true);

  const cover = await upload(admin, "cover", jpg, "a.jpg", "Zenith Café 2");
  expect(cover.url).toMatch(
    /@a{40}\/project\/zenith-cafe-2\/\d{4}-\d\d-\d\d-[0-9a-f]{8}\.jpg$/,
  );
  expect(isAssetUrl(cover.url!)).toBe(true);
});

test("nama project tidak bisa keluar dari foldernya", async () => {
  const sha = "a".repeat(40);
  mockFetch(() => Response.json({ commit: { sha } }));
  const { url } = await upload(admin, "cover", jpg, "a.jpg", "../../src/app");
  expect(url).toMatch(/@a{40}\/project\/src-app\/[\w-]+\.jpg$/);
});

test("sampul tanpa judul project ditolak", async () => {
  expect((await upload(admin, "cover", jpg, "a.jpg", "  ")).status).toBe(400);
});

test("alamat file lama tetap dikenali", () => {
  const base = `https://cdn.jsdelivr.net/gh/a/b@${"a".repeat(40)}`;
  for (const path of ["covers/x.jpg", "profile/x.jpg", "cv/x/CV.pdf"])
    expect(isAssetUrl(`${base}/${path}`)).toBe(true);
  expect(isAssetUrl(`${base}/src/x.jpg`)).toBe(false);
});
