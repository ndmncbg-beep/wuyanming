import Image from "next/image";
import Link from "next/link";
import { Locale } from "@/i18n/config";
import { Messages } from "@/i18n/messages";
import { LanguageSwitcher } from "./LanguageSwitcher";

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
        { label: messages.nav.products, href: `/${locale}/products` },
        { label: messages.nav.applications, href: `/${locale}/applications` },
        { label: messages.nav.factory, href: `/${locale}/factory` },
        { label: messages.nav.blog, href: `/${locale}/blog` },
        { label: messages.nav.contact, href: `/${locale}/contact` }
      ]
    : [
        { label: "Home", href: "/" },
        { label: "Products", href: "/products" },
        { label: "Applications", href: "/applications" },
        { label: "Factory", href: "/factory" },
        { label: "Blog", href: "/blog" },
        { label: "Contact", href: "/contact" }
      ];

  return (
    <header className="site-header">
      <Link className="brand" href={`/${locale}`} aria-label="Ningbo Target home">
        <Image src="/assets/ningbo-target-logo.png" alt="NINGBO TARGET logo" width={150} height={48} priority />
      </Link>
      <nav className="nav" aria-label="Primary navigation">
        {nav.map((item) => (
          <Link key={item.href} href={item.href}>
            {item.label}
          </Link>
        ))}
      </nav>
      <LanguageSwitcher currentLocale={locale} currentPath={currentPath} />
      <Link className="quote-button" href={`/${locale}/contact`}>
        {messages?.nav.quote || "Get a Quote"}
      </Link>
    </header>
  );
}
