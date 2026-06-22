import type { Metadata } from "next";
import Link from "next/link";
import { BannerCarousel } from "@/components/BannerCarousel";
import { SectionIntro } from "@/components/Section";
import { blogPosts } from "@/lib/site";

export const metadata: Metadata = {
  title: "Blog",
  description: "SEO articles for aluminum die casting parts, die casting suppliers, CNC machining, and custom metal parts.",
  alternates: { canonical: "/blog" }
};

export default function BlogPage() {
  return (
    <main>
      <section className="page-hero">
        <BannerCarousel />
        <div className="banner-copy">
          <span className="eyebrow">SEO resources</span>
          <h1>Buyer-focused articles for SEO, AIO, and GEO visibility</h1>
          <p>These initial topics are structured as future content briefs and can be expanded into full articles.</p>
        </div>
      </section>
      <section className="section white">
        <SectionIntro
          eyebrow="First article cluster"
          title="Content that answers real purchasing questions"
          text="Prioritize useful buyer education over keyword stuffing. Each article should link to a relevant product or contact page."
        />
        <div className="grid three">
          {blogPosts.map((post) => (
            <article className="card" key={post.slug}>
              <h3>{post.title}</h3>
              <p>{post.excerpt}</p>
              <Link className="button" href={`/blog/${post.slug}`}>View More</Link>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
