import { Locale } from "./config";

export const messages = {
  en: {
    dir: "ltr",
    seo: {
      homeTitle: "NINGBO TARGET | OEM Aluminum Die Casting Parts Manufacturer",
      homeDescription:
        "Ningbo Target Machinery Co., Ltd. is a source manufacturer and OEM/ODM solution provider for aluminum die casting parts, auto parts, LED radiators, lamp heatsinks, and custom metal parts.",
      productsTitle: "Products | NINGBO TARGET",
      productsDescription:
        "Browse aluminum die casting parts, auto parts, LED radiators, lamp heatsinks, truck parts, petroleum pipeline parts, fire engine parts, industrial accessories, and mounting brackets.",
      contactTitle: "Contact NINGBO TARGET",
      contactDescription: "Send drawings, country, product requirements, email, and WhatsApp to request a custom metal parts quotation."
    },
    nav: {
      home: "Home",
      products: "Products",
      applications: "Applications",
      about: "About Us",
      factory: "Factory",
      cases: "Projects",
      blog: "Blog",
      downloads: "Download",
      contact: "Contact",
      quote: "Get a Quote",
      language: "Language"
    },
    home: {
      eyebrow: "OEM/ODM metal parts manufacturer in Ningbo, China",
      h1: "Custom Aluminum Casting Parts for Global Buyers",
      lead:
        "Send your drawings, quantity, material request, and destination market. Ningbo Target supports drawing-based manufacturing, quality inspection, export packaging, and quotation support for OEM/ODM metal parts projects.",
      productTitle: "OEM Metal Parts for Global Buyers",
      productText:
        "Start with the product category closest to your drawing or sample. Our team will review material, quantity, finishing, inspection, packaging, and delivery requirements before quotation.",
      capabilityTitle: "Built for OEM/ODM projects from RFQ to delivery",
      capabilityText:
        "We combine aluminum die casting, machining, inspection, export communication, and project support for overseas B2B buyers.",
      applicationsTitle: "Manufacturing Capability You Can Review",
      applicationsText:
        "Review our workshop, production equipment, measurement tools, certificate materials, and product examples to better understand our capability before sending an RFQ.",
      faqTitle: "Common RFQ questions",
      quoteTitle: "Send your product requirement",
      quoteText: "Please include country, drawing or sample details, material, quantity, surface finish, and target delivery market."
    },
    labels: {
      productCategories: "Product Categories",
      manufacturing: "Manufacturing Capabilities",
      applications: "Applications",
      faq: "FAQ",
      quote: "Inquiry Form",
      viewDetails: "View Details",
      sendDrawing: "Send Drawing",
      downloadCatalog: "Download Catalog"
    },
    products: [
      {
        slug: "aluminum-die-casting-parts",
        name: "Aluminum Die Casting Parts",
        summary: "Main product line for OEM and ODM custom metal parts made from drawings, samples, and project requirements.",
        alt: "Aluminum die casting parts white background product image"
      },
      {
        slug: "auto-parts",
        name: "Auto Parts",
        summary: "Custom automotive metal components for OEM manufacturers, importers, contractors, and dealers.",
        alt: "Custom auto parts white background product image"
      },
      {
        slug: "led-radiator",
        name: "LED Radiator",
        summary: "Aluminum heat dissipation components for LED lighting and industrial lighting applications.",
        alt: "LED radiator aluminum heatsink product image"
      },
      {
        slug: "lamp-heatsink",
        name: "Lamp Heatsink",
        summary: "Lamp heatsink parts produced for buyers who need stable quality, export support, and repeatable supply.",
        alt: "Lamp heatsink aluminum product image"
      },
      {
        slug: "truck-parts",
        name: "Truck Parts",
        summary: "Truck-related custom metal parts supplied according to drawings, samples, and batch requirements.",
        alt: "Truck parts custom metal product image"
      },
      {
        slug: "petroleum-pipeline-parts",
        name: "Petroleum Pipeline Parts",
        summary: "Custom metal components for petroleum pipeline and industrial equipment projects.",
        alt: "Petroleum pipeline parts product image"
      },
      {
        slug: "fire-engine-parts",
        name: "Fire Engine Parts",
        summary: "Custom fire engine parts for specialized vehicle and equipment purchasing projects.",
        alt: "Fire engine parts product image"
      },
      {
        slug: "industrial-mechanical-equipment-installation-accessories",
        name: "Industrial Mechanical Equipment Installation Accessories",
        summary: "Installation accessories for industrial mechanical equipment based on customer drawings and usage needs.",
        alt: "Industrial mechanical equipment installation accessories product image"
      },
      {
        slug: "mounting-bracket",
        name: "Mounting Bracket",
        summary: "Custom mounting brackets for machinery, equipment, lighting, and industrial assembly applications.",
        alt: "Mounting bracket custom metal product image"
      }
    ],
    pages: {
      productsH1: "Custom metal parts categories for overseas buyers",
      productsLead:
        "Ningbo Target focuses on product categories that can be quoted from drawings, samples, quantities, material requirements, and destination market needs.",
      applicationsH1: "Application page reserved",
      applicationsLead: "This page is not part of the current main navigation brief.",
      aboutH1: "About Ningbo Target Machinery Co., Ltd.",
      aboutLead:
        "Founded in 2009, Ningbo Target Machinery Co., Ltd. is a source manufacturer and OEM/ODM solution provider serving overseas B2B buyers.",
      factoryH1: "Factory Capability for Custom Metal Parts",
      factoryLead:
        "Review our workshop, manufacturing equipment, inspection process, and certificate materials to understand how Ningbo Target supports OEM/ODM projects from RFQ to shipment.",
      casesH1: "Project cases reserved",
      casesLead: "Customer case content should only be published after customer authorization.",
      blogH1: "Metal Parts Sourcing Guides and Technical Insights",
      blogLead:
        "Explore practical guides on aluminum die casting, custom metal parts, supplier selection, quality control, and RFQ preparation for overseas B2B buyers.",
      contactH1: "Contact Us",
      contactLead:
        "Send your drawings, quantity, material request, and destination market. Our team will review your requirements and respond with quotation support for your OEM/ODM metal parts project.",
      downloadsH1: "Download product catalog",
      downloadsLead: "Download the uploaded company catalog and use it as a quick reference before sending your RFQ."
    }
  }
} as const;

export type Messages = (typeof messages)[Locale];

export function getMessages(locale: Locale) {
  return messages[locale];
}
