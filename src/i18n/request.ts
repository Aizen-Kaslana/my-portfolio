import { hasLocale } from "next-intl";
import { getRequestConfig } from "next-intl/server";

import type idMessages from "../../messages/id.json";
import { routing } from "./routing";

export default getRequestConfig(async ({ requestLocale }) => {
  const requested = await requestLocale;
  const locale = hasLocale(routing.locales, requested)
    ? requested
    : routing.defaultLocale;

  const { default: messages } = (await import(
    `../../messages/${locale}.json`
  )) as { default: typeof idMessages };

  return { locale, messages };
});
