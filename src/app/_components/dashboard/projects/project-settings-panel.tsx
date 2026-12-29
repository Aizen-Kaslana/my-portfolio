"use client";

import { Upload } from "lucide-react";

import { Field } from "@/app/_components/dashboard/field";
import {
  MonthSelect,
  toEndValue,
} from "@/app/_components/dashboard/month-select";
import { Panel, PanelBody } from "@/app/_components/dashboard/panel";
import { ProjectActions } from "@/components/project-actions";
import { ProjectCover } from "@/components/project-cover";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { showPreviewNotice } from "@/lib/preview-notice";
import { type Project } from "@/lib/types";
import { TechStackInput } from "./tech-stack-input";
import { UrlField } from "./url-field";

type ProjectSettingsPanelProps = {
  project?: Project;
  repoUrl: string;
  demoUrl: string;
  onRepoUrlChange: (url: string) => void;
  onDemoUrlChange: (url: string) => void;
};

export function ProjectSettingsPanel({
  project,
  repoUrl,
  demoUrl,
  onRepoUrlChange,
  onDemoUrlChange,
}: ProjectSettingsPanelProps) {
  const coverUrl = project?.coverUrl ?? null;

  return (
    <Panel title="Pengaturan project">
      <PanelBody className="space-y-5">
        <div className="space-y-2">
          <p className="font-semibold">Sampul project</p>
          <ProjectCover
            src={coverUrl}
            sizes="(width >= 1024px) 360px, 100vw"
            className="aspect-[358/136] rounded-md"
          />
          <Button
            type="button"
            variant="link"
            onClick={() =>
              showPreviewNotice("Unggah gambar baru aktif di tahap 3.")
            }
          >
            <Upload aria-hidden="true" />
            {coverUrl ? "Ganti sampul" : "Unggah sampul"}
          </Button>
        </div>
        <TechStackInput initial={project?.techStack ?? []} />
        <UrlField
          id="repo-url"
          label="Link repo (opsional)"
          errorLabel="Link repo"
          value={repoUrl}
          onChange={onRepoUrlChange}
        />
        <UrlField
          id="demo-url"
          label="Link demo (opsional)"
          errorLabel="Link demo"
          value={demoUrl}
          onChange={onDemoUrlChange}
        />
        <div className="grid grid-cols-2 gap-4">
          <Field id="start-date" label="Mulai">
            <MonthSelect id="start-date" defaultValue={project?.startDate} />
          </Field>
          <Field id="end-date" label="Selesai">
            <MonthSelect
              id="end-date"
              allowOngoing
              defaultValue={toEndValue(
                project?.startDate ?? null,
                project?.endDate ?? null,
              )}
            />
          </Field>
        </div>
        <Field id="status" label="Status">
          <Select defaultValue={project?.status ?? "draft"}>
            <SelectTrigger id="status">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="published">Terbit</SelectItem>
              <SelectItem value="draft">Draf</SelectItem>
            </SelectContent>
          </Select>
        </Field>
        <div className="space-y-2">
          <p className="font-semibold">Pratinjau tombol kartu</p>
          <ProjectActions
            repoUrl={repoUrl || null}
            demoUrl={demoUrl || null}
            fallback={
              <Button type="button" variant="outline" className="w-full">
                Lihat detail
              </Button>
            }
          />
        </div>
      </PanelBody>
    </Panel>
  );
}
