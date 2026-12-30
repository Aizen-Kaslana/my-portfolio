import Link from "next/link";

import { Panel } from "@/app/_components/dashboard/panel";
import { ProjectCover } from "@/components/project-cover";
import { Badge } from "@/components/ui/badge";
import { type Project } from "@/lib/types";

/** Daftar project yang belum memiliki versi Inggris lengkap. */
export function MissingEnglish({ projects }: { projects: Project[] }) {
  return (
    <Panel title="Belum ada versi Inggris">
      {projects.length === 0 ? (
        <p className="text-muted-foreground p-6">
          Semua project sudah punya versi Inggris.
        </p>
      ) : (
        <ul className="scroll-list divide-y">
          {projects.map((project) => (
            <li
              key={project.id}
              className="flex min-h-25 items-center gap-4 px-4 py-3 md:px-6"
            >
              <ProjectCover
                src={project.coverUrl}
                sizes="64px"
                className="hidden h-10 w-16 shrink-0 rounded-sm sm:block"
              />
              <div className="min-w-0 flex-1">
                <Link
                  href={`/dashboard/projects/${project.id}`}
                  className="text-body hover:text-primary block truncate font-semibold"
                >
                  {project.title}
                </Link>
                <p className="text-small text-muted-foreground">
                  {project.status === "published" ? "Terbit" : "Draf"}
                </p>
              </div>
              <Badge variant="outline">EN belum diisi</Badge>
            </li>
          ))}
        </ul>
      )}
    </Panel>
  );
}
