import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { SectionIntro } from "@/components/Section";
import { getAlternates, isLocale, Locale } from "@/i18n/config";
import { getMessages } from "@/i18n/messages";
import { blogPosts } from "@/lib/site";

type PageKind = "applications" | "about" | "factory" | "cases" | "blog" | "downloads";
type Props = { params: Promise<{ locale: string }> };

export const localizedPageMap = {
  applications: ["applicationsH1", "applicationsLead", "applications"],
  about: ["aboutH1", "aboutLead", "about"],
  factory: ["factoryH1", "factoryLead", "factory"],
  cases: ["casesH1", "casesLead", "cases"],
  blog: ["blogH1", "blogLead", "blog"],
  downloads: ["contactH1", "contactLead", "downloads"]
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
          <span className="eyebrow">{t.nav[path as keyof typeof t.nav] || path}</span>
          <h1>{h1}</h1>
          <p>{lead}</p>
        </section>
        <section className="section white">
          {kind === "about" ? (
            <div className="split">
              <SectionIntro eyebrow={t.nav.about} title={h1} text={lead} />
              <Image src="/assets/ai-founder-branded-rfq.png" alt="NINGBO TARGET founder RFQ support" width={720} height={520} />
            </div>
          ) : kind === "blog" ? (
            <div className="grid three">
              {blogPosts.slice(0, 3).map((post) => (
                <article className="card" key={post.slug}>
                  <h3>{post.title}</h3>
                  <p>{post.excerpt}</p>
                  <Link className="button secondary" href={`/${locale}/contact`}>{t.nav.quote}</Link>
                </article>
              ))}
            </div>
          ) : (
            <div className="split">
              <SectionIntro eyebrow={t.nav[path as keyof typeof t.nav] || path} title={h1} text={lead} />
              <Image src="/assets/ai-quality-inspection.png" alt="NINGBO TARGET custom metal parts quality inspection" width={820} height={620} />
            </div>
          )}
        </section>
      </main>
    );
  }

  return Page;
}
