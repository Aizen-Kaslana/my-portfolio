"use client";

import { useState } from "react";

import { Field } from "@/app/_components/dashboard/field";
import { LanguageTabs } from "@/app/_components/dashboard/language-tabs";
import { Panel, PanelBody } from "@/app/_components/dashboard/panel";
import { TextareaField } from "@/app/_components/dashboard/textarea-field";
import { Input } from "@/components/ui/input";
import { LIMITS } from "@/lib/limits";
import { type Language } from "@/lib/types";
import { type ProfilePanelProps } from "./profile-form-values";

export function PersonalPanel({ values, onChange }: ProfilePanelProps) {
  const [language, setLanguage] = useState<Language>("id");
  const suffix = language === "id" ? "Id" : "En";

  return (
    <Panel title="Data pribadi">
      <PanelBody className="space-y-5">
        <Field id="name" label="Nama lengkap">
          <Input
            id="name"
            maxLength={LIMITS.name}
            autoComplete="name"
            value={values.name}
            onChange={(event) => onChange({ name: event.target.value })}
          />
        </Field>
        <LanguageTabs value={language} onChange={setLanguage} />
        <Field id="headline" label="Profesi">
          <Input
            id="headline"
            maxLength={LIMITS.headline}
            value={values[`headline${suffix}`]}
            onChange={(event) =>
              onChange({ [`headline${suffix}`]: event.target.value })
            }
          />
        </Field>
        <TextareaField
          id="summary"
          label="Ringkasan"
          value={values[`summary${suffix}`]}
          maxLength={LIMITS.profileSummary}
          onChange={(summary) => onChange({ [`summary${suffix}`]: summary })}
        />
      </PanelBody>
    </Panel>
  );
}
