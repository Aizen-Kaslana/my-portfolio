import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";

const lines = ["w-1/3", "w-full", "w-5/6", "w-2/3"];

function PanelSkeleton({ className }: { className?: string }) {
  return (
    <Card className={className}>
      <div className="bg-surface-tint h-15" />
      <div className="space-y-5 p-6">
        {lines.map((width) => (
          <div key={width} className={cn("bg-mist-1 h-5 rounded-sm", width)} />
        ))}
      </div>
    </Card>
  );
}

/** Kerangka halaman dashboard selama isinya dimuat. */
export function PageSkeleton() {
  return (
    <div role="status" data-loading-page className="animate-pulse">
      <span className="sr-only">Memuat halaman…</span>
      <div className="bg-mist-1 mt-3 h-5 w-48 rounded-sm" />
      <div className="bg-mist-1 mt-5 mb-6 h-10 w-64 rounded-md" />
      <div className="grid items-start gap-6 lg:grid-cols-[2fr_1fr]">
        <PanelSkeleton />
        <PanelSkeleton className="hidden lg:flex" />
        <PanelSkeleton />
      </div>
    </div>
  );
}
