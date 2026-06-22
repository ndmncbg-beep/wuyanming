import { redirect } from "next/navigation";
import { getProductGallerySlugs } from "@/lib/productGallery";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return getProductGallerySlugs().map((slug) => ({ slug }));
}

export default async function ProductGalleryRedirectPage({ params }: Props) {
  const { slug } = await params;
  redirect(`/en/products/${slug}/more`);
}
