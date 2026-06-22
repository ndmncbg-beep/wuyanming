import type { Metadata } from "next";
import { BannerCarousel } from "@/components/BannerCarousel";
import { B2BInquiryForm } from "@/components/B2BInquiryForm";
import { SectionIntro } from "@/components/Section";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description: "Contact Ningbo Target for OEM aluminum die casting parts, die casting parts, stamping parts, and CNC machining parts.",
  alternates: { canonical: "/contact" }
};

export default function ContactPage() {
  return (
    <main>
      <section className="page-hero">
        <BannerCarousel />
        <div className="banner-copy">
          <span className="eyebrow">Contact</span>
          <h1>Send drawings and request a quote</h1>
          <p>Share your drawings, target quantity, material, surface finish, and destination market for a clearer quotation.</p>
        </div>
      </section>
      <section className="section white">
        <div className="split">
          <div className="contact-info-card">
            <SectionIntro
              eyebrow="RFQ contact"
              title="Contact our sales team"
              text="Send your drawings, quantity, material request, and destination market for quotation support."
            />
            <div className="contact-info-list">
              <a href={`mailto:${site.email}`}>
                <span>Email</span>
                <strong>{site.email}</strong>
              </a>
              <a href={`https://wa.me/${site.whatsappDigits}`} target="_blank" rel="noreferrer">
                <span>WhatsApp</span>
                <strong>{site.whatsapp}</strong>
              </a>
              <a href={`tel:${site.phone.replace(/\s+/g, "")}`}>
                <span>Phone</span>
                <strong>{site.phone}</strong>
              </a>
              <div>
                <span>Address</span>
                <strong>{site.address}</strong>
              </div>
            </div>
            <p className="response-note">
              Response note: Our team will review your OEM/ODM metal parts project and reply with quotation support.
            </p>
          </div>
          <B2BInquiryForm />
        </div>
      </section>
    </main>
  );
}
