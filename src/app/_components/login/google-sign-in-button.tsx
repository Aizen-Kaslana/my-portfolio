"use client";

import { GoogleIcon } from "@/components/brand-icon";
import { Button } from "@/components/ui/button";
import { showPreviewNotice } from "@/lib/preview-notice";

/** Disambungkan ke Better Auth di tahap 3. */
export function GoogleSignInButton() {
  return (
    <Button
      variant="outline"
      className="mt-8 w-full gap-3"
      onClick={() => showPreviewNotice("Login Google baru aktif di tahap 3.")}
    >
      <GoogleIcon />
      Masuk dengan Google
    </Button>
  );
}
