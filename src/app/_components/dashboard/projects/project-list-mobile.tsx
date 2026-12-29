import { ProjectCover } from "@/components/project-cover";
import { StatusBadge } from "@/components/status-badge";
import { Switch } from "@/components/ui/switch";
import { formatDate } from "@/lib/format";
import { MAX_FEATURED } from "@/lib/project-rules";
import {
  ProjectRowActions,
  type ProjectRowsProps,
} from "./project-row-actions";

/** Tabel My Project menjadi daftar di bawah `md`. */
export function ProjectListMobile({
  projects,
  featuredCount,
  onToggleFeatured,
  onDelete,
}: ProjectRowsProps) {
  return (
    <div className="border-t md:hidden">
      <p className="text-small text-muted-foreground bg-background border-b px-4 py-3">
        Tampil di landing: {featuredCount} dari {MAX_FEATURED} terpakai
      </p>
      <ul className="divide-y">
        {projects.map((project) => {
          const switchId = `featured-${project.id}`;
          return (
            <li key={project.id} className="space-y-3 p-4">
              <div className="flex items-start gap-3">
                <ProjectCover
                  src={project.coverUrl}
                  sizes="72px"
                  className="h-11 w-18 shrink-0 rounded-sm"
                />
                <div className="min-w-0 flex-1">
                  <p className="text-body font-semibold">{project.title}</p>
                  <p className="text-small text-muted-foreground">
                    Diubah {formatDate(project.updatedAt)}
                  </p>
                </div>
                <StatusBadge status={project.status} />
              </div>
              <div className="flex min-h-11 items-center justify-between">
                <label htmlFor={switchId}>Tampil di landing</label>
                <Switch
                  id={switchId}
                  checked={project.isFeatured}
                  onCheckedChange={(checked) =>
                    onToggleFeatured(project, checked)
                  }
                />
              </div>
              <ProjectRowActions project={project} onDelete={onDelete} />
            </li>
          );
        })}
      </ul>
    </div>
  );
}
