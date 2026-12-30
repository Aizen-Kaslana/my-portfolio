import { ArrowRight, Download } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
// import Image from "next/image";

import { Button } from "@/components/ui/button";
import { HeroWaves } from "@/components/waves";
import { Link } from "@/i18n/navigation";
import { localize } from "@/lib/format";
import { type Profile } from "@/lib/types";

export function Hero({ profile }: { profile: Profile }) {
  const t = useTranslations("Hero");
  const locale = useLocale();
  const hasCv = localize(locale, profile.cvIdUrl, profile.cvEnUrl);

  return (
    <section className="bg-surface-tint relative overflow-hidden">
      <HeroWaves className="absolute inset-x-0 bottom-0 h-32 md:h-56" />
      <div className="container-page relative flex flex-col gap-8 pt-10 pb-40 md:flex-row md:items-center md:justify-between md:pt-12 md:pb-44">
        <div className="order-2 w-full md:order-1">
          <p className="text-body text-primary before:bg-primary flex items-center gap-3 font-semibold before:h-0.5 before:w-9">
            {t("greeting")}
          </p>
          <h1 className="lg:text-display mt-3 text-[2.5rem] leading-11 font-bold tracking-tight lg:leading-16">
            {profile.name}
          </h1>
          <p className="font-heading lg:text-title text-primary mt-2 text-2xl font-bold">
            {localize(locale, profile.headlineId, profile.headlineEn)}
          </p>
          <p className="text-body text-muted-foreground mt-6 text-justify hyphens-auto">
            {localize(locale, profile.summaryId, profile.summaryEn)}
          </p>
          <div className="mt-7 flex flex-wrap gap-4">
            <Button asChild className="has-[>svg]:px-6">
              <Link href="/#project">
                {t("viewProjects")}
                <ArrowRight aria-hidden="true" />
              </Link>
            </Button>
            {hasCv && (
              <Button asChild variant="outline" className="has-[>svg]:px-6">
                <a href={locale === "en" ? "/cv?lang=en" : "/cv"} download>
                  <Download aria-hidden="true" />
                  {t("downloadCv")}
                </a>
              </Button>
            )}
          </div>
        </div>

        {/* Foto profil disembunyikan sementara. Aktifkan kembali beserta impor `Image` di atas.
        {profile.photoUrl && (
          <div className="border-surface relative order-1 size-48 shrink-0 overflow-hidden rounded-full border-8 md:order-2 md:size-72 lg:mr-6 lg:size-100">
            <Image
              src={profile.photoUrl}
              alt={t("photoAlt", { name: profile.name })}
              fill
              priority
              sizes="(width >= 1024px) 400px, (width >= 768px) 288px, 192px"
              className="object-cover"
            />
          </div>
        )}
        */}
      </div>
    </section>
  );
}
