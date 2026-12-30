import { z } from "zod";

import { isAssetUrl, isImageUrl } from "./assets";
import { LIMITS } from "./limits";
import { isHttpsUrl } from "./project-rules";

const text = (label: string, max: number) =>
  z.string().trim().max(max, `${label} maksimal ${max} karakter.`);
const requiredText = (label: string, max: number) =>
  text(label, max).min(1, `${label} wajib diisi.`);
/** Isian kosong disimpan sebagai `null`, supaya teks Indonesia menjadi cadangan. */
const optionalText = (label: string, max: number) =>
  text(label, max)
    .nullable()
    .transform((value) => (value === "" ? null : value));

const optionalLink = (label: string) =>
  optionalText(label, 500).refine(
    (value) => value === null || isHttpsUrl(value),
    `${label} harus diawali https://`,
  );

const month = z
  .string()
  .regex(/^\d{4}-(0[1-9]|1[0-2])$/, "Bulan tidak dikenali.");
const imageUrl = z
  .string()
  .refine(isImageUrl, "Alamat gambar tidak dikenali.")
  .nullable();
const cvUrl = z
  .string()
  .refine(isAssetUrl, "Alamat CV tidak dikenali.")
  .nullable();

const isPeriodValid = (value: {
  startDate: string | null;
  endDate: string | null;
}) => !value.endDate || !value.startDate || value.startDate <= value.endDate;
const periodError = {
  message: "Bulan Selesai tidak boleh sebelum bulan Mulai.",
  path: ["endDate"],
};
const hasStart = (value: {
  startDate: string | null;
  endDate: string | null;
}) => !value.endDate || !!value.startDate;
const startError = {
  message: "Isi bulan Mulai dulu kalau bulan Selesai diisi.",
  path: ["startDate"],
};

export const idInput = z.object({ id: z.string().min(1) });
export const reorderInput = z.object({
  ids: z.array(z.string().min(1)).max(500),
});

export const projectInput = z
  .object({
    title: requiredText("Judul project", LIMITS.title),
    summaryId: text("Ringkasan", LIMITS.projectSummary),
    summaryEn: optionalText("Ringkasan Inggris", LIMITS.projectSummary),
    roleId: text("Peran", LIMITS.role),
    roleEn: optionalText("Peran Inggris", LIMITS.role),
    contentId: text("Deskripsi project", 50_000),
    contentEn: optionalText("Deskripsi project Inggris", 50_000),
    coverUrl: imageUrl,
    techStack: z
      .array(requiredText("Nama teknologi", 40))
      .max(20, "Teknologi maksimal 20."),
    repoUrl: optionalLink("Link repo"),
    demoUrl: optionalLink("Link demo"),
    startDate: month.nullable(),
    endDate: month.nullable(),
    status: z.enum(["draft", "published"]),
  })
  .refine(hasStart, startError)
  .refine(isPeriodValid, periodError);

export const experienceInput = z
  .object({
    type: z.enum(["work", "organization", "education"]),
    titleId: requiredText("Posisi atau jurusan", LIMITS.experienceTitle),
    titleEn: optionalText(
      "Posisi atau jurusan Inggris",
      LIMITS.experienceTitle,
    ),
    organization: requiredText("Nama tempat", LIMITS.organization),
    descriptionId: optionalText("Deskripsi", LIMITS.experienceDescription),
    descriptionEn: optionalText(
      "Deskripsi Inggris",
      LIMITS.experienceDescription,
    ),
    startDate: month,
    endDate: month.nullable(),
  })
  .refine(isPeriodValid, periodError);

export const skillGroupInput = z.object({
  nameId: requiredText("Nama grup", 60),
  nameEn: optionalText("Nama grup Inggris", 60),
});

export const skillInput = z.object({
  groupId: z.string().min(1),
  name: requiredText("Nama keahlian", 40),
});

export const profileInput = z.object({
  name: requiredText("Nama lengkap", LIMITS.name),
  headlineId: requiredText("Profesi", LIMITS.headline),
  headlineEn: optionalText("Profesi Inggris", LIMITS.headline),
  summaryId: requiredText("Ringkasan", LIMITS.profileSummary),
  summaryEn: optionalText("Ringkasan Inggris", LIMITS.profileSummary),
  photoUrl: imageUrl,
  email: z.string().trim().email("Email tidak valid."),
  githubUrl: optionalLink("Link GitHub"),
  linkedinUrl: optionalLink("Link LinkedIn"),
  cvIdUrl: cvUrl,
  cvEnUrl: cvUrl,
});

export const githubSettingsInput = z.object({
  username: z
    .string()
    .trim()
    .regex(
      /^[a-z\d](?:[a-z\d]|-(?=[a-z\d])){0,38}$/i,
      "Nama pengguna GitHub tidak valid.",
    ),
  includeForks: z.boolean(),
  excludedRepos: z.array(z.string().min(1).max(100)).max(500),
});
