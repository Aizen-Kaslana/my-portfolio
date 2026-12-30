import { type Metadata } from "next";

import { GithubManager } from "@/app/_components/dashboard/github/github-manager";
import { PageHeader } from "@/app/_components/dashboard/page-header";
import { requireAdmin } from "@/server/better-auth/server";
import { api } from "@/trpc/server";

export const metadata: Metadata = { title: "GitHub" };

export default async function GithubPage() {
  await requireAdmin();

  return (
    <>
      <PageHeader title="GitHub" />
      <GithubManager initial={await api.github.getSettings()} />
    </>
  );
}
