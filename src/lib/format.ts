import { type Language } from "./types";

const intlLocale = { id: "id-ID", en: "en-GB" } as const;
const timeZone = "Asia/Jakarta";

/** Memilih teks sesuai bahasa, dengan teks Indonesia sebagai cadangan. */
export const localize = <T extends string | null>(
  language: Language,
  id: T,
  en: string | null,
) => (language === "en" && en ? en : id);

export const formatNumber = (value: number, language: Language = "id") =>
  new Intl.NumberFormat(intlLocale[language]).format(value);

export const formatDate = (date: Date, language: Language = "id") =>
  new Intl.DateTimeFormat(intlLocale[language], {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone,
  }).format(date);

/** Memformat tanggal untuk nama file, contoh: `2026-12-30`. */
export const formatFileDate = (date: Date) =>
  new Intl.DateTimeFormat("en-CA", {
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    timeZone,
  }).format(date);

export const formatTime = (date: Date) =>
  `${new Intl.DateTimeFormat("id-ID", {
    hour: "2-digit",
    minute: "2-digit",
    timeZone,
  }).format(date)}\u00a0WIB`;

const monthName = (month: string, language: Language) =>
  new Intl.DateTimeFormat(intlLocale[language], {
    month: "short",
    timeZone: "UTC",
  }).format(new Date(`${month}-01T00:00:00Z`));

/** Memformat bulan, contoh: `Jul 2026`. */
export const formatMonth = (month: string, language: Language = "id") =>
  `${monthName(month, language)} ${month.slice(0, 4)}`;

const ongoing = { id: "Sekarang", en: "Present" } as const;

/** Memformat periode, contoh: `Jul – Agu 2026`. */
export const formatPeriod = (
  start: string,
  end: string | null,
  language: Language = "id",
) => {
  if (!end) return `${formatMonth(start, language)} – ${ongoing[language]}`;
  if (start === end) return formatMonth(start, language);
  const from =
    start.slice(0, 4) === end.slice(0, 4)
      ? monthName(start, language)
      : formatMonth(start, language);
  return `${from} – ${formatMonth(end, language)}`;
};

/** Memformat rentang tahun, contoh: `2024 – Sekarang`. */
export const formatYears = (
  start: string,
  end: string | null,
  language: Language = "id",
) => {
  const from = start.slice(0, 4);
  const to = end ? end.slice(0, 4) : ongoing[language];
  return from === to ? from : `${from} – ${to}`;
};
