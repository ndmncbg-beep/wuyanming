import type { Metadata } from "next";
import Link from "next/link";
import { InquiryForm } from "@/components/InquiryForm";
import { SectionIntro } from "@/components/Section";

export const metadata: Metadata = {
  title: "Custom Die Casting Parts Landing Page",
  description: "Advertising landing page for custom aluminum die casting parts and OEM metal parts RFQs.",
  alternates: { canonical: "/landing/die-casting-parts" }
};

export default function DieCastingLandingPage() {
  return (
    <main>
      <section className="hero">
        <div>
          <span className="eyebrow">Ad landing page</span>
          <h1>Custom Die Casting Parts from Drawings</h1>
          <p>Send drawings, samples, or technical requirements. Get a practical RFQ discussion for aluminum die casting and OEM metal parts.</p>
          <div className="hero-actions">
            <Link className="button" href="#quote">Get a Quote</Link>
            <Link className="button secondary" href="/products/aluminum-die-casting-parts">View Product Details</Link>
          </div>
        </div>
        <div className="hero-panel" id="quote">
          <InquiryForm compact />
        </div>
      </section>
      <section className="section white">
        <SectionIntro
          eyebrow="Why this page exists"
          title="Prepared for Google Ads, Meta, and LinkedIn conversion tracking"
          text="Connect form submission events to the analytics stack during production launch."
        />
      </section>
    </main>
  );
}
