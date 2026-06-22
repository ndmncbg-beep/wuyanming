import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BannerCarousel } from "@/components/BannerCarousel";
import { MarkdownArticle } from "@/components/MarkdownArticle";
import { getAlternates, isLocale, Locale, locales } from "@/i18n/config";
import { getBlogArticle, getBlogArticleSlugs } from "@/lib/blogArticles";
import { site } from "@/lib/site";

type Props = { params: Promise<{ locale: string; slug: string }> };

export function generateStaticParams() {
  return locales.flatMap((locale) => getBlogArticleSlugs().map((slug) => ({ locale, slug })));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale: rawLocale, slug } = await params;
  const locale = isLocale(rawLocale) ? rawLocale : "en";
  const article = getBlogArticle(slug);

  if (!article) {
    return {};
  }

  return {
    title: `${article.title} | NINGBO TARGET`,
    description: article.excerpt,
    alternates: {
      canonical: `/${locale}/blog/${slug}`,
      languages: getAlternates(`/blog/${slug}`)
    }
  };
}

export default async function BlogArticlePage({ params }: Props) {
  const { locale: rawLocale, slug } = await params;
  const locale = (isLocale(rawLocale) ? rawLocale : "en") as Locale;
  const article = getBlogArticle(slug);

  if (!article) {
    notFound();
  }

  const articleUrl = `${site.url}/${locale}/blog/${article.slug}`;
  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title,
    description: article.excerpt,
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": articleUrl
    },
    author: {
      "@type": "Organization",
      name: site.name,
      url: site.url
    },
    publisher: {
      "@type": "Organization",
      name: site.name,
      logo: {
        "@type": "ImageObject",
        url: `${site.url}/assets/brief/logo.png`
      }
    },
    datePublished: "2026-06-22",
    dateModified: "2026-06-22"
  };

  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }} />
      <section className="page-hero compact-hero">
        <BannerCarousel />
        <div className="banner-copy">
          <span className="eyebrow">Buyer Guide</span>
          <h1>{article.title}</h1>
          <p>{article.excerpt}</p>
          <div className="hero-actions">
            <Link className="button" href={`/${locale}/contact`}>Send Requirements</Link>
            <Link className="button secondary" href={`/${locale}/blog`}>Back to Blog</Link>
          </div>
        </div>
      </section>
      <section className="section white">
        <article className="article-layout">
          <MarkdownArticle content={article.content} />
        </article>
      </section>
    </main>
  );
}
