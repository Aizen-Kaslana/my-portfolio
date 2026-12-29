import { ExternalLink } from "lucide-react";
import { type ReactNode } from "react";

import { BrandIcon } from "@/components/brand-icon";
import { Button } from "@/components/ui/button";

type ProjectActionsProps = {
  repoUrl: string | null;
  demoUrl: string | null;
  /** Dipakai kalau repo dan demo sama-sama kosong. */
  fallback?: ReactNode;
};

/** Tombol GitHub dan Demo sesuai tabel variasi tombol (FR-11). */
export function ProjectActions({
  repoUrl,
  demoUrl,
  fallback = null,
}: ProjectActionsProps) {
  if (!repoUrl && !demoUrl) return fallback;

  return (
    <div className="grid auto-cols-fr grid-flow-col gap-3">
      {repoUrl && (
        <Button asChild variant="outline">
          <a href={repoUrl} target="_blank" rel="noreferrer">
            <BrandIcon name="github" className="w-4" />
            GitHub
          </a>
        </Button>
      )}
      {demoUrl && (
        <Button asChild>
          <a href={demoUrl} target="_blank" rel="noreferrer">
            <ExternalLink aria-hidden="true" />
            Demo
          </a>
        </Button>
      )}
    </div>
  );
}
