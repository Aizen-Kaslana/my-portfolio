import { Calendar } from "lucide-react";
import { useLocale } from "next-intl";

import { SectionHeading } from "@/components/section-heading";
import { formatPeriod, localize } from "@/lib/format";
import { type Experience } from "@/lib/types";

export function ExperienceSection({ items }: { items: Experience[] }) {
  const locale = useLocale();
  if (items.length === 0) return null;

  return (
    <section id="experience" className="section-gap container-page">
      <SectionHeading>Experience</SectionHeading>
      <ul className="mt-8 border-t">
        {items.map((item) => {
          const description = localize(
            locale,
            item.descriptionId,
            item.descriptionEn,
          );

          return (
            <li
              key={item.id}
              className="grid gap-x-6 gap-y-3 border-b py-8 md:grid-cols-[1fr_2fr] md:items-center"
            >
              <p className="text-body text-muted-foreground flex items-center gap-3">
                <Calendar aria-hidden="true" className="text-primary size-5" />
                {formatPeriod(item.startDate, item.endDate, locale)}
              </p>
              <div>
                <h3 className="text-subheading font-semibold">
                  {localize(locale, item.titleId, item.titleEn)}
                </h3>
                <p className="text-body text-muted-foreground mt-1">
                  {item.organization}
                </p>
                {description && (
                  <p className="text-muted-foreground mt-1 text-justify hyphens-auto">
                    {description}
                  </p>
                )}
              </div>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
