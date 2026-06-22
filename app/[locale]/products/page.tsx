import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { BannerCarousel } from "@/components/BannerCarousel";
import { SectionIntro } from "@/components/Section";
import { getAlternates, isLocale, Locale } from "@/i18n/config";
import { getMessages } from "@/i18n/messages";
import { products as baseProducts } from "@/lib/site";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale: rawLocale } = await params;
  const locale = isLocale(rawLocale) ? rawLocale : "en";
  const t = getMessages(locale);
  return {
    title: t.seo.productsTitle,
    description: t.seo.productsDescription,
    alternates: { canonical: `/${locale}/products`, languages: getAlternates("/products") }
  };
}

export default async function ProductsPage({ params }: Props) {
  const { locale: rawLocale } = await params;
  const locale = (isLocale(rawLocale) ? rawLocale : "en") as Locale;
  const t = getMessages(locale);

  return (
    <main>
      <section className="page-hero">
        <BannerCarousel />
        <div className="banner-copy">
          <span className="eyebrow">{t.nav.products}</span>
          <h1>{t.pages.productsH1}</h1>
          <p>{t.pages.productsLead}</p>
        </div>
      </section>
      <section className="section white">
        <SectionIntro eyebrow={t.labels.productCategories} title={t.home.productTitle} text={t.home.productText} />
        <div className="grid">
          {t.products.map((product, index) => (
            <article className={`card product-card-${product.slug}`} key={product.slug}>
              <Image src={baseProducts[index].image} alt={product.alt} width={520} height={360} />
              <h3>{product.name}</h3>
              <p>{product.summary}</p>
              <div className="card-actions">
                <Link className="button secondary" href={`/${locale}/products/${product.slug}`}>{t.labels.viewDetails}</Link>
                <Link className="button" href={`/${locale}/products/${product.slug}/more`}>View More</Link>
              </div>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
