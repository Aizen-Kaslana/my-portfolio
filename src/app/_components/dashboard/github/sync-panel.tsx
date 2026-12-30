import { CircleAlert, CircleCheck, RotateCw } from "lucide-react";

import { Panel, PanelBody } from "@/app/_components/dashboard/panel";
import { Button } from "@/components/ui/button";
import { formatDate, formatTime } from "@/lib/format";

type SyncPanelProps = {
  /** `null` berarti belum pernah berhasil diambil. */
  fetchedAt: Date | null;
  isRefreshing: boolean;
  /** Alasan pengambilan terakhir gagal, `null` kalau tidak ada masalah. */
  problem: string | null;
  onRefresh: () => void;
};

export function SyncPanel({
  fetchedAt,
  isRefreshing,
  problem,
  onRefresh,
}: SyncPanelProps) {
  return (
    <Panel
      title="Sinkronisasi"
      action={
        <Button disabled={isRefreshing} onClick={onRefresh}>
          <RotateCw
            aria-hidden="true"
            className={isRefreshing ? "animate-spin" : undefined}
          />
          {isRefreshing ? "Memperbarui…" : "Perbarui sekarang"}
        </Button>
      }
    >
      <PanelBody className="md:py-5">
        {problem || !fetchedAt ? (
          <p className="text-destructive flex items-start gap-2 font-semibold">
            <CircleAlert
              aria-hidden="true"
              className="mt-0.5 size-5 shrink-0"
            />
            {problem ?? "Data belum pernah diambil"}
          </p>
        ) : (
          <p className="text-success flex items-center gap-2 font-semibold">
            <CircleCheck aria-hidden="true" className="size-5" />
            Data berhasil diperbarui
          </p>
        )}
        <p className="text-muted-foreground mt-4">
          {fetchedAt
            ? `Terakhir diambil pada ${formatDate(fetchedAt)}, ${formatTime(fetchedAt)}.`
            : "Panel GitHub belum ditampilkan di beranda."}
        </p>
      </PanelBody>
    </Panel>
  );
}
