import { useLocale, useTranslations } from "next-intl";

import { BrandIcon } from "@/components/brand-icon";
import { Card } from "@/components/ui/card";
import { formatNumber } from "@/lib/format";
import { type GithubSummary } from "@/lib/types";
import { LanguageBar } from "./language-bar";
import { RecentRepos } from "./recent-repos";

export function GithubPanel({ summary }: { summary: GithubSummary }) {
  const t = useTranslations("Github");
  const locale = useLocale();
  const stats = [
    { label: t("publicRepos"), value: summary.publicRepos },
    { label: t("contributions"), value: summary.contributions },
  ];

  return (
    <section className="container-page relative z-10 pt-12">
      <Card className="p-6 lg:p-8">
        <div className="grid gap-8 md:grid-cols-[2fr_3fr] lg:grid-cols-[272fr_337fr_445fr] lg:gap-0">
          <div className="md:col-span-2 lg:col-span-1">
            <h2 className="text-subheading flex items-center gap-3 font-semibold">
              <BrandIcon name="github" className="w-7" />
              GitHub
            </h2>
            <dl className="mt-4 flex gap-6 lg:pr-6">
              {stats.map(({ label, value }) => (
                <div
                  key={label}
                  className="flex flex-col-reverse justify-end first:shrink-0"
                >
                  <dt className="text-small text-muted-foreground">{label}</dt>
                  <dd className="font-heading text-title text-primary font-bold">
                    {formatNumber(value, locale)}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
          <LanguageBar languages={summary.languages} />
          <RecentRepos repos={summary.recentRepos} />
        </div>
      </Card>
    </section>
  );
}
