"use client";

import { FileText, Upload } from "lucide-react";

import { Panel, PanelBody } from "@/app/_components/dashboard/panel";
import { Button } from "@/components/ui/button";
import { showPreviewNotice } from "@/lib/preview-notice";
import { type Profile } from "@/lib/types";

export function CvPanel({
  cvIdUrl,
  cvEnUrl,
}: Pick<Profile, "cvIdUrl" | "cvEnUrl">) {
  const files = [
    { label: "CV Indonesia", url: cvIdUrl },
    { label: "CV Inggris", url: cvEnUrl },
  ];

  return (
    <Panel title="Daftar riwayat hidup">
      <PanelBody className="divide-y md:py-2">
        {files.map(({ label, url }) => (
          <div key={label} className="py-4">
            <h3 className="font-sans font-semibold">{label}</h3>
            <p className="text-muted-foreground mt-2 flex items-center gap-3">
              <FileText
                aria-hidden="true"
                className="text-primary size-5 shrink-0"
              />
              <span className="min-w-0 truncate">
                {url?.split("/").pop() ?? "Belum diunggah"}
              </span>
            </p>
            <Button
              type="button"
              variant="link"
              onClick={() =>
                showPreviewNotice("Unggah CV baru aktif di tahap 3.")
              }
            >
              <Upload aria-hidden="true" className="size-5" />
              Unggah CV baru
            </Button>
          </div>
        ))}
        <p className="text-small text-muted-foreground py-4">PDF, maks. 4 MB</p>
      </PanelBody>
    </Panel>
  );
}
