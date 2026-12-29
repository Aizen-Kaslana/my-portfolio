"use client";

import { CircleCheck, RotateCw } from "lucide-react";

import { Panel, PanelBody } from "@/app/_components/dashboard/panel";
import { Button } from "@/components/ui/button";
import { formatDate, formatTime } from "@/lib/format";
import { showPreviewNotice } from "@/lib/preview-notice";

export function SyncPanel({ fetchedAt }: { fetchedAt: Date }) {
  return (
    <Panel
      title="Sinkronisasi"
      action={
        <Button
          onClick={() =>
            showPreviewNotice("Pengambilan data GitHub baru aktif di tahap 3.")
          }
        >
          <RotateCw aria-hidden="true" />
          Perbarui sekarang
        </Button>
      }
    >
      <PanelBody className="md:py-5">
        <p className="text-success flex items-center gap-2 font-semibold">
          <CircleCheck aria-hidden="true" className="size-5" />
          Data berhasil diperbarui
        </p>
        <p className="text-muted-foreground mt-4">
          Terakhir diambil pada {formatDate(fetchedAt)}, {formatTime(fetchedAt)}
          .
        </p>
      </PanelBody>
    </Panel>
  );
}
