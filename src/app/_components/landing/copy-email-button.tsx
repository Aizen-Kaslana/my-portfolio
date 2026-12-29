"use client";

import { Copy } from "lucide-react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";

type CopyEmailButtonProps = {
  email: string;
  label: string;
  copiedMessage: string;
  failedMessage: string;
};

export function CopyEmailButton({
  email,
  label,
  copiedMessage,
  failedMessage,
}: CopyEmailButtonProps) {
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      toast.success(copiedMessage);
    } catch {
      toast.error(failedMessage);
    }
  };

  return (
    <Button variant="outline" size="icon" aria-label={label} onClick={copy}>
      <Copy aria-hidden="true" className="size-5" />
    </Button>
  );
}
