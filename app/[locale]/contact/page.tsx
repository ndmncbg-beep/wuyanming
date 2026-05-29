import type { Metadata } from "next";
import { InquiryForm } from "@/components/InquiryForm";
import { OpenStreetMapCard } from "@/components/OpenStreetMapCard";
import { SectionIntro } from "@/components/Section";
import { getAlternates, isLocale } from "@/i18n/config";
import { getMessages } from "@/i18n/messages";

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
        <span className="eyebrow">{t.nav.contact}</span>
        <h1>{t.pages.contactH1}</h1>
        <p>{t.pages.contactLead}</p>
      </section>
      <section className="section white">
        <OpenStreetMapCard />
        <div className="split">
          <SectionIntro eyebrow={t.labels.quote} title={t.home.quoteTitle} text={t.home.quoteText} />
          <InquiryForm compact />
        </div>
      </section>
    </main>
  );
}
