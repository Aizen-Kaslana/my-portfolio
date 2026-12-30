"use client";

import { useRef, useState, type ComponentProps } from "react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { trackTask } from "@/lib/activity";
import { MAX_UPLOAD_BYTES, uploadKinds, type UploadKind } from "@/lib/assets";
import { showError } from "@/lib/optimistic";

type UploadButtonProps = {
  kind: UploadKind;
  label: string;
  /** Slug atau judul project, menjadi nama folder sampul. */
  projectName?: string;
  onUploaded: (url: string) => void;
} & Pick<ComponentProps<typeof Button>, "variant" | "children">;

const upload = async (kind: UploadKind, file: File, projectName?: string) => {
  if (file.size > MAX_UPLOAD_BYTES)
    throw new Error("Ukuran file maksimal 4 MB.");
  const body = new FormData();
  body.set("kind", kind);
  body.set("file", file);
  if (projectName) body.set("project", projectName);
  const response = await fetch("/api/upload", { method: "POST", body });
  const result = (await response.json().catch(() => ({}))) as {
    url?: string;
    message?: string;
  };
  if (!result.url)
    throw new Error(result.message ?? "File gagal diunggah. Coba lagi.");
  return result.url;
};

/** Tombol untuk memilih dan mengunggah file. */
export function UploadButton({
  kind,
  label,
  projectName,
  onUploaded,
  variant,
  children,
}: UploadButtonProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [isUploading, setIsUploading] = useState(false);

  const handleFile = async (file: File | undefined) => {
    if (!file) return;
    setIsUploading(true);
    try {
      onUploaded(
        await trackTask("Mengunggah…", () => upload(kind, file, projectName)),
      );
      toast.success("File terunggah. Simpan form supaya terpakai.");
    } catch (error) {
      showError(error);
    } finally {
      setIsUploading(false);
      // Mengosongkan input agar file yang sama dapat dipilih ulang.
      if (inputRef.current) inputRef.current.value = "";
    }
  };

  const openPicker = () => {
    if (kind === "cover" && !projectName?.trim())
      showError(new Error("Isi judul project dulu sebelum mengunggah sampul."));
    else inputRef.current?.click();
  };

  return (
    <>
      <input
        ref={inputRef}
        type="file"
        accept={uploadKinds[kind].accept}
        aria-label={label}
        className="hidden"
        onChange={(event) => void handleFile(event.target.files?.[0])}
      />
      <Button
        type="button"
        variant={variant}
        disabled={isUploading}
        onClick={openPicker}
      >
        {isUploading ? "Mengunggah…" : children}
      </Button>
    </>
  );
}
