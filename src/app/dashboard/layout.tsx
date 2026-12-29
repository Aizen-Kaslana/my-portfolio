import { type Metadata } from "next";

import { AppLayout } from "@/layouts/app-layout";
import { env } from "@/env";
import { RootDocument } from "@/layouts/root-document";
import { profile } from "@/lib/sample-data";

export const metadata: Metadata = {
  metadataBase: new URL(env.NEXT_PUBLIC_APP_URL),
  title: { default: "Dashboard", template: "%s | Dashboard" },
  robots: { index: false, follow: false },
};

// TODO tahap 3: periksa sesi dan email admin di sini (PRD bagian 10).
export default function DashboardLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <RootDocument lang="id">
      <AppLayout user={{ name: profile.name, photoUrl: profile.photoUrl }}>
        {children}
      </AppLayout>
    </RootDocument>
  );
}
