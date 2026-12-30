import { useState } from "react";

import { Field } from "@/app/_components/dashboard/field";
import { LanguageTabs } from "@/app/_components/dashboard/language-tabs";
import { MonthSelect } from "@/app/_components/dashboard/month-select";
import { PanelBody } from "@/app/_components/dashboard/panel";
import { TextareaField } from "@/app/_components/dashboard/textarea-field";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { LIMITS } from "@/lib/limits";
import { type ExperienceType, type Language } from "@/lib/types";
import { experienceTypes } from "./experience-types";

export type ExperienceValues = {
  type: ExperienceType;
  organization: string;
  startDate: string;
  endDate: string;
  titleId: string;
  titleEn: string;
  descriptionId: string;
  descriptionEn: string;
};

type ExperienceFieldsProps = {
  values: ExperienceValues;
  onChange: (next: Partial<ExperienceValues>) => void;
};

/** Kolom input pada form pengalaman. */
export function ExperienceFields({ values, onChange }: ExperienceFieldsProps) {
  const [language, setLanguage] = useState<Language>("id");
  const suffix = language === "id" ? "Id" : "En";
  const labels = experienceTypes.find(({ value }) => value === values.type)!;

  return (
    <PanelBody className="space-y-5">
      <Field id="type" label="Kategori">
        <Select
          value={values.type}
          onValueChange={(value) => onChange({ type: value as ExperienceType })}
        >
          <SelectTrigger id="type">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {experienceTypes.map(({ value, label }) => (
              <SelectItem key={value} value={value}>
                {label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </Field>
      <Field id="organization" label={labels.organizationLabel}>
        <Input
          id="organization"
          maxLength={LIMITS.organization}
          value={values.organization}
          onChange={(event) => onChange({ organization: event.target.value })}
        />
      </Field>
      <div className="grid grid-cols-2 gap-4">
        <Field id="start" label="Mulai">
          <MonthSelect
            id="start"
            value={values.startDate}
            onChange={(startDate) => onChange({ startDate })}
          />
        </Field>
        <Field id="end" label="Selesai">
          <MonthSelect
            id="end"
            allowOngoing
            value={values.endDate}
            onChange={(endDate) => onChange({ endDate })}
          />
        </Field>
      </div>
      <LanguageTabs value={language} onChange={setLanguage} />
      <Field id="position" label={labels.titleLabel}>
        <Input
          id="position"
          maxLength={LIMITS.experienceTitle}
          value={values[`title${suffix}`]}
          onChange={(event) =>
            onChange({ [`title${suffix}`]: event.target.value })
          }
        />
      </Field>
      <TextareaField
        id="description"
        label="Deskripsi"
        value={values[`description${suffix}`]}
        maxLength={LIMITS.experienceDescription}
        onChange={(description) =>
          onChange({ [`description${suffix}`]: description })
        }
      />
    </PanelBody>
  );
}
