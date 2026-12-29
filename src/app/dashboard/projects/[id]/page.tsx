import { type Metadata } from "next";
import { notFound } from "next/navigation";

import { PageHeader } from "@/app/_components/dashboard/page-header";
import { ProjectForm } from "@/app/_components/dashboard/projects/project-form";
import { projects } from "@/lib/sample-data";

export const metadata: Metadata = { title: "Ubah project" };

type EditProjectPageProps = { params: Promise<{ id: string }> };

export default async function EditProjectPage({
  params,
}: EditProjectPageProps) {
  const { id } = await params;
  const project = projects.find((item) => item.id === id);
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
