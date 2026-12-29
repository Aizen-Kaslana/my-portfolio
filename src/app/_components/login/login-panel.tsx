import { CircleAlert } from "lucide-react";

import { Logo } from "@/components/logo";
import { GoogleSignInButton } from "./google-sign-in-button";

export function LoginPanel({ hasError }: { hasError: boolean }) {
  return (
    <div className="flex w-full max-w-98.5 flex-col items-center text-center">
      <Logo className="size-12" />
      <h1 className="text-title mt-8 font-bold">Masuk ke dashboard</h1>
      <p className="text-muted-foreground mt-3">
        Gunakan akun Google yang terdaftar sebagai admin.
      </p>
      {hasError && (
        <p
          role="alert"
          className="text-destructive mt-4 flex items-center gap-2"
        >
          <CircleAlert aria-hidden="true" className="size-4.5 shrink-0" />
          Akun ini tidak terdaftar sebagai admin.
        </p>
      )}
      <GoogleSignInButton />
    </div>
  );
}
