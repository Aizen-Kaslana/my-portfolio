import { defineRouting } from "next-intl/routing";

export const routing = defineRouting({
  locales: ["id", "en"],
  defaultLocale: "id",
  // Bahasa Indonesia tanpa awalan URL, bahasa Inggris di `/en`.
  localePrefix: "as-needed",
  // Bahasa tidak ditentukan dari pengaturan browser.
  localeDetection: false,
  // Bahasa disimpan di URL, bukan di cookie.
  localeCookie: false,
});
