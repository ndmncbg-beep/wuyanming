import type { MetadataRoute } from "next";
import { locales } from "@/i18n/config";
import { products, site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = ["", "/products", "/applications", "/about", "/factory", "/cases", "/blog", "/downloads", "/contact", "/inquiry"];
  const productRoutes = products.map((product) => `/products/${product.slug}`);
  return locales.flatMap((locale) =>
    [...routes, ...productRoutes].map((route) => ({
      url: `${site.url}/${locale}${route}`,
      lastModified: new Date(),
      alternates: {
        languages: Object.fromEntries(locales.map((altLocale) => [altLocale, `${site.url}/${altLocale}${route}`]))
      }
    }))
  );
}
