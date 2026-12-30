"use client";

import { LogOut } from "lucide-react";
import { useState } from "react";

import { ConfirmDialog } from "@/components/confirm-dialog";
import { Button } from "@/components/ui/button";
import { trackTask } from "@/lib/activity";
import { authClient } from "@/lib/auth-client";
import { showError } from "@/lib/optimistic";
import { hasUnsavedChanges, setUnsavedChanges } from "@/lib/unsaved-changes";

/** Tombol keluar dari dashboard dengan dialog konfirmasi. */
export function SignOutButton({ labelClass }: { labelClass: string }) {
  const [open, setOpen] = useState(false);
  const [isSigningOut, setIsSigningOut] = useState(false);

  const signOut = async () => {
    setIsSigningOut(true);
    try {
      const { error } = await trackTask("Keluar…", () => authClient.signOut());
      if (error) throw new Error(error.message);
      // Mencegah peringatan bawaan browser karena pengguna sudah mengonfirmasi.
      setUnsavedChanges(false);
      // Memuat ulang halaman untuk membersihkan data dashboard.
      window.location.assign("/login");
    } catch {
      showError(new Error("Gagal keluar. Coba lagi."));
      setIsSigningOut(false);
    }
  };

  return (
    <>
      <Button
        variant="outline"
        title="Keluar"
        className="w-full md:px-0 lg:px-4"
        disabled={isSigningOut}
        onClick={() => setOpen(true)}
      >
        <LogOut aria-hidden="true" />
        <span className={labelClass}>Keluar</span>
      </Button>
      <ConfirmDialog
        open={open}
        onOpenChange={setOpen}
        icon={LogOut}
        title="Keluar dari dashboard?"
        description={
          open && hasUnsavedChanges()
            ? "Perubahan yang belum disimpan akan hilang, dan Anda perlu masuk lagi untuk mengubah isi web."
            : "Anda perlu masuk lagi untuk mengubah isi web."
        }
        confirmLabel="Keluar"
        onConfirm={() => void signOut()}
      />
    </>
  );
}
