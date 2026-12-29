import { useLocale, useTranslations } from "next-intl";

import { ProjectActions } from "@/components/project-actions";
import { TechTagList } from "@/components/tech-tag";
import { Card } from "@/components/ui/card";
import { formatPeriod, localize } from "@/lib/format";
import { type Project } from "@/lib/types";

/** Kotak info di samping isi, pindah ke atas isi di bawah `lg`. */
export function ProjectInfo({ project }: { project: Project }) {
  const t = useTranslations("Projects");
  const locale = useLocale();
  const rows = [
    {
      label: t("role"),
      value: localize(locale, project.roleId, project.roleEn),
    },
    {
      label: t("period"),
      value:
        project.startDate &&
        formatPeriod(project.startDate, project.endDate, locale),
    },
  ].filter((row) => row.value);

  return (
    <Card className="h-fit gap-6 p-5">
      <dl className="flex flex-col gap-6 md:flex-row md:gap-16 lg:flex-col lg:gap-6">
        {rows.map(({ label, value }) => (
          <div key={label}>
            <dt className="text-small text-muted-foreground">{label}</dt>
            <dd className="text-body mt-1 font-semibold">{value}</dd>
          </div>
        ))}
        {project.techStack.length > 0 && (
          <div>
            <dt className="text-small text-muted-foreground">
              {t("technology")}
            </dt>
            <dd className="mt-2">
              <TechTagList names={project.techStack} />
            </dd>
          </div>
        )}
      </dl>
      <ProjectActions repoUrl={project.repoUrl} demoUrl={project.demoUrl} />
    </Card>
  );
}
