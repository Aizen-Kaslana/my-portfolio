"use client";

import { Globe } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";

import { Button } from "@/components/ui/button";
import { Link, usePathname } from "@/i18n/navigation";

/** Tombol untuk mengganti bahasa halaman. */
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
      <Link href={pathname} locale={nextLocale} hrefLang={nextLocale}>
        <Globe aria-hidden="true" className="size-5" />
        ID / EN
        <span className="sr-only">{t("switchLanguage")}</span>
      </Link>
    </Button>
  );
}
