"use client";

import { useState } from "react";

import { Field } from "@/app/_components/dashboard/field";
import { LanguageTabs } from "@/app/_components/dashboard/language-tabs";
import { Panel, PanelBody } from "@/app/_components/dashboard/panel";
import { RichTextEditor } from "@/components/rich-text-editor";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { SUMMARY_MAX_LENGTH } from "@/lib/project-rules";
import { type Language, type Project } from "@/lib/types";

type LocalizedContent = { summary: string; role: string; content: string };

export function ProjectContentPanel({ project }: { project?: Project }) {
  const [language, setLanguage] = useState<Language>("id");
  const [values, setValues] = useState<Record<Language, LocalizedContent>>({
    id: {
      summary: project?.summaryId ?? "",
      role: project?.roleId ?? "",
      content: project?.contentId ?? "",
    },
    en: {
      summary: project?.summaryEn ?? "",
      role: project?.roleEn ?? "",
      content: project?.contentEn ?? "",
    },
  });

  const current = values[language];
  const update = (change: Partial<LocalizedContent>) =>
    setValues((previous) => ({
      ...previous,
      [language]: { ...previous[language], ...change },
    }));

  return (
    <Panel title="Isi project">
      <PanelBody className="space-y-5">
        <Field id="title" label="Judul project">
          <Input
            id="title"
            defaultValue={project?.title}
            placeholder="Judul project"
          />
        </Field>
        <LanguageTabs value={language} onChange={setLanguage} />
        <Field
          id="summary"
          label="Ringkasan"
          hint={`${current.summary.length} / ${SUMMARY_MAX_LENGTH}`}
        >
          <Textarea
            id="summary"
            value={current.summary}
            maxLength={SUMMARY_MAX_LENGTH}
            placeholder="Ringkasan project"
            onChange={(event) => update({ summary: event.target.value })}
          />
        </Field>
        <Field id="role" label="Peran">
          <Input
            id="role"
            value={current.role}
            placeholder="Peran di project ini"
            onChange={(event) => update({ role: event.target.value })}
          />
        </Field>
        <div className="space-y-2">
          <p id="content-label" className="font-semibold">
            Deskripsi project
          </p>
          <RichTextEditor
            key={language}
            labelledBy="content-label"
            value={current.content}
            placeholder="Ceritakan project ini"
            onChange={(content) => update({ content })}
          />
        </div>
      </PanelBody>
    </Panel>
  );
}
