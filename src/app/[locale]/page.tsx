import { type Locale } from "next-intl";
import { setRequestLocale } from "next-intl/server";

import { ComingSoon } from "@/app/_components/landing/coming-soon";

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: Locale }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  return <ComingSoon />;
}
