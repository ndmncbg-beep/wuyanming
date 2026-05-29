"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Locale, localeLabels, locales } from "@/i18n/config";

export function LanguageSwitcher({
  currentLocale
}: {
  currentLocale: Locale;
  currentPath?: string;
}) {
  const pathname = usePathname() || `/${currentLocale}`;
  const restPath = pathname.replace(new RegExp(`^/(${locales.join("|")})`), "") || "";

  return (
    <div className="language-switcher">
      <button className="language-trigger" type="button" aria-label="Select language">
        {currentLocale.toUpperCase()}
      </button>
      <div className="language-menu">
        {locales.map((locale) => (
          <Link
            key={locale}
            className={locale === currentLocale ? "active" : ""}
            href={`/${locale}${restPath}`}
            hrefLang={locale}
          >
            <span>{locale.toUpperCase()}</span>
            {localeLabels[locale]}
          </Link>
        ))}
      </div>
    </div>
  );
}
