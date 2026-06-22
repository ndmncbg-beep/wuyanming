import fs from "fs";
import path from "path";

export const factoryGalleries = [
  {
    slug: "workshop",
    title: "Workshop",
    summary:
      "Review workshop that show the production environment for OEM/ODM metal parts projects.",
    directory: path.join("factory", "workshop"),
    publicPath: "/assets/brief/factory/workshop"
  },
  {
    slug: "manufacturing-equipment",
    title: "Manufacturing Equipment",
    summary:
      "Review manufacturing equipment for a clearer understanding of factory production capability.",
    directory: path.join("factory", "manufacturing-equipment"),
    publicPath: "/assets/brief/factory/manufacturing-equipment"
  },
  {
    slug: "inspection",
    title: "Inspection",
    summary:
      "Review measurement apparatus used for inspection, dimensional checks, and quality control.",
    directory: path.join("factory", "measurement-apparatus"),
    publicPath: "/assets/brief/factory/measurement-apparatus"
  },
  {
    slug: "certificates",
    title: "Certificate",
    summary:
      "Review certificate that support supplier qualification and buyer confidence.",
    directory: "certificates",
    publicPath: "/assets/brief/certificates"
  }
];

export function getFactoryGallerySlugs() {
  return factoryGalleries.map((gallery) => gallery.slug);
}

export function getFactoryGallery(slug: string) {
  const gallery = factoryGalleries.find((item) => item.slug === slug);

  if (!gallery) {
    return null;
  }

  const absolutePath = path.join(process.cwd(), "public", "assets", "brief", gallery.directory);
  const certificateOrder = ["certificate-TS16949.jpg", "certificate-EPC.jpg", "certificate-QC.jpg"];
  const files = fs
    .readdirSync(absolutePath)
    .filter((file) => /\.(jpg|jpeg|png|webp|gif)$/i.test(file))
    .sort((a, b) => {
      if (slug === "certificates") {
        const aIndex = certificateOrder.indexOf(a);
        const bIndex = certificateOrder.indexOf(b);

        if (aIndex !== -1 || bIndex !== -1) {
          return (aIndex === -1 ? Number.MAX_SAFE_INTEGER : aIndex) - (bIndex === -1 ? Number.MAX_SAFE_INTEGER : bIndex);
        }
      }

      return a.localeCompare(b, "en", { numeric: true });
    });

  return {
    ...gallery,
    images: files.map((file) => ({
      src: `${gallery.publicPath}/${file}`,
      alt: `${gallery.title} image ${file.replace(/\.[^.]+$/, "")}`
    }))
  };
}
