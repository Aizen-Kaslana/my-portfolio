import Link from "next/link";

import { EmptyState } from "@/components/empty-state";
import { Button } from "@/components/ui/button";

export default function DashboardNotFound() {
  return (
    <EmptyState
      titleAs="h1"
      title="Data tidak ditemukan"
      description="Mungkin sudah dihapus atau alamatnya salah."
      action={
        <Button asChild>
          <Link href="/dashboard">Kembali ke dashboard</Link>
        </Button>
      }
    />
  );
}
