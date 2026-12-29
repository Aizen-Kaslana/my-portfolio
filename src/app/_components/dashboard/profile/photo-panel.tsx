"use client";

import Image from "next/image";

import { Panel, PanelBody } from "@/app/_components/dashboard/panel";
import { Button } from "@/components/ui/button";
import { showPreviewNotice } from "@/lib/preview-notice";

export function PhotoPanel({ photoUrl }: { photoUrl: string | null }) {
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
          <Button
            type="button"
            variant="outline"
            onClick={() =>
              showPreviewNotice("Unggah foto baru aktif di tahap 3.")
            }
          >
            {photoUrl ? "Ganti foto" : "Unggah foto"}
          </Button>
          <p className="text-small text-muted-foreground mt-2">
            JPG, PNG, atau WebP, maks. 4 MB
          </p>
        </div>
      </PanelBody>
    </Panel>
  );
}
