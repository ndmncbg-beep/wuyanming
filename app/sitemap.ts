import type { MetadataRoute } from "next";
import { locales } from "@/i18n/config";
import { getBlogArticleSlugs } from "@/lib/blogArticles";
import { getFactoryGallerySlugs } from "@/lib/factoryGallery";
import { products, site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = ["", "/products", "/about", "/factory", "/blog", "/contact", "/inquiry"];
  const productRoutes = products.map((product) => `/products/${product.slug}`);
  const productGalleryRoutes = products.map((product) => `/products/${product.slug}/more`);
  const factoryGalleryRoutes = getFactoryGallerySlugs().map((section) => `/factory/${section}`);
  const blogArticleRoutes = getBlogArticleSlugs().map((slug) => `/blog/${slug}`);
  const localizedRoutes = locales.flatMap((locale) =>
    [...routes, ...productRoutes, ...productGalleryRoutes, ...factoryGalleryRoutes, ...blogArticleRoutes].map((route) => ({
      url: `${site.url}/${locale}${route}`,
      lastModified: new Date(),
      alternates: {
        languages: Object.fromEntries(locales.map((altLocale) => [altLocale, `${site.url}/${altLocale}${route}`]))
      }
    }))
  );

  return [
    ...localizedRoutes,
    {
      url: `${site.url}/landing/die-casting-parts`,
      lastModified: new Date()
    }
  ];
}
