import { ArrowRight } from "lucide-react";
import { useTranslations } from "next-intl";

import { ProjectCard } from "@/app/_components/projects/project-card";
import { SectionHeading } from "@/components/section-heading";
import { Link } from "@/i18n/navigation";
import { type Project } from "@/lib/types";

export function FeaturedProjects({ projects }: { projects: Project[] }) {
  const t = useTranslations("Projects");
  if (projects.length === 0) return null;

  return (
    <section id="project" className="section-gap container-page">
      <SectionHeading
        action={
          <Link
            href="/projects"
            className="text-body text-primary hover:text-primary-hover flex min-h-11 items-center gap-2.5 font-semibold"
          >
            {t("viewAll")}
            <ArrowRight aria-hidden="true" className="size-5" />
          </Link>
        }
      >
        {t("featured")}
      </SectionHeading>
      <ul className="mt-8 grid gap-6 md:grid-cols-2 md:gap-y-8">
        {projects.map((project) => (
          <li key={project.id} className="flex">
            <ProjectCard project={project} size="large" />
          </li>
        ))}
      </ul>
    </section>
  );
}
