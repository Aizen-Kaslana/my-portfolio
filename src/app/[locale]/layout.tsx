import { type Metadata } from "next";
import { notFound } from "next/navigation";
import { hasLocale, NextIntlClientProvider } from "next-intl";
import { setRequestLocale } from "next-intl/server";

import { env } from "@/env";
import { routing } from "@/i18n/routing";
import { RootDocument } from "@/layouts/root-document";
import { UserLayout } from "@/layouts/user-layout";
import { localize } from "@/lib/format";
import { publicApi } from "@/trpc/public";

type LocaleLayoutProps = Readonly<{
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}>;

/** Halaman dibuat saat pertama dibuka lalu disimpan, jadi build tidak membutuhkan database. */
export const generateStaticParams = () => [];

export async function generateMetadata({
  params,
}: LocaleLayoutProps): Promise<Metadata> {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();

  const { name, summaryId, summaryEn } = await publicApi.profile();

  return {
    metadataBase: new URL(env.NEXT_PUBLIC_APP_URL),
    title: { default: name, template: `%s | ${name}` },
    description: localize(locale, summaryId, summaryEn),
  };
}

export default async function LocaleLayout({
  children,
  params,
}: LocaleLayoutProps) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);
  const { name } = await publicApi.profile();

  return (
    <RootDocument lang={locale}>
      <NextIntlClientProvider>
        <UserLayout name={name}>{children}</UserLayout>
      </NextIntlClientProvider>
    </RootDocument>
  );
}
