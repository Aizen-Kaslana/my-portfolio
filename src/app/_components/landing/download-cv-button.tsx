"use client";

import { Download } from "lucide-react";

import { Button } from "@/components/ui/button";
import { showPreviewNotice } from "@/lib/preview-notice";

type DownloadCvButtonProps = { label: string; notice: string };

/** Diganti tautan ke `/cv` di tahap 3, setelah file CV bisa diunggah. */
export function DownloadCvButton({ label, notice }: DownloadCvButtonProps) {
  return (
    <Button
      variant="outline"
      className="has-[>svg]:px-6"
      onClick={() => showPreviewNotice(notice)}
    >
      <Download aria-hidden="true" />
      {label}
    </Button>
  );
}
