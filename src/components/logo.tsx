import { CodeXml } from "lucide-react";

import { cn } from "@/lib/utils";

/** Logo website, disembunyikan dari pembaca layar. */
export function Logo({ className }: { className?: string }) {
  return (
    <CodeXml
      aria-hidden="true"
      className={cn("text-primary size-8", className)}
    />
  );
}
