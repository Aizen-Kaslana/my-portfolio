import { type ReactNode } from "react";

import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";

type FieldProps = {
  id: string;
  label: string;
  hint?: ReactNode;
  error?: string | null;
  className?: string;
  children: ReactNode;
};

/** Label, isian, dan pesan galat. Isian yang galat memakai `aria-describedby={`${id}-error`}`. */
export function Field({
  id,
  label,
  hint,
  error,
  className,
  children,
}: FieldProps) {
  return (
    <div className={cn("space-y-2", className)}>
      <div className="flex items-center justify-between gap-4">
        <Label htmlFor={id} className="text-base font-semibold">
          {label}
        </Label>
        {hint && (
          <span className="text-small text-muted-foreground">{hint}</span>
        )}
      </div>
      {children}
      {error && (
        <p
          id={`${id}-error`}
          role="alert"
          className="text-small text-destructive"
        >
          {error}
        </p>
      )}
    </div>
  );
}
