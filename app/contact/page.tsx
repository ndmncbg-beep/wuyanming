import type { Metadata } from "next";
import { InquiryForm } from "@/components/InquiryForm";
import { OpenStreetMapCard } from "@/components/OpenStreetMapCard";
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
        <span className="eyebrow">Contact</span>
        <h1>Send drawings and request a quote</h1>
        <p>Share your drawings, target quantity, material, surface finish, and destination market for a clearer quotation.</p>
      </section>
      <section className="section white">
        <OpenStreetMapCard />
        <div className="split">
          <div>
            <SectionIntro
              eyebrow="RFQ contact"
              title="Contact details are placeholders until confirmed"
              text="Replace the email, phone, WhatsApp, and address with verified company contact information before production launch."
            />
            <ul className="check-list">
              <li>Email: {site.email} (placeholder)</li>
              <li>WhatsApp: {site.whatsapp} (placeholder)</li>
              <li>Phone: {site.phone} (placeholder)</li>
              <li>Address: {site.address}</li>
            </ul>
          </div>
          <InquiryForm compact />
        </div>
      </section>
    </main>
  );
}
