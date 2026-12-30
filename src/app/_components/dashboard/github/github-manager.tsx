"use client";

import { useState } from "react";
import { toast } from "sonner";

import { useUnsavedGuard } from "@/hooks/use-unsaved-guard";
import { applyOptimistic, showError } from "@/lib/optimistic";
import { type GithubSettings } from "@/lib/types";
import { api, type RouterOutputs } from "@/trpc/react";
import { AccountPanel } from "./account-panel";
import { ExcludedReposPanel } from "./excluded-repos-panel";
import { SyncPanel } from "./sync-panel";

type GithubManagerProps = { initial: RouterOutputs["github"]["getSettings"] };

export function GithubManager({ initial }: GithubManagerProps) {
  const query = api.useUtils().github.getSettings;
  const { data } = api.github.getSettings.useQuery(undefined, {
    initialData: initial,
  });
  const update = api.github.updateSettings.useMutation();
  const refresh = api.github.refresh.useMutation({
    onSuccess: async () => {
      await query.invalidate();
      toast.success("Data GitHub diperbarui.");
    },
    onError: (error) => {
      showError(error);
      void query.invalidate();
    },
  });
  const [isDirty, setIsDirty] = useState(false);
  const { dialog } = useUnsavedGuard(isDirty);

  const { username, includeForks, excludedRepos, repos, fetchedAt, problem } =
    data;
  const settings: GithubSettings = { username, includeForks, excludedRepos };

  const saveAccount = async (
    account: Pick<GithubSettings, "username" | "includeForks">,
  ) => {
    try {
      await update.mutateAsync({ ...settings, ...account });
      await query.invalidate();
      toast.success("Pengaturan GitHub disimpan.");
    } catch (error) {
      showError(error);
    }
  };

  const saveExcluded = (names: string[]) =>
    void applyOptimistic(
      query,
      { ...data, excludedRepos: names },
      () => update.mutateAsync({ ...settings, excludedRepos: names }),
      names.length > excludedRepos.length
        ? "Repo dikecualikan."
        : "Repo dihitung lagi.",
    );

  return (
    <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,512fr)_minmax(0,584fr)]">
      <div className="space-y-6">
        <AccountPanel
          key={`${username}-${includeForks}`}
          username={username}
          includeForks={includeForks}
          isSaving={update.isPending}
          onDirtyChange={setIsDirty}
          onSave={(account) => void saveAccount(account)}
        />
        <SyncPanel
          fetchedAt={fetchedAt}
          isRefreshing={refresh.isPending}
          problem={problem}
          onRefresh={() => refresh.mutate()}
        />
      </div>
      <ExcludedReposPanel
        excluded={excludedRepos}
        availableRepos={repos}
        onChange={saveExcluded}
      />
      {dialog}
    </div>
  );
}
