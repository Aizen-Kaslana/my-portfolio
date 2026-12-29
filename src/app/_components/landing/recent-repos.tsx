import { useLocale, useTranslations } from "next-intl";

import { formatDate } from "@/lib/format";
import { type GithubSummary } from "@/lib/types";

type RecentReposProps = { repos: GithubSummary["recentRepos"] };

export function RecentRepos({ repos }: RecentReposProps) {
  const t = useTranslations("Github");
  const locale = useLocale();

  return (
    <div className="lg:border-l lg:pl-8">
      <h3 className="text-subheading font-semibold">{t("recentRepos")}</h3>
      <ul className="text-small text-muted-foreground mt-2 md:mt-3">
        {repos.map((repo) => (
          <li
            key={repo.name}
            className="grid min-h-11 grid-cols-[1fr_auto] items-center gap-x-4 sm:grid-cols-[1fr_6rem_6rem] md:min-h-8"
          >
            <a
              href={repo.url}
              target="_blank"
              rel="noreferrer"
              className="text-primary flex min-h-11 items-center truncate text-base font-semibold hover:underline md:min-h-8"
            >
              {repo.name}
            </a>
            <span className="hidden sm:block">{repo.language}</span>
            <span className="text-right whitespace-nowrap">
              {formatDate(repo.pushedAt, locale)}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}
