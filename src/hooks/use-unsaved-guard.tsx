"use client";

import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";

import { UnsavedChangesDialog } from "@/components/unsaved-changes-dialog";
import { setBackHandler } from "@/lib/back-guard";

/**
 * Meninggalkan form yang belum disimpan memunculkan peringatan (FR-28): lewat link, tombol Kembali,
 * menutup tab, atau aksi di dalam halaman yang dibungkus `guard`.
 */
export const useUnsavedGuard = (isDirty: boolean) => {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const leave = useRef<() => void>(() => undefined);
  const isLeaving = useRef(false);

  const ask = (action: () => void) => {
    leave.current = action;
    setOpen(true);
  };

  useEffect(() => {
    if (!isDirty) return;
    isLeaving.current = false;
    let isRestoring = false;

    const handleUnload = (event: BeforeUnloadEvent) => event.preventDefault();

    const handleClick = (event: MouseEvent) => {
      const link = (event.target as Element).closest?.("a");
      const isPlainClick =
        event.button === 0 &&
        !event.ctrlKey &&
        !event.metaKey &&
        !event.shiftKey;
      if (!link?.href || link.target === "_blank" || !isPlainClick) return;
      if (link.origin !== window.location.origin) return;
      event.preventDefault();
      event.stopPropagation();
      ask(() => router.push(link.pathname + link.search + link.hash));
    };

    // Batalkan perpindahan, lalu kembalikan alamatnya sambil bertanya.
    const handlePopState = (event: PopStateEvent) => {
      if (isLeaving.current) return;
      event.stopImmediatePropagation();
      if (isRestoring) {
        isRestoring = false;
        return;
      }
      isRestoring = true;
      window.history.forward();
      ask(() => {
        isLeaving.current = true;
        window.history.back();
      });
    };

    window.addEventListener("beforeunload", handleUnload);
    window.addEventListener("click", handleClick, true);
    setBackHandler(handlePopState);
    return () => {
      window.removeEventListener("beforeunload", handleUnload);
      window.removeEventListener("click", handleClick, true);
      setBackHandler(null);
    };
  }, [isDirty, router]);

  return {
    guard: (action: () => void) => (isDirty ? ask(action) : action()),
    dialog: (
      <UnsavedChangesDialog
        open={open}
        onOpenChange={setOpen}
        onLeave={() => leave.current()}
      />
    ),
  };
};
