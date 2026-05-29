const defaultAddress = "Room801, NO.456 Taikang Middle Road, Yinzhou, Ningbo, 315100 P.R. China";

type GoogleMapCardProps = {
  address?: string;
  apiKey?: string;
  zoom?: number;
};

export function GoogleMapCard({
  address = defaultAddress,
  apiKey = process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY || "YOUR_GOOGLE_MAPS_API_KEY",
  zoom = 14
}: GoogleMapCardProps) {
  const query = encodeURIComponent(address);
  const embedUrl = `https://www.google.com/maps/embed/v1/place?key=${apiKey}&q=${query}&zoom=${zoom}&maptype=roadmap`;
  const viewUrl = `https://www.google.com/maps/search/?api=1&query=${query}`;
  const directionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${query}`;

  return (
    <section className="map-card" aria-label="Company location map">
      <div className="map-head">
        <div>
          <span className="eyebrow">Visit Ningbo Target</span>
          <h3>Our Location in Ningbo, China</h3>
          <p>{address}</p>
        </div>
        <a className="button" href={viewUrl} target="_blank" rel="noopener">
          View on Google Maps
        </a>
      </div>
      <div className="map-frame-wrap">
        <iframe
          title="Ningbo Target Machinery location map"
          loading="lazy"
          allowFullScreen
          referrerPolicy="no-referrer-when-downgrade"
          src={embedUrl}
        />
      </div>
      <div className="map-actions">
        <span className="map-note">
          Replace the placeholder key with a restricted Google Maps Embed API key before publishing.
        </span>
        <a className="button secondary" href={directionsUrl} target="_blank" rel="noopener">
          Get Directions
        </a>
      </div>
    </section>
  );
}
