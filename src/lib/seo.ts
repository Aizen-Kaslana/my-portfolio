import { type Metadata } from "next";

import { getPathname } from "@/i18n/navigation";
import { routing } from "@/i18n/routing";
import { type Language } from "./types";

const ogLocale = { id: "id_ID", en: "en_GB" } as const;

/** Menghasilkan alamat halaman untuk setiap bahasa. */
export const languagePaths = (path: string) =>
  Object.fromEntries(
    routing.locales.map((locale) => [
      locale,
      getPathname({ locale, href: path }),
    ]),
  ) as Record<Language, string>;

type PageMetadata = {
  locale: Language;
  /** Alamat tanpa awalan bahasa. */
  path: string;
  title: Metadata["title"];
  description: string;
  image?: string | null;
};

/** Menyusun metadata SEO untuk satu halaman. */
export const pageMetadata = ({
  locale,
  path,
  title,
  description,
  image,
}: PageMetadata): Metadata => {
  const paths = languagePaths(path);

  return {
    title,
    description,
    alternates: {
      canonical: paths[locale],
      languages: { ...paths, "x-default": paths[routing.defaultLocale] },
    },
    openGraph: {
      type: "website",
      locale: ogLocale[locale],
      url: paths[locale],
      images: [image ?? "/opengraph-image.png"],
    },
  };
};
