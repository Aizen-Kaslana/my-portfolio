import { LoaderCircle } from "lucide-react";

/** Pop up kecil selama proses berjalan. Klik ditahan supaya tidak terkirim dua kali. */
export function SavingDialog({ label }: { label: string }) {
  return (
    <div className="bg-foreground/20 animate-in fade-in fixed inset-0 z-50 flex cursor-wait items-center justify-center p-6 duration-200">
      <div
        role="status"
        className="bg-surface text-body flex items-center gap-4 rounded-xl border px-7 py-5 font-semibold shadow-lg"
      >
        <LoaderCircle
          aria-hidden="true"
          className="text-primary size-7 animate-spin"
        />
        {label}
      </div>
    </div>
  );
}
