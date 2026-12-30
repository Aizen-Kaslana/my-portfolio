import { CircleAlert } from "lucide-react";

import { Button } from "@/components/ui/button";

type ErrorStateProps = {
  title: string;
  description: string;
  actionLabel: string;
  onRetry: () => void;
};

export function ErrorState({
  title,
  description,
  actionLabel,
  onRetry,
}: ErrorStateProps) {
  return (
    <div
      role="alert"
      className="flex flex-col items-center px-6 py-20 text-center"
    >
      <CircleAlert
        aria-hidden="true"
        className="text-destructive size-16"
        strokeWidth={1.25}
      />
      <h1 className="font-heading text-subheading mt-5 font-semibold">
        {title}
      </h1>
      <p className="text-body text-muted-foreground mt-1">{description}</p>
      <Button className="mt-5" onClick={onRetry}>
        {actionLabel}
      </Button>
    </div>
  );
}
