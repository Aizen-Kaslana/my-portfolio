import { type Metadata } from "next";

import { SkillManager } from "@/app/_components/dashboard/skills/skill-manager";
import { PageHeader } from "@/app/_components/dashboard/page-header";
import { skillGroups } from "@/lib/sample-data";

export const metadata: Metadata = { title: "Skills" };

export default function SkillsPage() {
  return (
    <>
      <PageHeader title="Skills" />
      <SkillManager initial={skillGroups} />
    </>
  );
}
