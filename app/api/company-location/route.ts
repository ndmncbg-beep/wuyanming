import { NextResponse } from "next/server";
import { site } from "@/lib/site";

const defaultAddress = "Room801,NO.456 Taikang Middle Road,Yinzhou,Ningbo,315100 P.R.China";
const latitude = 29.80618;
const longitude = 121.551967;
const zoom = 15;

function buildMapUrls(address: string) {
  const query = encodeURIComponent(address);
  const deltaLat = 0.01;
  const deltaLon = 0.018;
  const bbox = [
    longitude - deltaLon,
    latitude - deltaLat,
    longitude + deltaLon,
    latitude + deltaLat
  ].join("%2C");

  return {
    provider: "OpenStreetMap",
    requiresApiKey: false,
    embedUrl: `https://www.openstreetmap.org/export/embed.html?bbox=${bbox}&layer=mapnik&marker=${latitude}%2C${longitude}`,
    viewUrl: `https://www.openstreetmap.org/search?query=${query}`,
    markerUrl: `https://www.openstreetmap.org/?mlat=${latitude}&mlon=${longitude}#map=${zoom}/${latitude}/${longitude}`,
    directionsUrl: `https://www.openstreetmap.org/directions?to=${latitude.toFixed(4)}%2C${longitude.toFixed(4)}`,
    buttonLabel: "View on OpenStreetMap",
    note: "Interactive OpenStreetMap embed. No API key required."
  };
}

export async function GET() {
  const address = site.address || defaultAddress;

  return NextResponse.json({
    ok: true,
    company: {
      name: site.name,
      brand: site.brand,
      contactName: site.contactName,
      email: site.email,
      phone: site.phone,
      whatsapp: site.whatsapp
    },
    location: {
      address,
      latitude,
      longitude,
      zoom
    },
    map: buildMapUrls(address)
  });
}
