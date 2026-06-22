import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BackButton } from "@/components/BackButton";
import { BannerCarousel } from "@/components/BannerCarousel";
import { getAlternates, isLocale, Locale, locales } from "@/i18n/config";
import { getMessages } from "@/i18n/messages";
import { getProductGallery, getProductGallerySlugs } from "@/lib/productGallery";

type Props = { params: Promise<{ locale: string; slug: string }> };

export function generateStaticParams() {
  return locales.flatMap((locale) => getProductGallerySlugs().map((slug) => ({ locale, slug })));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale: rawLocale, slug } = await params;
  const locale = isLocale(rawLocale) ? rawLocale : "en";
  const gallery = getProductGallery(slug);

  if (!gallery) {
    return {};
  }

  return {
    title: `${gallery.product.name} Product Gallery | NINGBO TARGET`,
    description: `View more ${gallery.product.name} product photos from the uploaded company materials.`,
    alternates: {
      canonical: `/${locale}/products/${slug}/more`,
      languages: getAlternates(`/products/${slug}/more`)
    }
  };
}

export default async function ProductGalleryPage({ params }: Props) {
  const { locale: rawLocale, slug } = await params;
  const locale = (isLocale(rawLocale) ? rawLocale : "en") as Locale;
  const t = getMessages(locale);
  const gallery = getProductGallery(slug);

  if (!gallery) {
    notFound();
  }

  const product = t.products.find((item) => item.slug === slug) ?? t.products[0];

  return (
    <main>
      <section className="page-hero compact-hero">
        <BannerCarousel />
        <div className="banner-copy">
          <span className="eyebrow">{t.nav.products}</span>
          <h1>{product.name}</h1>
          <p>{product.summary}</p>
          <div className="hero-actions">
            <Link className="button" href={`/${locale}/contact`}>Send Requirements</Link>
            <Link className="button secondary" href={`/${locale}/products/${slug}`}>View Details</Link>
          </div>
        </div>
      </section>
      <section className="section white">
        <div className="gallery-heading">
          <div className="section-intro gallery-intro">
            <span>Product Gallery</span>
          </div>
          <BackButton fallbackHref={`/${locale}/products`} label="Back" />
        </div>
        <div className={`product-gallery-grid product-gallery-grid-${slug}`}>
          {gallery.images.map((image, index) => (
            <article className="product-gallery-card" key={image.src}>
              <Image src={image.src} alt={image.alt} width={760} height={560} priority={index < 4} />
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
