import { ChevronRight } from "lucide-react";
import Link from "next/link";

import { Panel } from "@/app/_components/dashboard/panel";
import { ProjectCover } from "@/components/project-cover";
import { StatusBadge } from "@/components/status-badge";
import { formatDate } from "@/lib/format";
import { type Project } from "@/lib/types";

export function RecentProjects({ projects }: { projects: Project[] }) {
  return (
    <Panel
      title="Terakhir diubah"
      action={
        <Link
          href="/dashboard/projects"
          className="text-primary flex min-h-11 items-center font-semibold hover:underline"
        >
          Lihat semua
        </Link>
      }
    >
      {projects.length === 0 && (
        <p className="text-muted-foreground p-6">Belum ada project.</p>
      )}
      <ul className="divide-y">
        {projects.map((project) => (
          <li
            key={project.id}
            className="flex min-h-25 items-center gap-4 px-4 py-3 md:px-6"
          >
            <ProjectCover
              src={project.coverUrl}
              sizes="80px"
              className="hidden h-12.5 w-20 shrink-0 rounded-sm sm:block"
            />
            <div className="min-w-0 flex-1">
              <p className="text-body truncate font-semibold">
                {project.title}
              </p>
              <p className="text-small text-muted-foreground">
                {formatDate(project.updatedAt)}
              </p>
            </div>
            <StatusBadge status={project.status} />
            <Link
              href={`/dashboard/projects/${project.id}`}
              aria-label={`Ubah ${project.title}`}
              className="text-primary flex min-h-11 items-center gap-2 font-semibold hover:underline"
            >
              Ubah
              <ChevronRight aria-hidden="true" className="size-4" />
            </Link>
          </li>
        ))}
      </ul>
    </Panel>
  );
}
