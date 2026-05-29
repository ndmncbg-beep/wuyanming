import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { InquiryForm } from "@/components/InquiryForm";
import { SectionIntro } from "@/components/Section";
import { VerticalVideoShowcase } from "@/components/VerticalVideoShowcase";
import { getAlternates, isLocale, Locale } from "@/i18n/config";
import { getMessages } from "@/i18n/messages";
import { faqs, products as baseProducts, site } from "@/lib/site";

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
  const advantages = [
    "OEM/ODM customization from drawing or sample",
    "Industrial-grade quality control before shipment",
    "Export communication for overseas buyers",
    "Support for die casting, stamping, CNC machining, and secondary processing"
  ];
  const applications = ["Industrial equipment", "Machinery parts", "Outdoor hardware", "Custom assemblies"];

  return (
    <main>
      <section className="hero">
        <div>
          <span className="eyebrow">{t.home.eyebrow}</span>
          <h1>{t.home.h1}</h1>
          <p>{t.home.lead}</p>
          <div className="hero-actions">
            <Link className="button" href={`/${locale}/contact`}>{t.nav.quote}</Link>
            <Link className="button secondary" href={`/${locale}/downloads`}>{t.labels.downloadCatalog}</Link>
          </div>
        </div>
        <aside className="hero-panel">
          <Image src="/assets/ai-premium-die-casting-hero.png" alt={t.products[0].alt} width={720} height={540} priority />
          <div className="metric-row">
            <div><strong>2018</strong><span>Founded</span></div>
            <div><strong>40+</strong><span>Team members</span></div>
            <div><strong>OEM</strong><span>Custom parts</span></div>
          </div>
        </aside>
      </section>

      <VerticalVideoShowcase locale={locale} />

      <section className="section white">
        <SectionIntro eyebrow={t.labels.productCategories} title={t.home.productTitle} text={t.home.productText} />
        <div className="grid">
          {t.products.map((product, index) => (
            <article className="card" key={product.slug}>
              <Image src={baseProducts[index].image} alt={product.alt} width={520} height={360} />
              <h3>{product.name}</h3>
              <p>{product.summary}</p>
              <Link className="button secondary" href={`/${locale}/products/${product.slug}`}>{t.labels.viewDetails}</Link>
            </article>
          ))}
        </div>
      </section>

      <section className="section">
        <div className="split">
          <div className="text-block">
            <SectionIntro eyebrow={t.labels.manufacturing} title={t.home.capabilityTitle} text={t.home.capabilityText} />
            <ul className="check-list">{advantages.map((item) => <li key={item}>{item}</li>)}</ul>
          </div>
          <Image src="/assets/ai-quality-inspection.png" alt="NINGBO TARGET quality inspection for custom metal parts" width={820} height={960} />
        </div>
      </section>

      <section className="section white">
        <SectionIntro eyebrow={t.labels.applications} title={t.home.applicationsTitle} text={t.home.applicationsText} />
        <div className="grid three">
          {applications.map((item) => (
            <div className="card dark" key={item}>
              <h3>{item}</h3>
              <p>Custom metal components supplied to match drawings, materials, quantity, and destination-market requirements.</p>
            </div>
          ))}
        </div>
      </section>

      <section className="section">
        <SectionIntro eyebrow={t.labels.faq} title={t.home.faqTitle} text="Clear Q&A content supports SEO, GEO, AIO, and buyer conversion." />
        <div className="faq">
          {faqs.map((item) => (
            <details key={item.question}><summary>{item.question}</summary><p>{item.answer}</p></details>
          ))}
        </div>
      </section>

      <section className="section white">
        <div className="split">
          <SectionIntro eyebrow={t.labels.quote} title={t.home.quoteTitle} text={t.home.quoteText} />
          <InquiryForm compact />
        </div>
      </section>
    </main>
  );
}
