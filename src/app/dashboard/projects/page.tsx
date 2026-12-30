import { type Metadata } from "next";

import { ProjectManager } from "@/app/_components/dashboard/projects/project-manager";
import { PageHeader } from "@/app/_components/dashboard/page-header";
import { requireAdmin } from "@/server/better-auth/server";
import { api } from "@/trpc/server";

export const metadata: Metadata = { title: "My Project" };

export default async function MyProjectPage() {
  await requireAdmin();

  return (
    <>
      <PageHeader title="My Project" />
      <ProjectManager initial={await api.project.listAll()} />
    </>
  );
}
