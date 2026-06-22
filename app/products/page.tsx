import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { BannerCarousel } from "@/components/BannerCarousel";
import { SectionIntro } from "@/components/Section";
import { products, site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Products",
  description:
    "Browse OEM aluminum die casting parts, die casting parts, metal stamping parts, and CNC machining parts from Ningbo Target.",
  alternates: { canonical: "/products" }
};

export default function ProductsPage() {
  return (
    <main>
      <section className="page-hero">
        <BannerCarousel />
        <div className="banner-copy">
          <span className="eyebrow">Products</span>
          <h1>Custom metal parts for export buyers</h1>
          <p>
            {site.brand} focuses on drawing-based custom metal parts for importers, OEM manufacturers, contractors, and dealers.
          </p>
        </div>
      </section>
      <section className="section white">
        <SectionIntro
          eyebrow="Categories"
          title="Start with the part type, then send drawings for review"
          text="Each category page is structured for SEO, AI search understanding, and RFQ conversion."
        />
        <div className="grid">
          {products.map((product) => (
            <article className={`card product-card-${product.slug}`} key={product.slug}>
              <Image src={product.image} alt={`${product.name} product example`} width={520} height={360} />
              <span className="eyebrow">{product.kicker}</span>
              <h3>{product.name}</h3>
              <p>{product.summary}</p>
              <div className="card-actions">
                <Link className="button secondary" href={`/products/${product.slug}`}>View Details</Link>
                <Link className="button" href={`/products/${product.slug}/more`}>View More</Link>
              </div>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
