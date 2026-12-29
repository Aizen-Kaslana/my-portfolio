import { type ExperienceType } from "@/lib/types";

export const experienceTypes: {
  value: ExperienceType;
  label: string;
  titleLabel: string;
  organizationLabel: string;
}[] = [
  {
    value: "work",
    label: "Pekerjaan",
    titleLabel: "Posisi",
    organizationLabel: "Nama perusahaan",
  },
  {
    value: "organization",
    label: "Organisasi",
    titleLabel: "Posisi",
    organizationLabel: "Nama organisasi",
  },
  {
    value: "education",
    label: "Pendidikan",
    titleLabel: "Jurusan",
    organizationLabel: "Nama sekolah atau kampus",
  },
];
