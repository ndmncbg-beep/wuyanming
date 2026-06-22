import { redirect } from "next/navigation";
import { getFactoryGallerySlugs } from "@/lib/factoryGallery";

type Props = { params: Promise<{ section: string }> };

export function generateStaticParams() {
  return getFactoryGallerySlugs().map((section) => ({ section }));
}

export default async function FactoryGalleryRedirectPage({ params }: Props) {
  const { section } = await params;
  redirect(`/en/factory/${section}`);
}
