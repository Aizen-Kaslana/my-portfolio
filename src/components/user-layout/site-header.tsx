import { useTranslations } from "next-intl";

import { Logo } from "@/components/logo";
import { Link } from "@/i18n/navigation";
import { LanguageSwitch } from "./language-switch";
import { MobileMenu } from "./mobile-menu";
import { navItems } from "./nav-items";

export function SiteHeader({ name }: { name: string }) {
  const t = useTranslations("Nav");

  return (
    <header className="bg-surface border-b">
      <div className="container-page flex h-[5.4375rem] items-center justify-between gap-4">
        <Link
          href="/"
          className="font-heading text-subheading flex min-h-11 min-w-0 items-center gap-3 font-semibold"
        >
          <Logo className="shrink-0" />
          <span className="truncate">{name}</span>
        </Link>

        <div className="hidden shrink-0 items-center gap-9 lg:flex">
          <nav aria-label={t("label")} className="flex gap-9">
            {navItems.map(({ key, href }) => (
              <Link
                key={key}
                href={href}
                className="hover:text-primary flex min-h-11 items-center font-semibold"
              >
                {t(key)}
              </Link>
            ))}
          </nav>
          <LanguageSwitch />
        </div>

        <MobileMenu />
      </div>
    </header>
  );
}
