import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BackButton } from "@/components/BackButton";
import { BannerCarousel } from "@/components/BannerCarousel";
import { getAlternates, isLocale, Locale, locales } from "@/i18n/config";
import { getFactoryGallery, getFactoryGallerySlugs } from "@/lib/factoryGallery";

type Props = { params: Promise<{ locale: string; section: string }> };

export function generateStaticParams() {
  return locales.flatMap((locale) => getFactoryGallerySlugs().map((section) => ({ locale, section })));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale: rawLocale, section } = await params;
  const locale = isLocale(rawLocale) ? rawLocale : "en";
  const gallery = getFactoryGallery(section);

  if (!gallery) {
    return {};
  }

  return {
    title: `${gallery.title} | NINGBO TARGET`,
    description: gallery.summary,
    alternates: {
      canonical: `/${locale}/factory/${section}`,
      languages: getAlternates(`/factory/${section}`)
    }
  };
}

export default async function FactoryGalleryPage({ params }: Props) {
  const { locale: rawLocale, section } = await params;
  const locale = (isLocale(rawLocale) ? rawLocale : "en") as Locale;
  const gallery = getFactoryGallery(section);

  if (!gallery) {
    notFound();
  }

  return (
    <main>
      <section className="page-hero compact-hero">
        <BannerCarousel />
        <div className="banner-copy">
          <span className="eyebrow">Factory</span>
          <h1>{gallery.title}</h1>
          <p>{gallery.summary}</p>
          <div className="hero-actions">
            <Link className="button" href={`/${locale}/contact`}>Send Requirements</Link>
            <Link className="button secondary" href={`/${locale}/factory`}>Factory Page</Link>
          </div>
        </div>
      </section>
      <section className="section white">
        <div className="gallery-heading">
          <div className="section-intro gallery-intro">
            <span>{gallery.title}</span>
          </div>
          <BackButton fallbackHref={`/${locale}/factory`} label="Back" />
        </div>
        <div className={`product-gallery-grid factory-gallery-grid factory-gallery-grid-${section}`}>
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
