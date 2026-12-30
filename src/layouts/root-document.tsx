import "@/styles/globals.css";

import { type ReactNode } from "react";

import { ActivityIndicator } from "@/components/activity-indicator";
import { Toaster } from "@/components/ui/sonner";
import { fontVariables } from "@/lib/fonts";
import { TRPCReactProvider } from "@/trpc/react";

type RootDocumentProps = { lang: string; children: ReactNode };

/** Kerangka `<html>` bersama untuk halaman publik, login, dan dashboard. */
export function RootDocument({ lang, children }: RootDocumentProps) {
  return (
    <html lang={lang} className={fontVariables}>
      <body>
        <TRPCReactProvider>
          {children}
          <ActivityIndicator />
        </TRPCReactProvider>
        <Toaster position="top-right" offset={24} mobileOffset={16} />
      </body>
    </html>
  );
}
