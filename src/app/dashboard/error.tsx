"use client";

import { ErrorState } from "@/components/error-state";

/** Tampilan galat untuk halaman dashboard. */
export default function DashboardError() {
  return (
    <ErrorState
      title="Halaman gagal dimuat"
      description="Terjadi kesalahan di server. Data yang sudah disimpan tetap aman."
      actionLabel="Muat ulang"
      onRetry={() => window.location.reload()}
    />
  );
}
