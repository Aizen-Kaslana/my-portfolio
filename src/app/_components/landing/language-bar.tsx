import { useTranslations } from "next-intl";

import { type GithubSummary } from "@/lib/types";

const colors = [
  "bg-primary",
  "bg-success",
  "bg-input",
  "bg-mist-3",
  "bg-primary-hover",
];

type LanguageBarProps = { languages: GithubSummary["languages"] };

export function LanguageBar({ languages }: LanguageBarProps) {
  const t = useTranslations("Github");
  const items = languages.map(({ name, percent }, index) => ({
    label: name ?? t("others"),
    percent,
    color: name ? colors[index % colors.length] : "bg-foreground",
  }));

  return (
    <div className="lg:border-l lg:px-8">
      <h3 className="text-subheading font-semibold">{t("topLanguages")}</h3>
      <div
        aria-hidden="true"
        className="mt-5 flex h-3 overflow-hidden rounded-full"
      >
        {items.map(({ label, percent, color }) => (
          <div key={label} className={color} style={{ width: `${percent}%` }} />
        ))}
      </div>
      <ul className="mt-4 flex flex-wrap gap-x-5 gap-y-2">
        {items.map(({ label, percent, color }) => (
          <li key={label} className="text-small flex items-center gap-2">
            <span
              aria-hidden="true"
              className={`size-2.5 rounded-full ${color}`}
            />
            {label}
            <span className="text-muted-foreground">{percent}%</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
