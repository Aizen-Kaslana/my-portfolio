"use client";

import { useState } from "react";

import { Field } from "@/app/_components/dashboard/field";
import { LanguageTabs } from "@/app/_components/dashboard/language-tabs";
import { Panel, PanelBody } from "@/app/_components/dashboard/panel";
import { TextareaField } from "@/app/_components/dashboard/textarea-field";
import { RichTextEditor } from "@/components/rich-text-editor";
import { Input } from "@/components/ui/input";
import { LIMITS } from "@/lib/limits";
import { type Language } from "@/lib/types";
import { type ProjectPanelProps } from "./project-form-values";

export function ProjectContentPanel({ values, onChange }: ProjectPanelProps) {
  const [language, setLanguage] = useState<Language>("id");
  const suffix = language === "id" ? "Id" : "En";

  return (
    <Panel title="Isi project">
      <PanelBody className="space-y-5">
        <Field id="title" label="Judul project">
          <Input
            id="title"
            maxLength={LIMITS.title}
            value={values.title}
            placeholder="Judul project"
            onChange={(event) => onChange({ title: event.target.value })}
          />
        </Field>
        <LanguageTabs value={language} onChange={setLanguage} />
        <TextareaField
          id="summary"
          label="Ringkasan"
          value={values[`summary${suffix}`]}
          maxLength={LIMITS.projectSummary}
          placeholder="Ringkasan project"
          onChange={(summary) => onChange({ [`summary${suffix}`]: summary })}
        />
        <Field id="role" label="Peran">
          <Input
            id="role"
            maxLength={LIMITS.role}
            value={values[`role${suffix}`]}
            placeholder="Peran di project ini"
            onChange={(event) =>
              onChange({ [`role${suffix}`]: event.target.value })
            }
          />
        </Field>
        <div className="space-y-2">
          <p id="content-label" className="font-semibold">
            Deskripsi project
          </p>
          <RichTextEditor
            key={language}
            labelledBy="content-label"
            value={values[`content${suffix}`]}
            placeholder="Ceritakan project ini"
            onChange={(content) => onChange({ [`content${suffix}`]: content })}
          />
        </div>
      </PanelBody>
    </Panel>
  );
}
