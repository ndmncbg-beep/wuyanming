import type { Metadata } from "next";
import Link from "next/link";
import { SectionIntro } from "@/components/Section";

export const metadata: Metadata = {
  title: "Downloads",
  description: "Download catalog and RFQ preparation resources for Ningbo Target custom metal parts.",
  alternates: { canonical: "/downloads" }
};

export default function DownloadsPage() {
  return (
    <main>
      <section className="page-hero">
        <span className="eyebrow">Downloads</span>
        <h1>Catalog and RFQ files</h1>
        <p>Product catalog and specification documents can be added here after the final files are confirmed.</p>
      </section>
      <section className="section white">
        <SectionIntro
          eyebrow="Placeholder"
          title="Add verified PDFs before launch"
          text="The current brief says catalog download is required, but the final catalog file still needs to be confirmed."
        />
        <div className="card">
          <h3>Product Catalog</h3>
          <p>Placeholder: upload the English product catalog PDF, then link it here for buyers and ad landing pages.</p>
          <Link className="button" href="/contact">Request Catalog</Link>
        </div>
      </section>
    </main>
  );
}
