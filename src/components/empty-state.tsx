import { FolderOpen } from "lucide-react";
import { type ReactNode } from "react";

type EmptyStateProps = {
  title: string;
  /** Gunakan `h1` jika mengisi seluruh halaman. */
  titleAs?: "h1" | "p";
  description?: string;
  action?: ReactNode;
};

export function EmptyState({
  title,
  titleAs: Title = "p",
  description,
  action,
}: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center px-6 py-20 text-center">
      <FolderOpen
        aria-hidden="true"
        className="text-primary size-16"
        strokeWidth={1.25}
      />
      <Title className="font-heading text-subheading mt-5 font-semibold">
        {title}
      </Title>
      {description && (
        <p className="text-body text-muted-foreground mt-1">{description}</p>
      )}
      {action && <div className="mt-5">{action}</div>}
    </div>
  );
}
