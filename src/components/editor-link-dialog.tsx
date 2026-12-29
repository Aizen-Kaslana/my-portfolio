"use client";

import { useState, type FormEvent } from "react";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";

type EditorLinkDialogProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSubmit: (url: string) => void;
};

// Sama dengan daftar link yang boleh lolos penyaringan (PRD bagian 10).
const isAllowedLink = (url: string) => /^(https?:\/\/|mailto:)\S+$/i.test(url);

export function EditorLinkDialog({
  open,
  onOpenChange,
  onSubmit,
}: EditorLinkDialogProps) {
  const [url, setUrl] = useState("");
  const [showError, setShowError] = useState(false);

  const close = (next: boolean) => {
    if (!next) {
      setUrl("");
      setShowError(false);
    }
    onOpenChange(next);
  };

  const submit = (event: FormEvent) => {
    event.preventDefault();
    // Dialog dirender di luar form project, tetapi event React tetap naik ke sana.
    event.stopPropagation();
    if (!isAllowedLink(url)) {
      setShowError(true);
      return;
    }
    close(false);
    // Tunggu dialog melepas fokus sebelum kembali ke editor.
    setTimeout(() => onSubmit(url), 0);
  };

  return (
    <Dialog open={open} onOpenChange={close}>
      <DialogContent
        showCloseButton={false}
        onCloseAutoFocus={(event) => event.preventDefault()}
      >
        <DialogTitle>Tambah link</DialogTitle>
        <DialogDescription>
          Link berlaku untuk teks yang sedang dipilih.
        </DialogDescription>
        <form onSubmit={submit} noValidate className="space-y-4">
          <Input
            aria-label="Alamat link"
            value={url}
            placeholder="https://"
            aria-invalid={showError ? true : undefined}
            aria-describedby={showError ? "link-error" : undefined}
            onChange={(event) => setUrl(event.target.value.trim())}
          />
          {showError && (
            <p
              id="link-error"
              role="alert"
              className="text-small text-destructive"
            >
              Link harus diawali https://, http://, atau mailto:
            </p>
          )}
          <DialogFooter>
            <DialogClose asChild>
              <Button type="button" variant="outline">
                Batal
              </Button>
            </DialogClose>
            <Button type="submit">Tambah</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
