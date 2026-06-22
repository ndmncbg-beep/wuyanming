import type { Metadata } from "next";
import "./globals.css";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "NINGBO TARGET | OEM Aluminum Die Casting Parts Supplier",
    template: "%s | NINGBO TARGET"
  },
  description: site.description,
  alternates: { canonical: "/" },
  openGraph: {
    title: "NINGBO TARGET | OEM Aluminum Die Casting Parts Manufacturer",
    description: site.description,
    url: site.url,
    siteName: site.brand,
    images: ["/assets/brief/aluminum-die-casting-parts.jpg"],
    type: "website"
  }
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
