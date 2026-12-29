"use client";

import { Globe } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";

import { Button } from "@/components/ui/button";
import { Link, usePathname } from "@/i18n/navigation";

/** Pindah bahasa tanpa meninggalkan halaman yang sedang dibuka (FR-18). */
export function LanguageSwitch() {
  const t = useTranslations("Nav");
  const pathname = usePathname();
  const nextLocale = useLocale() === "id" ? "en" : "id";

  return (
    <Button
      asChild
      variant="outline"
      className="border-border hover:border-primary px-3"
    >
      <Link
        href={pathname}
        locale={nextLocale}
        hrefLang={nextLocale}
        aria-label={t("switchLanguage")}
      >
        <Globe aria-hidden="true" className="size-5" />
        ID / EN
      </Link>
    </Button>
  );
}
