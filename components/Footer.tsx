import Link from "next/link";
import { Locale } from "@/i18n/config";
import { Messages } from "@/i18n/messages";
import { site } from "@/lib/site";
import { SocialIcons } from "./SocialIcons";

export function Footer({ locale = "en", messages }: { locale?: Locale; messages?: Messages }) {
  const nav = messages
    ? [
        { label: messages.nav.home, href: `/${locale}` },
        { label: messages.nav.about, href: `/${locale}/about` },
        { label: messages.nav.products, href: `/${locale}/products` },
        { label: messages.nav.factory, href: `/${locale}/factory` },
        { label: messages.nav.blog, href: `/${locale}/blog` },
        { label: messages.nav.contact, href: `/${locale}/contact` }
      ]
    : [];

  return (
    <footer className="footer">
      <div>
        <strong>{site.brand}</strong>
        <p>{messages?.seo.homeDescription || site.description}</p>
      </div>
      <div>
        <span className="footer-title">Pages</span>
        {nav.map((item) => (
          <Link key={item.href} href={item.href}>
            {item.label}
          </Link>
        ))}
      </div>
      <div>
        <span className="footer-title">Contact</span>
        <p>Contact: {site.contactName}</p>
        <p>Email: {site.email}</p>
        <p>Phone / WhatsApp: {site.whatsapp}</p>
        <p>{site.address}</p>
        <SocialIcons />
      </div>
    </footer>
  );
}
