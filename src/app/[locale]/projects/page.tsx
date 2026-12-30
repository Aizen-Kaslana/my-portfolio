import { type Metadata } from "next";
import { type Locale } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";

import { ProjectList } from "@/app/_components/projects/project-list";
import { pageMetadata } from "@/lib/seo";
import { publicApi } from "@/trpc/public";

type ProjectsPageProps = { params: Promise<{ locale: Locale }> };

export async function generateMetadata({
  params,
}: ProjectsPageProps): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "Projects" });
  return pageMetadata({
    locale,
    path: "/projects",
    title: t("all"),
    description: t("description"),
  });
}

export default async function ProjectsPage({ params }: ProjectsPageProps) {
  const { locale } = await params;
  setRequestLocale(locale);

  return <ProjectList projects={await publicApi.projects()} />;
}
