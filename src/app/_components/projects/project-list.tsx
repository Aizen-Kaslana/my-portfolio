import { useTranslations } from "next-intl";

import { BackLink } from "@/components/back-link";
import { EmptyState } from "@/components/empty-state";
import { type Project } from "@/lib/types";
import { ProjectCard } from "./project-card";

export function ProjectList({ projects }: { projects: Project[] }) {
  const t = useTranslations("Projects");

  return (
    <div className="container-page pt-10 pb-20">
      <BackLink href="/">{t("backHome")}</BackLink>
      <div className="mt-4 flex flex-wrap items-center justify-between gap-x-6 gap-y-2">
        <h1 className="md:text-display text-[2.5rem] leading-11 font-bold tracking-tight md:leading-16">
          {t("all")}
        </h1>
        <p className="text-body text-muted-foreground">
          {t("count", { count: projects.length })}
        </p>
      </div>
      {projects.length === 0 ? (
        <div className="pt-16">
          <EmptyState title={t("empty")} />
        </div>
      ) : (
        <ul className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project) => (
            <li key={project.id} className="flex">
              <ProjectCard project={project} titleAs="h2" />
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
