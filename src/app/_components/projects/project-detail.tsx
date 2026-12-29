import { useLocale, useTranslations } from "next-intl";

import { BackLink } from "@/components/back-link";
import { ProjectCover } from "@/components/project-cover";
import { localize } from "@/lib/format";
import { type Project } from "@/lib/types";
import { ProjectInfo } from "./project-info";

export function ProjectDetail({ project }: { project: Project }) {
  const t = useTranslations("Projects");
  const locale = useLocale();

  return (
    <article className="container-page pt-10 pb-20 lg:pt-16">
      <BackLink href="/projects">{t("backAll")}</BackLink>
      <h1 className="md:text-display mt-4 text-[2.5rem] leading-11 font-bold tracking-tight md:leading-16">
        {project.title}
      </h1>
      <p className="text-body text-muted-foreground mt-2.5">
        {localize(locale, project.summaryId, project.summaryEn)}
      </p>
      {project.coverUrl && (
        <ProjectCover
          src={project.coverUrl}
          priority
          sizes="(width >= 1168px) 1120px, 100vw"
          className="mt-6 aspect-[1120/488] rounded-xl"
        />
      )}
      <div className="mt-10 grid gap-10 lg:mt-16 lg:grid-cols-[minmax(0,1fr)_18.75rem] lg:gap-x-36">
        <ProjectInfo project={project} />
        {/* HTML disaring di server sebelum disimpan, mulai tahap 3 (PRD bagian 10). */}
        <div
          className="rich-content text-body text-muted-foreground max-w-2xl lg:order-first"
          dangerouslySetInnerHTML={{
            __html: localize(locale, project.contentId, project.contentEn),
          }}
        />
      </div>
    </article>
  );
}
