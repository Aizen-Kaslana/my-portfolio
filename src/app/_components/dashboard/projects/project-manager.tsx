"use client";

import { Plus } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { toast } from "sonner";

import { Panel } from "@/app/_components/dashboard/panel";
import { ConfirmDeleteDialog } from "@/components/confirm-delete-dialog";
import { EmptyState } from "@/components/empty-state";
import { Button } from "@/components/ui/button";
import { MAX_FEATURED } from "@/lib/project-rules";
import { type Project } from "@/lib/types";
import { ProjectListMobile } from "./project-list-mobile";
import { ProjectTable } from "./project-table";

/** Daftar My Project. Perubahan hanya di layar sampai tahap 3. */
export function ProjectManager({ initial }: { initial: Project[] }) {
  const [projects, setProjects] = useState(initial);
  const [deleting, setDeleting] = useState<Project | null>(null);
  const [dialogOpen, setDialogOpen] = useState(false);

  const featuredCount = projects.filter((item) => item.isFeatured).length;
  const publishedCount = projects.filter(
    (item) => item.status === "published",
  ).length;

  const toggleFeatured = (project: Project, isFeatured: boolean) => {
    if (isFeatured && featuredCount >= MAX_FEATURED) {
      toast.error(
        `Maksimal ${MAX_FEATURED} project di landing. Matikan salah satu dulu.`,
      );
      return;
    }
    setProjects((current) =>
      current.map((item) =>
        item.id === project.id ? { ...item, isFeatured } : item,
      ),
    );
  };

  const askDelete = (project: Project) => {
    setDeleting(project);
    setDialogOpen(true);
  };

  if (projects.length === 0) {
    return (
      <Panel title="Daftar project">
        <EmptyState
          title="Belum ada project"
          description="Tambahkan project pertama untuk mulai mengisi portofolio."
          action={
            <Button asChild>
              <Link href="/dashboard/projects/new">Tambah project</Link>
            </Button>
          }
        />
      </Panel>
    );
  }

  const listProps = {
    projects,
    featuredCount,
    onToggleFeatured: toggleFeatured,
    onDelete: askDelete,
  };

  return (
    <Panel
      title={`${projects.length} project`}
      action={
        <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
          <p className="text-muted-foreground">
            {publishedCount} terbit · {projects.length - publishedCount} draf
          </p>
          <Button asChild>
            <Link href="/dashboard/projects/new">
              <Plus aria-hidden="true" />
              Tambah project
            </Link>
          </Button>
        </div>
      }
    >
      <ProjectTable {...listProps} />
      <ProjectListMobile {...listProps} />
      <ConfirmDeleteDialog
        open={dialogOpen}
        onOpenChange={setDialogOpen}
        title="Hapus project?"
        description={`Project “${deleting?.title}” akan dihapus secara permanen. Tindakan ini tidak dapat dibatalkan.`}
        onConfirm={() =>
          setProjects((current) =>
            current.filter((item) => item.id !== deleting?.id),
          )
        }
      />
    </Panel>
  );
}
