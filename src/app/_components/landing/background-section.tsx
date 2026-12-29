import { GraduationCap, UsersRound, type LucideIcon } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";

import { formatYears, localize } from "@/lib/format";
import { type Experience } from "@/lib/types";

type BackgroundSectionProps = {
  education: Experience[];
  organizations: Experience[];
};

/** Pendidikan dan organisasi, berdampingan mulai `md`. */
export function BackgroundSection({
  education,
  organizations,
}: BackgroundSectionProps) {
  const t = useTranslations("Background");
  if (education.length + organizations.length === 0) return null;

  return (
    <section className="bg-surface-tint bg-dots mt-2">
      <div className="container-page grid gap-10 py-12 md:grid-cols-2">
        <BackgroundColumn
          icon={GraduationCap}
          title={t("education")}
          items={education}
        />
        <BackgroundColumn
          icon={UsersRound}
          title={t("organization")}
          items={organizations}
        />
      </div>
    </section>
  );
}

type BackgroundColumnProps = {
  icon: LucideIcon;
  title: string;
  items: Experience[];
};

function BackgroundColumn({ icon: Icon, title, items }: BackgroundColumnProps) {
  const locale = useLocale();
  if (items.length === 0) return null;

  return (
    <div>
      <h2 className="text-heading flex items-center gap-3 font-semibold">
        <Icon aria-hidden="true" className="text-primary size-7" />
        {title}
      </h2>
      <ul className="mt-6 space-y-6">
        {items.map((item) => (
          <li key={item.id}>
            <h3 className="text-subheading font-semibold">
              {localize(locale, item.titleId, item.titleEn)}
            </h3>
            <p className="text-body text-muted-foreground mt-1">
              {item.organization}
            </p>
            <p className="text-small text-muted-foreground mt-1">
              {formatYears(item.startDate, item.endDate, locale)}
            </p>
          </li>
        ))}
      </ul>
    </div>
  );
}
