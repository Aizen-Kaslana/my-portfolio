import { type Metadata } from "next";
import { notFound } from "next/navigation";
import { type Locale } from "next-intl";
import { setRequestLocale } from "next-intl/server";

import { ProjectDetail } from "@/app/_components/projects/project-detail";
import { localize } from "@/lib/format";
import { pageMetadata } from "@/lib/seo";
import { publicApi } from "@/trpc/public";

type ProjectPageProps = { params: Promise<{ locale: Locale; slug: string }> };

export const generateStaticParams = () => [];

export async function generateMetadata({
  params,
}: ProjectPageProps): Promise<Metadata> {
  const { locale, slug } = await params;
  const project = await publicApi.projectBySlug(slug);
  if (!project) return {};

  return pageMetadata({
    locale,
    path: `/projects/${slug}`,
    title: project.title,
    description: localize(locale, project.summaryId, project.summaryEn),
    image: project.coverUrl,
  });
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const { locale, slug } = await params;
  setRequestLocale(locale);

  const project = await publicApi.projectBySlug(slug);
  if (!project) notFound();

  return <ProjectDetail project={project} />;
}
