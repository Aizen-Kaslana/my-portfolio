import Link from "next/link";

import { Button } from "@/components/ui/button";
import { type Project } from "@/lib/types";

export type ProjectRowsProps = {
  projects: Project[];
  featuredCount: number;
  onToggleFeatured: (project: Project, isFeatured: boolean) => void;
  onDelete: (project: Project) => void;
  onReorder: (ids: string[]) => void;
};

type ProjectRowActionsProps = {
  project: Project;
  onDelete: ProjectRowsProps["onDelete"];
};

export function ProjectRowActions({
  project,
  onDelete,
}: ProjectRowActionsProps) {
  return (
    <div className="flex gap-3 md:justify-end">
      <Button asChild variant="outline" className="px-5">
        <Link
          href={`/dashboard/projects/${project.id}`}
          aria-label={`Ubah ${project.title}`}
        >
          Ubah
        </Link>
      </Button>
      <Button
        variant="destructive"
        className="px-5"
        aria-label={`Hapus ${project.title}`}
        onClick={() => onDelete(project)}
      >
        Hapus
      </Button>
    </div>
  );
}
