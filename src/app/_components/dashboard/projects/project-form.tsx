"use client";

import { useQueryClient } from "@tanstack/react-query";
import { getQueryKey } from "@trpc/react-query";
import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { useUnsavedGuard } from "@/hooks/use-unsaved-guard";
import { showError } from "@/lib/optimistic";
import { type Project, type ProjectStatus } from "@/lib/types";
import { api } from "@/trpc/react";
import { ProjectContentPanel } from "./project-content-panel";
import {
  toFormValues,
  toProjectInput,
  type ProjectFormValues,
} from "./project-form-values";
import { ProjectSettingsPanel } from "./project-settings-panel";

const getSavedMessage = (
  before: ProjectStatus | undefined,
  after: ProjectStatus,
) => {
  if (after === "draft")
    return before === "published"
      ? "Project dijadikan draf."
      : "Draf disimpan.";
  return before === "published"
    ? "Perubahan project disimpan."
    : "Project diterbitkan.";
};

export function ProjectForm({ project }: { project?: Project }) {
  const router = useRouter();
  const queryClient = useQueryClient();
  const [initial] = useState(() => toFormValues(project));
  const [values, setValues] = useState(initial);
  const create = api.project.create.useMutation();
  const update = api.project.update.useMutation();
  const isSaving = create.isPending || update.isPending;
  const isPublished = project?.status === "published";
  const { dialog } = useUnsavedGuard(
    JSON.stringify(values) !== JSON.stringify(initial),
  );

  const change = (next: Partial<ProjectFormValues>) =>
    setValues((current) => ({ ...current, ...next }));

  const save = async (status: ProjectStatus) => {
    const data = toProjectInput({ ...values, status });
    try {
      if (project) await update.mutateAsync({ id: project.id, data });
      else await create.mutateAsync(data);
    } catch (error) {
      showError(error);
      return;
    }
    toast.success(getSavedMessage(project?.status, status));
    // Menghapus cache agar daftar project memuat data terbaru.
    queryClient.removeQueries({ queryKey: getQueryKey(api.project.listAll) });
    router.push("/dashboard/projects");
    router.refresh();
  };

  const submit = (event: FormEvent) => {
    event.preventDefault();
    void save(values.status);
  };

  return (
    <form onSubmit={submit} noValidate>
      <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,687fr)_minmax(0,407fr)]">
        <ProjectContentPanel values={values} onChange={change} />
        <ProjectSettingsPanel
          values={values}
          onChange={change}
          slug={isPublished ? project.slug : undefined}
        />
      </div>
      <div className="mt-7 flex justify-end gap-3 border-t pt-4">
        <Button
          type="button"
          variant="outline"
          disabled={isSaving}
          onClick={() => void save("draft")}
        >
          {isPublished ? "Jadikan draf" : "Simpan draf"}
        </Button>
        <Button
          type="button"
          disabled={isSaving}
          onClick={() => void save("published")}
        >
          {isPublished ? "Simpan perubahan" : "Terbitkan"}
        </Button>
      </div>
      {dialog}
    </form>
  );
}
