"use client";

import { useMutationState } from "@tanstack/react-query";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef } from "react";

import { SavingDialog } from "@/components/saving-dialog";
import { useLoadingFavicon } from "@/hooks/use-loading-favicon";
import { finishNavigation, useActivity } from "@/lib/activity";

/** Pesan pop up menurut nama prosedur tRPC. Urutan dan sakelar sudah berubah di layar, jadi tanpa pop up. */
const getLabel = (procedure: string) => {
  if (procedure.startsWith("reorder") || procedure === "setFeatured")
    return null;
  if (procedure.startsWith("delete")) return "Menghapus…";
  if (procedure === "refresh") return "Mengambil data GitHub…";
  return "Menyimpan…";
};

const getProcedure = (mutationKey: readonly unknown[] | undefined) => {
  const path = mutationKey?.[0];
  return Array.isArray(path) ? String(path.at(-1)) : "";
};

/** Satu tempat untuk semua tanda proses: garis di atas halaman, ikon tab, dan pop up. */
export function ActivityIndicator() {
  const router = useRouter();
  const pathname = usePathname();
  const { isNavigating, tasks } = useActivity();
  const mutations = useMutationState({
    filters: { status: "pending" },
    select: ({ options }) => getProcedure(options.mutationKey),
  });
  const isMutating = mutations.length > 0;
  const wasMutating = useRef(false);

  useEffect(finishNavigation, [pathname]);

  // Halaman yang tersimpan di browser dibuang setelah ada perubahan, supaya tidak menampilkan data lama.
  useEffect(() => {
    if (wasMutating.current && !isMutating) router.refresh();
    wasMutating.current = isMutating;
  }, [isMutating, router]);

  const isBusy = isNavigating || isMutating || tasks.length > 0;
  useLoadingFavicon(isBusy);

  const label = tasks[0] ?? mutations.map(getLabel).find(Boolean);

  return (
    <>
      {isBusy && (
        <div
          aria-hidden="true"
          data-progress
          className="bg-mist-2 fixed inset-x-0 top-0 z-60 h-1 overflow-hidden"
        >
          <div className="bg-primary animate-progress h-full w-2/5 rounded-full motion-reduce:w-full motion-reduce:animate-none" />
        </div>
      )}
      {label && <SavingDialog label={label} />}
    </>
  );
}
