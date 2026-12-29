import { GripVertical } from "lucide-react";

import { ProjectCover } from "@/components/project-cover";
import { StatusBadge } from "@/components/status-badge";
import { Switch } from "@/components/ui/switch";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { formatDate } from "@/lib/format";
import { MAX_FEATURED } from "@/lib/project-rules";
import {
  ProjectRowActions,
  type ProjectRowsProps,
} from "./project-row-actions";

/** Tampilan mulai `md`. Di bawahnya memakai `ProjectListMobile`. */
export function ProjectTable({
  projects,
  featuredCount,
  onToggleFeatured,
  onDelete,
}: ProjectRowsProps) {
  return (
    <div className="hidden border-t md:block">
      <Table>
        <TableHeader className="bg-background">
          <TableRow className="h-17.5">
            <TableHead className="text-muted-foreground pl-6 font-semibold">
              Project
            </TableHead>
            <TableHead className="text-muted-foreground font-semibold">
              Status
            </TableHead>
            <TableHead className="font-semibold">
              Tampil di landing
              <span className="text-small text-muted-foreground block font-normal">
                {featuredCount} dari {MAX_FEATURED} terpakai
              </span>
            </TableHead>
            <TableHead className="text-muted-foreground pr-6 text-right font-semibold">
              Tindakan
            </TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {projects.map((project) => (
            <TableRow key={project.id} className="h-26">
              <TableCell className="w-1/2 pl-4 lg:pl-6">
                <div className="flex items-center gap-4">
                  <GripVertical
                    aria-hidden="true"
                    className="text-muted-foreground size-5 shrink-0"
                  />
                  <ProjectCover
                    src={project.coverUrl}
                    sizes="88px"
                    className="hidden h-13.75 w-22 shrink-0 rounded-sm lg:block"
                  />
                  <div>
                    <p className="text-body font-semibold">{project.title}</p>
                    <p className="text-small text-muted-foreground">
                      Diubah {formatDate(project.updatedAt)}
                    </p>
                  </div>
                </div>
              </TableCell>
              <TableCell>
                <StatusBadge status={project.status} />
              </TableCell>
              <TableCell>
                <Switch
                  checked={project.isFeatured}
                  aria-label={`Tampilkan ${project.title} di landing`}
                  onCheckedChange={(checked) =>
                    onToggleFeatured(project, checked)
                  }
                />
              </TableCell>
              <TableCell className="pr-4 lg:pr-6">
                <ProjectRowActions project={project} onDelete={onDelete} />
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
