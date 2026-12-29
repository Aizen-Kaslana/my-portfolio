import { CodeXml } from "lucide-react";

import { cn } from "@/lib/utils";

/** Logo website. Selalu didampingi teks, jadi disembunyikan dari pembaca layar. */
export function Logo({ className }: { className?: string }) {
  return (
    <CodeXml
      aria-hidden="true"
      className={cn("text-primary size-6", className)}
    />
  );
}
