"use client";

import { Pencil, Plus, X } from "lucide-react";
import { useEffect, useState, type FormEvent } from "react";

import { Field } from "@/app/_components/dashboard/field";
import { LanguageTabs } from "@/app/_components/dashboard/language-tabs";
import {
  fromEndValue,
  MonthSelect,
  toEndValue,
} from "@/app/_components/dashboard/month-select";
import { Panel, PanelBody } from "@/app/_components/dashboard/panel";
import { TextareaField } from "@/app/_components/dashboard/textarea-field";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { LIMITS } from "@/lib/limits";
import { showError } from "@/lib/optimistic";
import {
  type Experience,
  type ExperienceType,
  type Language,
} from "@/lib/types";
import { api } from "@/trpc/react";
import { experienceTypes } from "./experience-types";

type ExperienceFormProps = {
  item: Experience | null;
  defaultType: ExperienceType;
  onDirtyChange: (isDirty: boolean) => void;
  onSaved: (type: ExperienceType) => void;
  onClose: () => void;
  onDelete: () => void;
};

export function ExperienceForm({
  item,
  defaultType,
  onDirtyChange,
  onSaved,
  onClose,
  onDelete,
}: ExperienceFormProps) {
  const [initial] = useState(() => ({
    type: item?.type ?? defaultType,
    organization: item?.organization ?? "",
    startDate: item?.startDate ?? "",
    endDate: toEndValue(item?.startDate ?? null, item?.endDate ?? null),
    titleId: item?.titleId ?? "",
    titleEn: item?.titleEn ?? "",
    descriptionId: item?.descriptionId ?? "",
    descriptionEn: item?.descriptionEn ?? "",
  }));
  const [values, setValues] = useState(initial);
  const [language, setLanguage] = useState<Language>("id");
  const create = api.experience.create.useMutation();
  const update = api.experience.update.useMutation();
  const suffix = language === "id" ? "Id" : "En";
  const labels = experienceTypes.find(({ value }) => value === values.type)!;
  const HeaderIcon = item ? Pencil : Plus;

  const change = (next: Partial<typeof initial>) =>
    setValues((current) => ({ ...current, ...next }));

  const isDirty = JSON.stringify(values) !== JSON.stringify(initial);
  useEffect(() => onDirtyChange(isDirty), [isDirty, onDirtyChange]);

  const submit = async (event: FormEvent) => {
    event.preventDefault();
    if (!values.startDate) {
      showError(new Error("Bulan Mulai wajib dipilih."));
      return;
    }
    const data = { ...values, endDate: fromEndValue(values.endDate) };
    try {
      if (item) await update.mutateAsync({ id: item.id, data });
      else await create.mutateAsync(data);
      onSaved(values.type);
    } catch (error) {
      showError(error);
    }
  };

  return (
    <Panel
      icon={<HeaderIcon aria-hidden="true" className="text-primary size-5" />}
      title={`${item ? "Ubah" : "Tambah"} ${labels.label.toLowerCase()}`}
      action={
        <Button
          variant="ghost"
          size="icon"
          aria-label="Tutup form"
          onClick={onClose}
        >
          <X aria-hidden="true" className="size-5" />
        </Button>
      }
    >
      <form onSubmit={(event) => void submit(event)} noValidate>
        <PanelBody className="space-y-5">
          <Field id="type" label="Kategori">
            <Select
              value={values.type}
              onValueChange={(value) =>
                change({ type: value as ExperienceType })
              }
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
              onChange={(event) => change({ organization: event.target.value })}
            />
          </Field>
          <div className="grid grid-cols-2 gap-4">
            <Field id="start" label="Mulai">
              <MonthSelect
                id="start"
                value={values.startDate}
                onChange={(startDate) => change({ startDate })}
              />
            </Field>
            <Field id="end" label="Selesai">
              <MonthSelect
                id="end"
                allowOngoing
                value={values.endDate}
                onChange={(endDate) => change({ endDate })}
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
                change({ [`title${suffix}`]: event.target.value })
              }
            />
          </Field>
          <TextareaField
            id="description"
            label="Deskripsi"
            value={values[`description${suffix}`]}
            maxLength={LIMITS.experienceDescription}
            onChange={(description) =>
              change({ [`description${suffix}`]: description })
            }
          />
        </PanelBody>
        <div className="flex flex-wrap justify-end gap-3 border-t p-4 md:px-6">
          {item && (
            <Button
              type="button"
              variant="link-destructive"
              className="mr-auto"
              onClick={onDelete}
            >
              Hapus
            </Button>
          )}
          <Button type="button" variant="outline" onClick={onClose}>
            Batal
          </Button>
          <Button type="submit" disabled={create.isPending || update.isPending}>
            Simpan
          </Button>
        </div>
      </form>
    </Panel>
  );
}
