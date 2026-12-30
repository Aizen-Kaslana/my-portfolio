import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

type UnsavedChangesDialogProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onLeave: () => void;
};

export function UnsavedChangesDialog({
  open,
  onOpenChange,
  onLeave,
}: UnsavedChangesDialogProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent showCloseButton={false} className="sm:max-w-121">
        <DialogHeader className="gap-3 text-left">
          <DialogTitle>Tinggalkan perubahan?</DialogTitle>
          <DialogDescription>
            Perubahan yang belum disimpan akan hilang.
          </DialogDescription>
        </DialogHeader>
        <DialogFooter className="mt-2">
          <DialogClose asChild>
            <Button variant="outline">Tetap di sini</Button>
          </DialogClose>
          <Button
            variant="destructive"
            onClick={() => {
              onOpenChange(false);
              onLeave();
            }}
          >
            Tinggalkan
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
