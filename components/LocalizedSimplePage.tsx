import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { BannerCarousel } from "@/components/BannerCarousel";
import { CompanyMapCard } from "@/components/CompanyMapCard";
import { FactoryImageCarousel } from "@/components/FactoryImageCarousel";
import { SectionIntro } from "@/components/Section";
import { getAlternates, isLocale, Locale } from "@/i18n/config";
import { getMessages } from "@/i18n/messages";
import { blogPosts, factoryFacts, site, strengths } from "@/lib/site";

type PageKind = "applications" | "about" | "factory" | "cases" | "blog" | "downloads";
type Props = { params: Promise<{ locale: string }> };

export const localizedPageMap = {
  applications: ["applicationsH1", "applicationsLead", "applications"],
  about: ["aboutH1", "aboutLead", "about"],
  factory: ["factoryH1", "factoryLead", "factory"],
  cases: ["casesH1", "casesLead", "cases"],
  blog: ["blogH1", "blogLead", "blog"],
  downloads: ["downloadsH1", "downloadsLead", "downloads"]
} as const;

export async function simplePageMetadata(kind: PageKind, { params }: Props): Promise<Metadata> {
  const { locale: rawLocale } = await params;
  const locale = isLocale(rawLocale) ? rawLocale : "en";
  const t = getMessages(locale);
  const [h1Key, leadKey, path] = localizedPageMap[kind];
  return {
    title: t.pages[h1Key as keyof typeof t.pages],
    description: t.pages[leadKey as keyof typeof t.pages],
    alternates: { canonical: `/${locale}/${path}`, languages: getAlternates(`/${path}`) }
  };
}

export function LocalizedSimplePage(kind: PageKind) {
  async function Page({ params }: Props) {
    const { locale: rawLocale } = await params;
    const locale = (isLocale(rawLocale) ? rawLocale : "en") as Locale;
    const t = getMessages(locale);
    const [h1Key, leadKey, path] = localizedPageMap[kind];
    const h1 = t.pages[h1Key as keyof typeof t.pages];
    const lead = t.pages[leadKey as keyof typeof t.pages];

    return (
      <main>
        <section className="page-hero">
          <BannerCarousel />
          <div className="banner-copy">
            <span className="eyebrow">{t.nav[path as keyof typeof t.nav] || path}</span>
            <h1>{h1}</h1>
            <p>{lead}</p>
          </div>
        </section>
        <section className="section white">
          {kind === "about" ? (
            <>
              <div className="split">
                <SectionIntro
                  eyebrow={site.position}
                  title="A source manufacturer for OEM/ODM metal parts projects"
                  text={`Ningbo Target serves importers, OEM manufacturers, contractors, and dealers in ${site.markets}. We support drawing-based OEM/ODM projects with product review, manufacturing coordination, inspection before shipment, export packaging, and clear communication for overseas buyers.`}
                />
                <FactoryImageCarousel />
              </div>
              <div className="grid three section-tight">
                {factoryFacts.filter((item) => item.label !== "Model").map((item) => (
                  <div className="card dark" key={item.label}>
                    <h3>{item.value}</h3>
                    <p>{item.label}</p>
                  </div>
                ))}
              </div>
              <ul className="check-list">{strengths.map((item) => <li key={item}>{item}</li>)}</ul>
              <div className="section-tight">
                <CompanyMapCard />
              </div>
            </>
          ) : kind === "factory" ? (
            <>
              <div className="grid three">
                <article className="card">
                  <Image src="/assets/brief/factory-workshop.jpg" alt="Ningbo Target workshop" width={520} height={360} />
                  <h3>Workshop</h3>
                  <p>Our workshop supports drawing-based OEM/ODM metal parts projects, from production preparation to batch manufacturing and shipment coordination.</p>
                  <Link className="button" href={`/${locale}/factory/workshop`}>View More</Link>
                </article>
                <article className="card">
                  <Image src="/assets/brief/factory/manufacturing-equipment/factory-Manufacturing equipment-03.jpg" alt="Manufacturing equipment" width={520} height={360} />
                  <h3>Manufacturing Equipment</h3>
                  <p>Manufacturing equipment helps buyers understand production capability before sending drawings or samples.</p>
                  <Link className="button" href={`/${locale}/factory/manufacturing-equipment`}>View More</Link>
                </article>
                <article className="card">
                  <Image src="/assets/brief/measurement-apparatus.png" alt="Measurement apparatus" width={520} height={360} />
                  <h3>Inspection</h3>
                  <p>Measurement apparatus content supports the industrial-grade quality control message.</p>
                  <Link className="button" href={`/${locale}/factory/inspection`}>View More</Link>
                </article>
              </div>
              <div className="split section-tight">
                <SectionIntro eyebrow="Certificate" title="Quality documents for buyer review" text="Available certificate materials help overseas buyers review factory quality systems before cooperation. Additional project documents can be provided according to the product requirement and quotation stage." />
                <div className="certificate-preview">
                  <Image src="/assets/brief/certificate-ts16949.jpg" alt="TS16949 certificate" width={720} height={520} />
                  <Link className="button" href={`/${locale}/factory/certificates`}>View More</Link>
                </div>
              </div>
            </>
          ) : kind === "blog" ? (
            <div className="grid three">
              {blogPosts.slice(0, 3).map((post) => (
                <article className="card" key={post.slug}>
                  <h3>{post.title}</h3>
                  <p>{post.excerpt}</p>
                  <Link className="button" href={`/${locale}/blog/${post.slug}`}>View More</Link>
                </article>
              ))}
            </div>
          ) : kind === "downloads" ? (
            <div className="split">
              <SectionIntro eyebrow={t.nav.downloads} title="Company catalog for purchasing review" text="Download the uploaded catalog before sending drawings, quantities, materials, and product requirements." />
              <div className="card dark">
                <h3>Ningbo Target Product Catalog</h3>
                <p>Use the catalog as a quick reference for company profile, product range, equipment, and certificates.</p>
                <Link className="button" href="/assets/brief/catalog.pdf" target="_blank">{t.labels.downloadCatalog}</Link>
              </div>
            </div>
          ) : (
            <div className="split">
              <SectionIntro eyebrow={t.nav[path as keyof typeof t.nav] || path} title={h1} text={lead} />
              <Image src="/assets/brief/measurement-apparatus.png" alt="NINGBO TARGET custom metal parts quality inspection" width={820} height={620} />
            </div>
          )}
        </section>
      </main>
    );
  }

  return Page;
}
