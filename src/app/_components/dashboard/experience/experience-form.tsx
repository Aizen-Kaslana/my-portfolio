"use client";

import { Pencil, Plus, X } from "lucide-react";
import { useEffect, useState, type FormEvent } from "react";

import {
  fromEndValue,
  toEndValue,
} from "@/app/_components/dashboard/month-select";
import { Panel } from "@/app/_components/dashboard/panel";
import { Button } from "@/components/ui/button";
import { showError } from "@/lib/optimistic";
import { type Experience, type ExperienceType } from "@/lib/types";
import { api } from "@/trpc/react";
import { ExperienceFields, type ExperienceValues } from "./experience-fields";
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
  const [initial] = useState<ExperienceValues>(() => ({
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
  const create = api.experience.create.useMutation();
  const update = api.experience.update.useMutation();
  const labels = experienceTypes.find(({ value }) => value === values.type)!;
  const HeaderIcon = item ? Pencil : Plus;

  const change = (next: Partial<ExperienceValues>) =>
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
        <ExperienceFields values={values} onChange={change} />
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
