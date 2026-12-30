import { useLocale, useTranslations } from "next-intl";

import { ProjectActions } from "@/components/project-actions";
import { ProjectCover } from "@/components/project-cover";
import { TechTagList } from "@/components/tech-tag";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Link } from "@/i18n/navigation";
import { localize } from "@/lib/format";
import { type Project } from "@/lib/types";
import { cn } from "@/lib/utils";

type ProjectCardProps = {
  project: Project;
  size?: "default" | "large";
  /** Tingkat heading untuk judul card. */
  titleAs?: "h2" | "h3";
};

export function ProjectCard({
  project,
  size = "default",
  titleAs: Title = "h3",
}: ProjectCardProps) {
  const t = useTranslations("Projects");
  const locale = useLocale();
  const href = `/projects/${project.slug}`;

  return (
    <Card className="hover:border-primary w-full transition-colors">
      {/* Dilewati pembaca layar karena judul sudah berupa tautan. */}
      <Link href={href} tabIndex={-1} aria-hidden="true">
        <ProjectCover
          src={project.coverUrl}
          sizes="(width >= 1168px) 546px, (width >= 768px) 50vw, 100vw"
          className={size === "large" ? "aspect-[546/286]" : "aspect-[8/5]"}
        />
      </Link>
      <div className="flex flex-1 flex-col p-5">
        <Title
          className={cn(
            "line-clamp-1 font-semibold",
            size === "large" ? "text-heading" : "text-subheading",
          )}
        >
          <Link href={href} className="hover:text-primary">
            {project.title}
          </Link>
        </Title>
        <p className="text-body mt-0.5 line-clamp-2">
          {localize(locale, project.summaryId, project.summaryEn)}
        </p>
        <p className="text-small text-muted-foreground mt-3 mb-3">
          {localize(locale, project.roleId, project.roleEn)}
        </p>
        <TechTagList names={project.techStack} />
        <div className="mt-auto pt-4">
          <ProjectActions
            repoUrl={project.repoUrl}
            demoUrl={project.demoUrl}
            fallback={
              <Button asChild variant="outline" className="w-full">
                <Link href={href}>{t("viewDetail")}</Link>
              </Button>
            }
          />
        </div>
      </div>
    </Card>
  );
}
