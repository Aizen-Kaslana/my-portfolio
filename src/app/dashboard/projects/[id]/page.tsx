import { type Metadata } from "next";
import { notFound } from "next/navigation";

import { PageHeader } from "@/app/_components/dashboard/page-header";
import { ProjectForm } from "@/app/_components/dashboard/projects/project-form";
import { requireAdmin } from "@/server/better-auth/server";
import { api } from "@/trpc/server";

export const metadata: Metadata = { title: "Ubah project" };

type EditProjectPageProps = { params: Promise<{ id: string }> };

export default async function EditProjectPage({
  params,
}: EditProjectPageProps) {
  await requireAdmin();
  const { id } = await params;
  const project = await api.project.byId({ id });
  if (!project) notFound();

  return (
    <>
      <PageHeader
        title="Ubah project"
        parents={[{ label: "My Project", href: "/dashboard/projects" }]}
      />
      <ProjectForm project={project} />
    </>
  );
}
