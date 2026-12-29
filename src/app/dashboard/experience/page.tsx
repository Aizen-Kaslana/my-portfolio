import { type Metadata } from "next";

import { ExperienceManager } from "@/app/_components/dashboard/experience/experience-manager";
import { PageHeader } from "@/app/_components/dashboard/page-header";
import { experiences } from "@/lib/sample-data";

export const metadata: Metadata = { title: "Experience" };

export default function ExperiencePage() {
  return (
    <>
      <PageHeader title="Experience" />
      <ExperienceManager initial={experiences} />
    </>
  );
}
