import { type Metadata } from "next";

import { SkillManager } from "@/app/_components/dashboard/skills/skill-manager";
import { PageHeader } from "@/app/_components/dashboard/page-header";
import { requireAdmin } from "@/server/better-auth/server";
import { api } from "@/trpc/server";

export const metadata: Metadata = { title: "Skills" };

export default async function SkillsPage() {
  const [, initial] = await Promise.all([requireAdmin(), api.skill.list()]);

  return (
    <>
      <PageHeader title="Skills" />
      <SkillManager initial={initial} />
    </>
  );
}
