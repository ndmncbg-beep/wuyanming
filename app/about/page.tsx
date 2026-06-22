import type { Metadata } from "next";
import Image from "next/image";
import { BannerCarousel } from "@/components/BannerCarousel";
import { SectionIntro } from "@/components/Section";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "About Us",
  description: "About Ningbo Target Machinery Co., Ltd., an OEM and ODM custom metal parts supplier in Ningbo, China.",
  alternates: { canonical: "/about" }
};

export default function AboutPage() {
  return (
    <main>
      <section className="page-hero">
        <BannerCarousel />
        <div className="banner-copy">
          <span className="eyebrow">About Ningbo Target</span>
          <h1>OEM and ODM metal parts support for overseas buyers</h1>
          <p>{site.name} serves importers, OEM manufacturers, contractors, and dealers with practical custom metal parts sourcing.</p>
        </div>
      </section>
      <section className="section white">
        <div className="split">
          <div>
            <SectionIntro
              eyebrow="Company profile"
              title="A focused B2B supplier for custom metal parts"
              text="The current website uses verified brief information only: founded in 2009, based in Ningbo, focused on OEM/ODM metal parts, and serving major overseas markets."
            />
            <ul className="check-list">
              <li>Company: {site.name}</li>
              <li>Brand: {site.brand}</li>
              <li>Main products: die casting parts, aluminum die casting parts, stamping parts, CNC machining parts</li>
              <li>Target markets: {site.markets}</li>
            </ul>
          </div>
          <Image src="/assets/brief/factory-workshop.jpg" alt="Ningbo Target factory workshop" width={720} height={900} />
        </div>
      </section>
      <section className="section">
        <SectionIntro
          eyebrow="Founder note"
          title="Clear communication before production matters"
          text="For custom metal parts, the most important work happens before production: drawings, material, quantity, tolerance, surface finish, packing, and delivery requirements must be confirmed clearly."
        />
      </section>
    </main>
  );
}
