import type { Metadata } from "next";
import Link from "next/link";
import { BannerCarousel } from "@/components/BannerCarousel";
import { InquiryForm } from "@/components/InquiryForm";
import { SectionIntro } from "@/components/Section";

export const metadata: Metadata = {
  title: "Custom Aluminum Die Casting Parts from Drawings",
  description: "Advertising landing page for OEM aluminum die casting parts, custom auto parts, LED radiators, and lamp heatsinks.",
  alternates: { canonical: "/landing/die-casting-parts" }
};

export default function DieCastingLandingPage() {
  return (
    <main>
      <section className="hero">
        <BannerCarousel />
        <div className="banner-copy">
          <span className="eyebrow">Advertising landing page</span>
          <h1>Custom Aluminum Die Casting Parts from Drawings</h1>
          <p>Send drawings, samples, country, quantity, and product requirements. Kenny Woo and the Ningbo Target team will review your RFQ for OEM/ODM manufacturing support.</p>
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
          eyebrow="Conversion focus"
          title="Prepared for Google Ads and B2B RFQ conversion tracking"
          text="This page is built for paid traffic with one clear action: collect buyer country, drawing, product requirement, email, WhatsApp, and message."
        />
      </section>
    </main>
  );
}
