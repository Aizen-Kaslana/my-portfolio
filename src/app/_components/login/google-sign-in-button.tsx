"use client";

import { useState } from "react";
import { toast } from "sonner";

import { GoogleIcon } from "@/components/brand-icon";
import { Button } from "@/components/ui/button";
import { authClient } from "@/lib/auth-client";

export function GoogleSignInButton() {
  const [isLoading, setIsLoading] = useState(false);

  const signIn = async () => {
    setIsLoading(true);
    const { error } = await authClient.signIn.social({
      provider: "google",
      callbackURL: "/dashboard",
      errorCallbackURL: "/login",
    });
    if (!error) return;
    setIsLoading(false);
    toast.error("Google tidak bisa dihubungi. Coba lagi.");
  };

  return (
    <Button
      variant="outline"
      className="mt-8 w-full gap-3"
      disabled={isLoading}
      onClick={() => void signIn()}
    >
      <GoogleIcon />
      Masuk dengan Google
    </Button>
  );
}
