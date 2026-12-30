import { type Metadata } from "next";

import { AppLayout } from "@/layouts/app-layout";
import { env } from "@/env";
import { RootDocument } from "@/layouts/root-document";
import { requireAdmin } from "@/server/better-auth/server";
import { api } from "@/trpc/server";

export const metadata: Metadata = {
  metadataBase: new URL(env.NEXT_PUBLIC_APP_URL),
  title: { default: "Dashboard", template: "%s | Dashboard" },
  robots: { index: false, follow: false },
};

export default async function DashboardLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const [{ email }, { name, photoUrl }] = await Promise.all([
    requireAdmin(),
    api.profile.get(),
  ]);

  return (
    <RootDocument lang="id">
      <AppLayout user={{ name, photoUrl, email }}>{children}</AppLayout>
    </RootDocument>
  );
}
