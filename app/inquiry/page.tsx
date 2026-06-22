import type { Metadata } from "next";
import Link from "next/link";
import { B2BInquiryForm } from "@/components/B2BInquiryForm";

export const metadata: Metadata = {
  title: "Get a Quote",
  description: "Submit a B2B inquiry for custom metal parts from Ningbo Target Machinery.",
  alternates: { canonical: "/inquiry" }
};

export default function InquiryPage() {
  return (
    <main className="inquiry-page">
      <section className="inquiry-intro">
        <span className="eyebrow">B2B RFQ form</span>
        <h1>Send Your Custom Metal Parts Inquiry</h1>
        <p>
          Share drawings, target quantity, material, finish, and destination market. The team can review the request
          and reply with clearer project questions before quotation.
        </p>
        <Link className="button secondary" href="/">
          Back to Website
        </Link>
      </section>
      <section className="inquiry-card">
        <div className="section-intro">
          <span>Get a quote</span>
          <h2>Required fields are marked clearly</h2>
          <p>Email and phone are checked before submission. A hidden anti-spam field helps block automated form abuse.</p>
        </div>
        <B2BInquiryForm />
      </section>
    </main>
  );
}
