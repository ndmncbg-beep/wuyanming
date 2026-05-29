import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { InquiryForm } from "@/components/InquiryForm";
import { SectionIntro } from "@/components/Section";
import { getAlternates, isLocale, Locale, locales } from "@/i18n/config";
import { getMessages } from "@/i18n/messages";
import { products as baseProducts, site } from "@/lib/site";

type Props = { params: Promise<{ locale: string; slug: string }> };

export function generateStaticParams() {
  return locales.flatMap((locale) => baseProducts.map((product) => ({ locale, slug: product.slug })));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale: rawLocale, slug } = await params;
  const locale = isLocale(rawLocale) ? rawLocale : "en";
  const t = getMessages(locale);
  const product = t.products.find((item) => item.slug === slug) ?? t.products[0];
  return {
    title: product.name,
    description: `${product.summary} ${site.name}.`,
    alternates: {
      canonical: `/${locale}/products/${product.slug}`,
      languages: getAlternates(`/products/${product.slug}`)
    }
  };
}

export default async function ProductDetailPage({ params }: Props) {
  const { locale: rawLocale, slug } = await params;
  const locale = (isLocale(rawLocale) ? rawLocale : "en") as Locale;
  const t = getMessages(locale);
  const productIndex = t.products.findIndex((item) => item.slug === slug);
  const product = productIndex >= 0 ? t.products[productIndex] : t.products[0];
  const baseProduct = baseProducts[productIndex >= 0 ? productIndex : 0];

  return (
    <main>
      <section className="page-hero">
        <span className="eyebrow">{t.nav.products}</span>
        <h1>{product.name}</h1>
        <p>{product.summary}</p>
        <div className="hero-actions">
          <Link className="button" href={`/${locale}/contact`}>{t.nav.quote}</Link>
          <Link className="button secondary" href={`/${locale}/downloads`}>{t.labels.downloadCatalog}</Link>
        </div>
      </section>
      <section className="section white">
        <div className="split">
          <Image src={baseProduct.image} alt={product.alt} width={860} height={620} />
          <div>
            <SectionIntro
              eyebrow="RFQ information"
              title={t.home.capabilityTitle}
              text={t.home.capabilityText}
            />
            <ul className="check-list">
              {baseProduct.capabilities.map((item) => <li key={item}>{item}</li>)}
              <li>{baseProduct.materials}</li>
              <li>{baseProduct.applications}</li>
            </ul>
          </div>
        </div>
      </section>
      <section className="section">
        <div className="split">
          <SectionIntro eyebrow={t.labels.quote} title={t.home.quoteTitle} text={t.home.quoteText} />
          <InquiryForm compact />
        </div>
      </section>
    </main>
  );
}
