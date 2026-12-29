"use client";

import { Pencil, Plus, X } from "lucide-react";
import { useState, type FormEvent } from "react";

import { Field } from "@/app/_components/dashboard/field";
import { LanguageTabs } from "@/app/_components/dashboard/language-tabs";
import {
  MonthSelect,
  toEndValue,
} from "@/app/_components/dashboard/month-select";
import { Panel, PanelBody } from "@/app/_components/dashboard/panel";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { showPreviewNotice } from "@/lib/preview-notice";
import {
  type Experience,
  type ExperienceType,
  type Language,
} from "@/lib/types";
import { experienceTypes } from "./experience-types";

type ExperienceFormProps = {
  item: Experience | null;
  defaultType: ExperienceType;
  onClose: () => void;
  onDelete: () => void;
};

export function ExperienceForm({
  item,
  defaultType,
  onClose,
  onDelete,
}: ExperienceFormProps) {
  const [type, setType] = useState(item?.type ?? defaultType);
  const [language, setLanguage] = useState<Language>("id");
  const [texts, setTexts] = useState({
    id: { title: item?.titleId ?? "", description: item?.descriptionId ?? "" },
    en: { title: item?.titleEn ?? "", description: item?.descriptionEn ?? "" },
  });
  const labels = experienceTypes.find(({ value }) => value === type)!;
  const HeaderIcon = item ? Pencil : Plus;

  const updateText = (change: Partial<(typeof texts)["id"]>) =>
    setTexts({ ...texts, [language]: { ...texts[language], ...change } });

  const submit = (event: FormEvent) => {
    event.preventDefault();
    showPreviewNotice();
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
      <form onSubmit={submit}>
        <PanelBody className="space-y-5">
          <Field id="type" label="Kategori">
            <Select
              value={type}
              onValueChange={(value) => setType(value as ExperienceType)}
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
            <Input id="organization" defaultValue={item?.organization} />
          </Field>
          <div className="grid grid-cols-2 gap-4">
            <Field id="start" label="Mulai">
              <MonthSelect id="start" defaultValue={item?.startDate} />
            </Field>
            <Field id="end" label="Selesai">
              <MonthSelect
                id="end"
                allowOngoing
                defaultValue={toEndValue(
                  item?.startDate ?? null,
                  item?.endDate ?? null,
                )}
              />
            </Field>
          </div>
          <LanguageTabs value={language} onChange={setLanguage} />
          <Field id="position" label={labels.titleLabel}>
            <Input
              id="position"
              value={texts[language].title}
              onChange={(event) => updateText({ title: event.target.value })}
            />
          </Field>
          <Field id="description" label="Deskripsi">
            <Textarea
              id="description"
              value={texts[language].description}
              onChange={(event) =>
                updateText({ description: event.target.value })
              }
            />
          </Field>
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
          <Button type="submit">Simpan</Button>
        </div>
      </form>
    </Panel>
  );
}
