import type { Metadata } from "next";
import { BannerCarousel } from "@/components/BannerCarousel";
import { B2BInquiryForm } from "@/components/B2BInquiryForm";
import { SectionIntro } from "@/components/Section";
import { getAlternates, isLocale } from "@/i18n/config";
import { getMessages } from "@/i18n/messages";
import { site } from "@/lib/site";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale: rawLocale } = await params;
  const locale = isLocale(rawLocale) ? rawLocale : "en";
  const t = getMessages(locale);
  return {
    title: t.seo.contactTitle,
    description: t.seo.contactDescription,
    alternates: { canonical: `/${locale}/contact`, languages: getAlternates("/contact") }
  };
}

export default async function ContactPage({ params }: Props) {
  const { locale: rawLocale } = await params;
  const locale = isLocale(rawLocale) ? rawLocale : "en";
  const t = getMessages(locale);
  return (
    <main>
      <section className="page-hero">
        <BannerCarousel />
        <div className="banner-copy">
          <span className="eyebrow">{t.nav.contact}</span>
          <h1>{t.pages.contactH1}</h1>
          <p>{t.pages.contactLead}</p>
        </div>
      </section>
      <section className="section white">
        <div className="split">
          <div className="contact-info-card">
            <SectionIntro eyebrow={t.labels.quote} title="Contact our sales team" text={t.home.quoteText} />
            <div className="contact-info-list">
              <a href={`mailto:${site.email}`}>
                <span>Email</span>
                <strong>{site.email}</strong>
              </a>
              <a href={`https://wa.me/${site.whatsappDigits}`} target="_blank" rel="noreferrer">
                <span>WhatsApp</span>
                <strong>{site.whatsapp}</strong>
              </a>
              <a href={`tel:${site.phone.replace(/\s+/g, "")}`}>
                <span>Phone</span>
                <strong>{site.phone}</strong>
              </a>
              <div>
                <span>Address</span>
                <strong>{site.address}</strong>
              </div>
            </div>
            <p className="response-note">
              Response note: Send your drawings, quantity, material request, and destination market. Our team will
              review your OEM/ODM metal parts project and reply with quotation support.
            </p>
          </div>
          <B2BInquiryForm />
        </div>
      </section>
    </main>
  );
}
