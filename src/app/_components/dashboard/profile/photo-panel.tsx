"use client";

import Image from "next/image";

import { Panel, PanelBody } from "@/app/_components/dashboard/panel";
import { UploadButton } from "@/app/_components/dashboard/upload-button";
import { type ProfilePanelProps } from "./profile-form-values";

export function PhotoPanel({ values, onChange }: ProfilePanelProps) {
  const { photoUrl } = values;

  return (
    <Panel title="Foto profil">
      <PanelBody className="flex flex-wrap items-center gap-5 md:py-5">
        <div className="bg-mist-1 relative size-26 shrink-0 overflow-hidden rounded-full">
          {photoUrl && (
            <Image
              src={photoUrl}
              alt="Foto profil saat ini"
              fill
              sizes="104px"
              className="object-cover"
            />
          )}
        </div>
        <div>
          <UploadButton
            kind="photo"
            label="Pilih foto profil"
            variant="outline"
            onUploaded={(url) => onChange({ photoUrl: url })}
          >
            {photoUrl ? "Ganti foto" : "Unggah foto"}
          </UploadButton>
          <p className="text-small text-muted-foreground mt-2">
            JPG, PNG, atau WebP, maks. 4 MB
          </p>
        </div>
      </PanelBody>
    </Panel>
  );
}
