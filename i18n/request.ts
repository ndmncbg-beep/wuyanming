import { getRequestConfig } from "next-intl/server";
import { defaultLocale, isLocale } from "./config";
import { messages } from "./messages";

export default getRequestConfig(async ({ requestLocale }) => {
  const locale = await requestLocale;
  const safeLocale = locale && isLocale(locale) ? locale : defaultLocale;

  return {
    locale: safeLocale,
    messages: messages[safeLocale]
  };
});
