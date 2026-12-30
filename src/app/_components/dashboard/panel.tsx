import { type ReactNode } from "react";

import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";

type PanelProps = {
  title: ReactNode;
  icon?: ReactNode;
  action?: ReactNode;
  className?: string;
  children: ReactNode;
};

/** Kartu dashboard dengan judul dan tombol aksi. */
export function Panel({
  title,
  icon,
  action,
  className,
  children,
}: PanelProps) {
  return (
    <Card className={className}>
      <div className="bg-surface-tint flex min-h-15 flex-wrap items-center justify-between gap-x-4 gap-y-2 px-4 py-2 md:px-6">
        <h2 className="text-subheading text-primary-hover flex items-center gap-3 font-semibold">
          {icon}
          {title}
        </h2>
        {action}
      </div>
      {children}
    </Card>
  );
}

export function PanelBody({
  className,
  children,
}: {
  className?: string;
  children: ReactNode;
}) {
  return <div className={cn("p-4 md:p-6", className)}>{children}</div>;
}
