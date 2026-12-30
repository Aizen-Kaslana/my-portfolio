import { type Profile } from "@/lib/types";

/** Isian form. Teks kosong tetap berupa string, supaya cocok dengan input. */
export type ProfileFormValues = {
  [Key in keyof Profile]: Key extends "photoUrl" | "cvIdUrl" | "cvEnUrl"
    ? string | null
    : string;
};

export type ProfilePanelProps = {
  values: ProfileFormValues;
  onChange: (change: Partial<ProfileFormValues>) => void;
};

export const toProfileValues = (profile: Profile): ProfileFormValues => ({
  name: profile.name,
  headlineId: profile.headlineId,
  headlineEn: profile.headlineEn ?? "",
  summaryId: profile.summaryId,
  summaryEn: profile.summaryEn ?? "",
  photoUrl: profile.photoUrl,
  email: profile.email,
  githubUrl: profile.githubUrl ?? "",
  linkedinUrl: profile.linkedinUrl ?? "",
  cvIdUrl: profile.cvIdUrl,
  cvEnUrl: profile.cvEnUrl,
});
