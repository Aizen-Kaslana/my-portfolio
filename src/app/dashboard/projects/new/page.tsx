import { type Metadata } from "next";

import { PageHeader } from "@/app/_components/dashboard/page-header";
import { ProjectForm } from "@/app/_components/dashboard/projects/project-form";
import { requireAdmin } from "@/server/better-auth/server";

export const metadata: Metadata = { title: "Tambah project" };

export default async function NewProjectPage() {
  await requireAdmin();

  return (
    <>
      <PageHeader
        title="Tambah project"
        parents={[{ label: "My Project", href: "/dashboard/projects" }]}
      />
      <ProjectForm />
    </>
  );
}
