import { ArrowLeft } from "lucide-react";
import { type ReactNode } from "react";

import { Link } from "@/i18n/navigation";

type BackLinkProps = { href: string; children: ReactNode };

export function BackLink({ href, children }: BackLinkProps) {
  return (
    <Link
      href={href}
      className="text-body text-primary hover:text-primary-hover inline-flex min-h-11 items-center gap-2 font-semibold"
    >
      <ArrowLeft aria-hidden="true" className="size-5" />
      {children}
    </Link>
  );
}
