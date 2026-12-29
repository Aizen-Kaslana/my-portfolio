import { type Metadata } from "next";

import { ProfileForm } from "@/app/_components/dashboard/profile/profile-form";
import { PageHeader } from "@/app/_components/dashboard/page-header";
import { profile } from "@/lib/sample-data";

export const metadata: Metadata = { title: "Profil" };

export default function ProfilePage() {
  return (
    <>
      <PageHeader title="Profil" />
      <ProfileForm profile={profile} />
    </>
  );
}
