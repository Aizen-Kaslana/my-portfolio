import { ConfirmDialog } from "@/components/confirm-dialog";

type UnsavedChangesDialogProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onLeave: () => void;
};

/** Dialog peringatan sebelum meninggalkan perubahan yang belum disimpan. */
export function UnsavedChangesDialog({
  onLeave,
  ...props
}: UnsavedChangesDialogProps) {
  return (
    <ConfirmDialog
      {...props}
      title="Tinggalkan perubahan?"
      description="Perubahan yang belum disimpan akan hilang."
      cancelLabel="Tetap di sini"
      confirmLabel="Tinggalkan"
      onConfirm={onLeave}
    />
  );
}
