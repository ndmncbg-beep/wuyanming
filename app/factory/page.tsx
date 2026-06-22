import type { Metadata } from "next";
import Image from "next/image";
import { BannerCarousel } from "@/components/BannerCarousel";
import { SectionIntro } from "@/components/Section";

export const metadata: Metadata = {
  title: "Factory & Quality Control",
  description: "Factory capability and quality-control page for Ningbo Target custom metal parts sourcing.",
  alternates: { canonical: "/factory" }
};

export default function FactoryPage() {
  return (
    <main>
      <section className="page-hero">
        <BannerCarousel />
        <div className="banner-copy">
          <span className="eyebrow">Factory & quality</span>
          <h1>Production capability should be shown with facts, not inflated claims</h1>
          <p>Use this page to add verified workshop photos, equipment, inspection steps, certificates, and packaging details.</p>
        </div>
      </section>
      <section className="section white">
        <div className="split">
          <Image src="/assets/brief/manufacturing-equipment.jpg" alt="Ningbo Target manufacturing equipment" width={820} height={960} />
          <div>
            <SectionIntro
              eyebrow="Quality-control structure"
              title="A practical checklist for custom part projects"
              text="Until certificates and equipment lists are confirmed, the page avoids fake badges and focuses on a transparent process."
            />
            <ul className="check-list">
              <li>Drawing and requirement review before quotation</li>
              <li>Material and process confirmation before production</li>
              <li>Dimension and surface checks before packing</li>
              <li>Export packaging and shipment coordination</li>
              <li>Certificates and reports added only after verification</li>
            </ul>
          </div>
        </div>
      </section>
    </main>
  );
}
