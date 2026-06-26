import fs from "fs";
import path from "path";
import { blogPosts } from "./site";

const articleFiles: Record<string, string> = {
  "how-to-choose-aluminum-die-casting-manufacturer": "01-how-to-choose-aluminum-die-casting-manufacturer.md",
  "die-casting-vs-cnc-machining": "02-die-casting-vs-cnc-machining.md",
  "quality-control-checklist-custom-metal-parts": "03-quality-control-checklist-custom-metal-parts.md",
  "how-to-prepare-rfq-custom-aluminum-die-casting-parts":
    "04-how-to-prepare-rfq-custom-aluminum-die-casting-parts.md"
};

export function getBlogArticleSlugs() {
  return blogPosts.map((post) => post.slug);
}

export function getBlogArticle(slug: string) {
  const post = blogPosts.find((item) => item.slug === slug);
  const fileName = articleFiles[slug];

  if (!post || !fileName) {
    return null;
  }

  const filePath = path.join(process.cwd(), "content", "blog-seo", fileName);
  const content = fs.readFileSync(filePath, "utf8");

  return {
    ...post,
    content
  };
}
