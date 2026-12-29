import { Panel } from "@/app/_components/dashboard/panel";
import { BrandIcon } from "@/components/brand-icon";
import { formatDate, formatNumber, formatTime } from "@/lib/format";
import { type GithubSummary } from "@/lib/types";

type GithubOverviewProps = { username: string; summary: GithubSummary };

export function GithubOverview({ username, summary }: GithubOverviewProps) {
  const stats = [
    { label: "Repo publik", value: formatNumber(summary.publicRepos) },
    { label: "Kontribusi setahun", value: formatNumber(summary.contributions) },
    {
      label: "Sinkronisasi terakhir",
      value: `${formatDate(summary.fetchedAt)} · ${formatTime(summary.fetchedAt)}`,
    },
  ];

  return (
    <Panel
      title="Ringkasan GitHub"
      icon={<BrandIcon name="github" className="text-muted-foreground" />}
      action={<p className="text-small text-muted-foreground">@{username}</p>}
    >
      <dl className="grid gap-4 p-4 sm:grid-cols-3 md:px-7 md:py-5">
        {stats.map(({ label, value }) => (
          <div key={label} className="sm:not-first:border-l sm:not-first:pl-6">
            <dt className="text-small text-muted-foreground">{label}</dt>
            <dd className="font-heading text-subheading lg:text-heading font-semibold">
              {value}
            </dd>
          </div>
        ))}
      </dl>
    </Panel>
  );
}
