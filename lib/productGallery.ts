import fs from "fs";
import path from "path";
import { products } from "./site";

const productGalleryDirs: Record<string, string> = {
  "aluminum-die-casting-parts": "aluminium-die-casting-parts",
  "auto-parts": "auto-parts",
  "led-radiator": "led-radiator-display",
  "lamp-heatsink": "lamp-heatsink",
  "truck-parts": "truck-parts",
  "petroleum-pipeline-parts": "petroleum-pipeline-parts",
  "fire-engine-parts": "fire-engine-parts",
  "industrial-mechanical-equipment-installation-accessories":
    "industrial-mechanical-equipment-installation-accessories",
  "mounting-bracket": "mounting-bracket"
};

export function getProductGallerySlugs() {
  return products.map((product) => product.slug);
}

export function getProductGallery(slug: string) {
  const product = products.find((item) => item.slug === slug);
  const directory = productGalleryDirs[slug];

  if (!product || !directory) {
    return null;
  }

  const publicPath = `/assets/brief/products/${directory}`;
  const absolutePath = path.join(process.cwd(), "public", "assets", "brief", "products", directory);
  const files = fs
    .readdirSync(absolutePath)
    .filter((file) => /\.(jpg|jpeg|png|webp|gif)$/i.test(file))
    .sort((a, b) => a.localeCompare(b, "en", { numeric: true }));

  return {
    product,
    images: files.map((file) => ({
      src: `${publicPath}/${file}`,
      alt: `${product.name} product image ${file.replace(/\.[^.]+$/, "")}`,
      name: file
    }))
  };
}
