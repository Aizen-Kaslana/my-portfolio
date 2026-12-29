import { useTranslations } from "next-intl";

import { Logo } from "@/components/logo";

/** Isi sementara tahap 1, diganti landing page di tahap 2. */
export function ComingSoon() {
  const t = useTranslations();

  return (
    <main className="flex min-h-svh flex-col items-center justify-center gap-3 p-6 text-center">
      <Logo className="size-12" />
      <h1 className="text-3xl font-bold">{t("Metadata.title")}</h1>
      <p className="text-muted-foreground">{t("Home.comingSoon")}</p>
    </main>
  );
}
