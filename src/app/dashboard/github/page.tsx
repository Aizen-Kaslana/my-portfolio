import { type Metadata } from "next";

import { AccountPanel } from "@/app/_components/dashboard/github/account-panel";
import { ExcludedReposPanel } from "@/app/_components/dashboard/github/excluded-repos-panel";
import { SyncPanel } from "@/app/_components/dashboard/github/sync-panel";
import { PageHeader } from "@/app/_components/dashboard/page-header";
import { githubSettings, githubSummary } from "@/lib/sample-data";

export const metadata: Metadata = { title: "GitHub" };

export default function GithubPage() {
  return (
    <>
      <PageHeader title="GitHub" />
      <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,512fr)_minmax(0,584fr)]">
        <div className="space-y-6">
          <AccountPanel
            username={githubSettings.username}
            includeForks={githubSettings.includeForks}
          />
          <SyncPanel fetchedAt={githubSummary.fetchedAt} />
        </div>
        <ExcludedReposPanel
          initial={githubSettings.excludedRepos}
          availableRepos={githubSummary.recentRepos.map((repo) => repo.name)}
        />
      </div>
    </>
  );
}
