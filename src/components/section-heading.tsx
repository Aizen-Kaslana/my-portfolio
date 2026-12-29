import { type ReactNode } from "react";

type SectionHeadingProps = { children: ReactNode; action?: ReactNode };

/** Judul section landing dengan garis biru di kiri dan tautan opsional di kanan. */
export function SectionHeading({ children, action }: SectionHeadingProps) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2">
      <h2 className="text-title before:bg-primary flex items-center gap-4 font-bold before:h-8 before:w-1 before:rounded-full">
        {children}
      </h2>
      {action}
    </div>
  );
}
