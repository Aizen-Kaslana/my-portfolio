import { defineRouting } from "next-intl/routing";

export const routing = defineRouting({
  locales: ["id", "en"],
  defaultLocale: "id",
  // Indonesia tanpa awalan URL, Inggris di /en.
  localePrefix: "as-needed",
  // `/` selalu berbahasa Indonesia, apa pun bahasa browser pengunjung.
  localeDetection: false,
  // Pilihan bahasa sudah ada di URL, jadi cookie tidak diperlukan.
  localeCookie: false,
});
