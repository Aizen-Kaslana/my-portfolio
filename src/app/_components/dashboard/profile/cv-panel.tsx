"use client";

import { FileText, Upload } from "lucide-react";

import { Panel, PanelBody } from "@/app/_components/dashboard/panel";
import { UploadButton } from "@/app/_components/dashboard/upload-button";
import { getFileName } from "@/lib/assets";
import { type ProfilePanelProps } from "./profile-form-values";

export function CvPanel({ values, onChange }: ProfilePanelProps) {
  const files = [
    { key: "cvIdUrl", label: "CV Indonesia" },
    { key: "cvEnUrl", label: "CV Inggris" },
  ] as const;

  return (
    <Panel title="Daftar riwayat hidup">
      <PanelBody className="divide-y md:py-2">
        {files.map(({ key, label }) => {
          const url = values[key];
          return (
            <div key={key} className="py-4">
              <h3 className="font-sans font-semibold">{label}</h3>
              <p className="text-muted-foreground mt-2 flex items-center gap-3">
                <FileText
                  aria-hidden="true"
                  className="text-primary size-5 shrink-0"
                />
                <span className="min-w-0 truncate">
                  {url ? getFileName(url) : "Belum diunggah"}
                </span>
              </p>
              <UploadButton
                kind="cv"
                label={`Pilih file ${label}`}
                variant="link"
                onUploaded={(fileUrl) => onChange({ [key]: fileUrl })}
              >
                <Upload aria-hidden="true" className="size-5" />
                Unggah CV baru
              </UploadButton>
            </div>
          );
        })}
        <p className="text-small text-muted-foreground py-4">PDF, maks. 4 MB</p>
      </PanelBody>
    </Panel>
  );
}
