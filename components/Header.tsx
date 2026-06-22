import Image from "next/image";
import Link from "next/link";
import type { Locale } from "@/i18n/config";
import type { Messages } from "@/i18n/messages";
import { locales } from "@/i18n/config";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { MobileMenu } from "./MobileMenu";

export function Header({
  locale = "en",
  messages,
  currentPath = "/"
}: {
  locale?: Locale;
  messages?: Messages;
  currentPath?: string;
}) {
  const nav = messages
    ? [
        { label: messages.nav.home, href: `/${locale}` },
        { label: messages.nav.about, href: `/${locale}/about` },
        { label: messages.nav.products, href: `/${locale}/products` },
        { label: messages.nav.factory, href: `/${locale}/factory` },
        { label: messages.nav.blog, href: `/${locale}/blog` },
        { label: messages.nav.contact, href: `/${locale}/contact` }
      ]
    : [
        { label: "Home", href: "/" },
        { label: "About Us", href: "/about" },
        { label: "Products", href: "/products" },
        { label: "Factory", href: "/factory" },
        { label: "Blog", href: "/blog" },
        { label: "Contact", href: "/contact" }
      ];

  return (
    <header className="site-header">
      <Link className="brand" href={`/${locale}`} aria-label="Ningbo Target home">
        <Image src="/assets/brief/logo.png" alt="NINGBO TARGET logo" width={190} height={61} priority />
      </Link>
      <nav className="nav" aria-label="Primary navigation">
        {nav.map((item) => (
          <Link key={item.href} href={item.href}>
            {item.label}
          </Link>
        ))}
      </nav>
      {locales.length > 1 ? <LanguageSwitcher currentLocale={locale} currentPath={currentPath} /> : null}
      <Link className="quote-button" href={`/${locale}/contact`}>
        {messages?.nav.quote || "Get a Quote"}
      </Link>
      <MobileMenu nav={nav} quoteHref={`/${locale}/contact`} quoteLabel={messages?.nav.quote || "Get a Quote"} />
    </header>
  );
}
