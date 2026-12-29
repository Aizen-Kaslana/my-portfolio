import { type Metadata } from "next";

import { env } from "@/env";
import { RootDocument } from "@/layouts/root-document";

export const metadata: Metadata = {
  metadataBase: new URL(env.NEXT_PUBLIC_APP_URL),
  title: "Masuk",
  robots: { index: false, follow: false },
};

export default function LoginLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return <RootDocument lang="id">{children}</RootDocument>;
}
