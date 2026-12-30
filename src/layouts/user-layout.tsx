import { useTranslations } from "next-intl";
import { type ReactNode } from "react";

import { SkipLink } from "@/components/skip-link";
import { SiteFooter } from "@/components/user-layout/site-footer";
import { SiteHeader } from "@/components/user-layout/site-header";

type UserLayoutProps = {
  name: string;
  children: ReactNode;
};

export function UserLayout({ name, children }: UserLayoutProps) {
  const t = useTranslations("Nav");

  return (
    <div className="flex min-h-svh flex-col">
      <SkipLink label={t("skip")} />
      <SiteHeader name={name} />
      <main id="isi" tabIndex={-1} className="flex-1 outline-none">
        {children}
      </main>
      <SiteFooter name={name} />
    </div>
  );
}
