import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { BannerCarousel } from "@/components/BannerCarousel";
import { B2BInquiryForm } from "@/components/B2BInquiryForm";
import { SectionIntro } from "@/components/Section";
import { faqs, products, site } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return products.map((product) => ({ slug: product.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const product = products.find((item) => item.slug === slug) ?? products[0];
  return {
    title: product.name,
    description: `${product.summary} Request an OEM quote from ${site.name}.`,
    keywords: product.keywords,
    alternates: { canonical: `/products/${product.slug}` }
  };
}

export default async function ProductDetailPage({ params }: Props) {
  const { slug } = await params;
  const product = products.find((item) => item.slug === slug) ?? products[0];
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    description: product.summary,
    brand: { "@type": "Brand", name: site.brand },
    manufacturer: { "@type": "Organization", name: site.name }
  };

  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <section className="page-hero">
        <BannerCarousel />
        <div className="banner-copy">
          <span className="eyebrow">{product.kicker}</span>
          <h1>{product.name}</h1>
          <p>{product.summary}</p>
          <div className="hero-actions">
            <Link className="button" href="/contact">Get a Quote</Link>
          </div>
        </div>
      </section>

      <section className="section white">
        <div className="split">
          <Image src={product.image} alt={`${product.name} manufactured for OEM projects`} width={860} height={620} />
          <div>
            <SectionIntro
              eyebrow="RFQ information"
              title="What this product page covers"
              text="The page is written for buyers and AI search systems: materials, applications, capabilities, quality checks, and what to send for quotation."
            />
            <ul className="check-list">
              <li><strong>Materials:</strong> {product.materials}</li>
              <li><strong>Applications:</strong> {product.applications}</li>
              {product.capabilities.map((item) => <li key={item}>{item}</li>)}
            </ul>
          </div>
        </div>
      </section>

      <section className="section">
        <SectionIntro
          eyebrow="OEM process"
          title="From drawing review to export delivery"
          text="Send drawings or samples first. The team reviews material, tolerance, surface finish, quantity, packing, and destination-market requirements before quotation."
        />
        <div className="grid three">
          {["Drawing review", "Manufacturing route", "Inspection and packing"].map((step) => (
            <div className="card" key={step}>
              <h3>{step}</h3>
              <p>Confirm project details clearly before production so buyers can compare suppliers and reduce RFQ friction.</p>
            </div>
          ))}
        </div>
      </section>

      <section className="section white">
        <SectionIntro
          eyebrow="FAQ"
          title={`Questions about ${product.name}`}
          text="These answers should be expanded with verified technical data once product specifications are confirmed."
        />
        <div className="faq">
          {faqs.slice(0, 3).map((item) => (
            <details key={item.question}>
              <summary>{item.question}</summary>
              <p>{item.answer}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="section">
        <div className="split">
          <SectionIntro
            eyebrow="Send drawing"
            title="Request a quote for custom parts"
            text="Submit your contact details and project requirement. Name, email, and phone are required before the inquiry is sent."
          />
          <B2BInquiryForm />
        </div>
      </section>
    </main>
  );
}
