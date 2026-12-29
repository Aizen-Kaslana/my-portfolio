import { type Metadata } from "next";
import { notFound } from "next/navigation";
import { type Locale } from "next-intl";
import { setRequestLocale } from "next-intl/server";

import { ProjectDetail } from "@/app/_components/projects/project-detail";
import { localize } from "@/lib/format";
import { getPublishedProjects } from "@/lib/project-rules";
import { projects } from "@/lib/sample-data";

type ProjectPageProps = { params: Promise<{ locale: Locale; slug: string }> };

const findProject = (slug: string) =>
  getPublishedProjects(projects).find((project) => project.slug === slug);

export const generateStaticParams = () =>
  getPublishedProjects(projects).map(({ slug }) => ({ slug }));

export async function generateMetadata({
  params,
}: ProjectPageProps): Promise<Metadata> {
  const { locale, slug } = await params;
  const project = findProject(slug);
  if (!project) return {};

  return {
    title: project.title,
    description: localize(locale, project.summaryId, project.summaryEn),
    ...(project.coverUrl && { openGraph: { images: [project.coverUrl] } }),
  };
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const { locale, slug } = await params;
  setRequestLocale(locale);

  const project = findProject(slug);
  if (!project) notFound();

  return <ProjectDetail project={project} />;
}
