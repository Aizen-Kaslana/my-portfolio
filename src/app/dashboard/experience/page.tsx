import { type Metadata } from "next";

import { ExperienceManager } from "@/app/_components/dashboard/experience/experience-manager";
import { PageHeader } from "@/app/_components/dashboard/page-header";
import { requireAdmin } from "@/server/better-auth/server";
import { api } from "@/trpc/server";

export const metadata: Metadata = { title: "Experience" };

export default async function ExperiencePage() {
  const [, initial] = await Promise.all([
    requireAdmin(),
    api.experience.list(),
  ]);

  return (
    <>
      <PageHeader title="Experience" />
      <ExperienceManager initial={initial} />
    </>
  );
}
