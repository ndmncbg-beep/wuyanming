import { redirect } from "next/navigation";
import { getBlogArticleSlugs } from "@/lib/blogArticles";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return getBlogArticleSlugs().map((slug) => ({ slug }));
}

export default async function BlogArticleRedirectPage({ params }: Props) {
  const { slug } = await params;
  redirect(`/en/blog/${slug}`);
}
