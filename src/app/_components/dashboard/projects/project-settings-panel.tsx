"use client";

import { Upload } from "lucide-react";

import { Field } from "@/app/_components/dashboard/field";
import { MonthSelect } from "@/app/_components/dashboard/month-select";
import { Panel, PanelBody } from "@/app/_components/dashboard/panel";
import { UploadButton } from "@/app/_components/dashboard/upload-button";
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
import { type ProjectStatus } from "@/lib/types";
import { type ProjectPanelProps } from "./project-form-values";
import { TechStackInput } from "./tech-stack-input";
import { UrlField } from "./url-field";

type ProjectSettingsPanelProps = ProjectPanelProps & {
  /** Slug project yang sudah terbit. */
  slug?: string;
};

export function ProjectSettingsPanel({
  values,
  onChange,
  slug,
}: ProjectSettingsPanelProps) {
  const { coverUrl, repoUrl, demoUrl } = values;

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
          <UploadButton
            kind="cover"
            label="Pilih gambar sampul"
            projectName={slug ?? values.title}
            variant="link"
            onUploaded={(url) => onChange({ coverUrl: url })}
          >
            <Upload aria-hidden="true" />
            {coverUrl ? "Ganti sampul" : "Unggah sampul"}
          </UploadButton>
        </div>
        <TechStackInput
          names={values.techStack}
          onChange={(techStack) => onChange({ techStack })}
        />
        <UrlField
          id="repo-url"
          label="Link repo (opsional)"
          errorLabel="Link repo"
          value={repoUrl}
          onChange={(url) => onChange({ repoUrl: url })}
        />
        <UrlField
          id="demo-url"
          label="Link demo (opsional)"
          errorLabel="Link demo"
          value={demoUrl}
          onChange={(url) => onChange({ demoUrl: url })}
        />
        <div className="grid grid-cols-2 gap-4">
          <Field id="start-date" label="Mulai">
            <MonthSelect
              id="start-date"
              allowEmpty
              value={values.startDate}
              onChange={(startDate) => onChange({ startDate })}
            />
          </Field>
          <Field id="end-date" label="Selesai">
            <MonthSelect
              id="end-date"
              allowEmpty
              allowOngoing
              value={values.endDate}
              onChange={(endDate) => onChange({ endDate })}
            />
          </Field>
        </div>
        <Field id="status" label="Status">
          <Select
            value={values.status}
            onValueChange={(status) =>
              onChange({ status: status as ProjectStatus })
            }
          >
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
