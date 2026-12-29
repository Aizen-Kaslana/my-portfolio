import { type Metadata } from "next";

import { ProjectManager } from "@/app/_components/dashboard/projects/project-manager";
import { PageHeader } from "@/app/_components/dashboard/page-header";
import { projects } from "@/lib/sample-data";

export const metadata: Metadata = { title: "My Project" };

export default function MyProjectPage() {
  return (
    <>
      <PageHeader title="My Project" />
      <ProjectManager initial={projects} />
    </>
  );
}
