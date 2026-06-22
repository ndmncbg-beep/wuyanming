import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { BannerCarousel } from "@/components/BannerCarousel";
import { FactoryImageCarousel } from "@/components/FactoryImageCarousel";
import { SectionIntro } from "@/components/Section";
import { getAlternates, isLocale, Locale } from "@/i18n/config";
import { getMessages } from "@/i18n/messages";
import { factoryFacts, faqs, site, strengths } from "@/lib/site";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale: rawLocale } = await params;
  const locale = isLocale(rawLocale) ? rawLocale : "en";
  const t = getMessages(locale);
  return {
    title: t.seo.homeTitle,
    description: t.seo.homeDescription,
    alternates: {
      canonical: `/${locale}`,
      languages: getAlternates("/")
    }
  };
}

export default async function LocalizedHomePage({ params }: Props) {
  const { locale: rawLocale } = await params;
  const locale = (isLocale(rawLocale) ? rawLocale : "en") as Locale;
  const t = getMessages(locale);

  return (
    <main>
      <section className="hero">
        <BannerCarousel />
        <div className="banner-copy">
          <span className="eyebrow">{t.home.eyebrow}</span>
          <h1>{t.home.h1}</h1>
          <p>{t.home.lead}</p>
          <div className="hero-actions">
            <Link className="button" href={`/${locale}/contact`}>{t.nav.quote}</Link>
          </div>
        </div>
        <aside className="hero-panel">
          <Image src="/assets/brief/product-aluminium-die-casting-parts34-banner.jpg" alt={t.products[0].alt} width={720} height={540} priority />
          <div className="metric-row">
            <div><strong>{site.founded}</strong><span>Founded</span></div>
            <div><strong>{site.factoryArea}</strong><span>Factory area</span></div>
            <div><strong>{site.employees}</strong><span>Team members</span></div>
          </div>
        </aside>
      </section>

      <section className="section">
        <div className="split">
          <div className="text-block">
            <SectionIntro eyebrow={t.labels.manufacturing} title={t.home.capabilityTitle} text={t.home.capabilityText} />
            <ul className="check-list capability-list">{strengths.map((item) => <li key={item}>{item}</li>)}</ul>
          </div>
          <FactoryImageCarousel />
        </div>
      </section>

      <section className="section white">
        <SectionIntro eyebrow="Factory Proof" title={t.home.applicationsTitle} text={t.home.applicationsText} />
        <div className="grid three home-proof-grid">
          {factoryFacts.filter((item) => item.label !== "Model").map((item) => (
            <div className="card dark" key={item.label}>
              <h3>{item.value}</h3>
              <p>{item.label}</p>
            </div>
          ))}
          <article className="card">
            <Image src="/assets/brief/factory/manufacturing-equipment/factory-Manufacturing equipment-02.jpg" alt="Manufacturing equipment at Ningbo Target" width={520} height={360} />
            <h3>Manufacturing Equipment</h3>
            <p>Production equipment helps buyers understand our manufacturing capability before sending drawings or samples.</p>
          </article>
          <article className="card">
            <Image src="/assets/brief/measurement-apparatus.png" alt="Measurement apparatus for quality control" width={520} height={360} />
            <h3>Quality Control</h3>
            <p>Measurement tools support dimensional checks, surface review, and pre-shipment quality control.</p>
          </article>
          <article className="card">
            <Image src="/assets/brief/certificate-ts16949.jpg" alt="TS16949 certificate for Ningbo Target" width={520} height={360} />
            <h3>Certificates</h3>
            <p>Available certificate materials help buyers review factory quality systems before cooperation.</p>
          </article>
        </div>
      </section>

      <section className="section">
        <SectionIntro eyebrow={t.labels.faq} title={t.home.faqTitle} text="Find quick answers before sending your RFQ." />
        <div className="faq">
          {faqs.map((item) => (
            <details key={item.question}><summary>{item.question}</summary><p>{item.answer}</p></details>
          ))}
        </div>
      </section>
    </main>
  );
}
