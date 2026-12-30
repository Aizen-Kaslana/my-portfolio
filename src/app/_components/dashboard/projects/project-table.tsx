import { ProjectCover } from "@/components/project-cover";
import {
  DragHandle,
  SortableList,
  useSortableItem,
} from "@/components/sortable";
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
import { type Project } from "@/lib/types";
import {
  ProjectRowActions,
  type ProjectRowsProps,
} from "./project-row-actions";

/** Tampilan mulai `md`. Di bawahnya memakai `ProjectListMobile`. */
export function ProjectTable({
  projects,
  featuredCount,
  onReorder,
  ...actions
}: ProjectRowsProps) {
  return (
    <div className="hidden border-t md:block">
      <SortableList ids={projects.map(({ id }) => id)} onReorder={onReorder}>
        <Table containerClassName="scroll-list">
          <TableHeader className="bg-background shadow-border sticky top-0 z-20">
            <TableRow className="h-17.5 border-b-0!">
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
              <ProjectTableRow
                key={project.id}
                project={project}
                {...actions}
              />
            ))}
          </TableBody>
        </Table>
      </SortableList>
    </div>
  );
}

type ProjectTableRowProps = { project: Project } & Pick<
  ProjectRowsProps,
  "onToggleFeatured" | "onDelete"
>;

function ProjectTableRow({
  project,
  onToggleFeatured,
  onDelete,
}: ProjectTableRowProps) {
  const { rowProps, handleProps } = useSortableItem(project.id);

  return (
    <TableRow {...rowProps} className="bg-surface h-26">
      <TableCell className="w-1/2 pl-4 lg:pl-6">
        <div className="flex items-center gap-4">
          <DragHandle
            label={project.title}
            className="-mx-1.5"
            {...handleProps}
          />
          <ProjectCover
            src={project.coverUrl}
            sizes="88px"
            className="hidden h-13.75 w-22 shrink-0 rounded-sm lg:block"
          />
          <div className="min-w-0">
            <p className="text-body line-clamp-2 font-semibold whitespace-normal">
              {project.title}
            </p>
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
          onCheckedChange={(checked) => onToggleFeatured(project, checked)}
        />
      </TableCell>
      <TableCell className="pr-4 lg:pr-6">
        <ProjectRowActions project={project} onDelete={onDelete} />
      </TableCell>
    </TableRow>
  );
}
