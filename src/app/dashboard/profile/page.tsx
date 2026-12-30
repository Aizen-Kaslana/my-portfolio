import { type Metadata } from "next";

import { ProfileForm } from "@/app/_components/dashboard/profile/profile-form";
import { PageHeader } from "@/app/_components/dashboard/page-header";
import { requireAdmin } from "@/server/better-auth/server";
import { api } from "@/trpc/server";

export const metadata: Metadata = { title: "Profil" };

export default async function ProfilePage() {
  const [, profile] = await Promise.all([requireAdmin(), api.profile.get()]);

  return (
    <>
      <PageHeader title="Profil" />
      <ProfileForm profile={profile} />
    </>
  );
}
