"use client";

import { type FormEvent } from "react";

import { Field } from "@/app/_components/dashboard/field";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogFooter,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";

type NameDialogProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title: string;
  label: string;
  withEnglish?: boolean;
  /** Nilai awal saat mengubah. Kosong berarti menambah. */
  initial?: { name: string; nameEn: string };
  onSubmit: (name: string, nameEn: string) => void;
};

export function NameDialog({
  open,
  onOpenChange,
  title,
  label,
  withEnglish,
  initial,
  onSubmit,
}: NameDialogProps) {
  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const read = (key: string) => {
      const value = data.get(key);
      return typeof value === "string" ? value.trim() : "";
    };
    if (!read("name")) return;
    onSubmit(read("name"), read("nameEn"));
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent showCloseButton={false} aria-describedby={undefined}>
        <DialogTitle>{title}</DialogTitle>
        <form onSubmit={submit} className="space-y-5">
          <Field id="name" label={withEnglish ? `${label} (Indonesia)` : label}>
            <Input
              id="name"
              name="name"
              defaultValue={initial?.name}
              required
            />
          </Field>
          {withEnglish && (
            <Field id="nameEn" label={`${label} (Inggris, boleh menyusul)`}>
              <Input id="nameEn" name="nameEn" defaultValue={initial?.nameEn} />
            </Field>
          )}
          <DialogFooter>
            <DialogClose asChild>
              <Button type="button" variant="outline">
                Batal
              </Button>
            </DialogClose>
            <Button type="submit">{initial ? "Simpan" : "Tambah"}</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
