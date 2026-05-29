import type { Metadata } from "next";
import Image from "next/image";
import { SectionIntro } from "@/components/Section";

export const metadata: Metadata = {
  title: "Applications",
  description: "Industrial applications for Ningbo Target custom die casting, stamping, and CNC machining parts.",
  alternates: { canonical: "/applications" }
};

const applications = [
  "Industrial equipment",
  "Machinery assemblies",
  "Outdoor hardware",
  "Custom OEM products",
  "Fittings and housings",
  "Precision metal components"
];

export default function ApplicationsPage() {
  return (
    <main>
      <section className="page-hero">
        <span className="eyebrow">Applications</span>
        <h1>Custom metal parts for practical industrial projects</h1>
        <p>Application pages help buyers understand fit, reduce wrong inquiries, and support long-tail SEO/AIO discovery.</p>
      </section>
      <section className="section white">
        <div className="split">
          <Image src="/assets/application-installation.jpg" alt="Metal part used in an outdoor installation application" width={760} height={560} />
          <div>
            <SectionIntro
              eyebrow="Use cases"
              title="Built around part function, environment, and assembly needs"
              text="Each future application page can connect product types, buyer pain points, RFQ requirements, and quality-control checks."
            />
            <ul className="check-list">
              {applications.map((item) => <li key={item}>{item}</li>)}
            </ul>
          </div>
        </div>
      </section>
    </main>
  );
}
