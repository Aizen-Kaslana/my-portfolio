"use client";

import { Trash2 } from "lucide-react";
import { type ComponentProps } from "react";

import { ConfirmDialog } from "@/components/confirm-dialog";

type ConfirmDeleteDialogProps = Pick<
  ComponentProps<typeof ConfirmDialog>,
  "open" | "onOpenChange" | "title" | "description" | "onConfirm"
>;

/** Dialog konfirmasi sebelum menghapus data. */
export function ConfirmDeleteDialog(props: ConfirmDeleteDialogProps) {
  return <ConfirmDialog {...props} icon={Trash2} confirmLabel="Hapus" />;
}
