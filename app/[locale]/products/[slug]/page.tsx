import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { BannerCarousel } from "@/components/BannerCarousel";
import { B2BInquiryForm } from "@/components/B2BInquiryForm";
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
        <BannerCarousel />
        <div className="banner-copy">
          <span className="eyebrow">{t.nav.products}</span>
          <h1>{product.name}</h1>
          <p>{product.summary}</p>
          <div className="hero-actions">
            <Link className="button" href={`/${locale}/contact`}>{t.nav.quote}</Link>
          </div>
        </div>
      </section>
      <section className="section white">
        <div className={`product-detail-layout product-detail-layout-single product-detail-${product.slug}`}>
          <div className="product-detail-main">
            <div className="product-visual">
              <Image src={baseProduct.image} alt={product.alt} width={980} height={680} priority />
            </div>
            <div className="product-spec-block">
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
            <div className="product-info-grid">
              <article className="card">
                <h3>Manufacturing Route</h3>
                <p>Send your drawing or sample. We review material, quantity, surface finish, inspection points, packaging, and delivery needs before quotation.</p>
              </article>
              <article className="card">
                <h3>Buyer Fit</h3>
                <p>Built for importers, OEM manufacturers, contractors, dealers, and overseas B2B buyers sourcing custom metal parts from China.</p>
              </article>
            </div>
            <div className="product-form-panel">
              <SectionIntro eyebrow={t.labels.quote} title={t.home.quoteTitle} text={t.home.quoteText} />
              <B2BInquiryForm />
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
