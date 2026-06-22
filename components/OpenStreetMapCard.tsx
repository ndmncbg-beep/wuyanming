const defaultAddress = "Room801, NO.456 Taikang Middle Road, Yinzhou, Ningbo, 315100 P.R. China";

type OpenStreetMapCardProps = {
  address?: string;
  latitude?: number;
  longitude?: number;
  zoom?: number;
};

export function OpenStreetMapCard({
  address = defaultAddress,
  latitude = 29.80618,
  longitude = 121.551967,
  zoom = 15
}: OpenStreetMapCardProps) {
  const query = encodeURIComponent(address);
  const deltaLat = 0.01;
  const deltaLon = 0.018;
  const bbox = [
    longitude - deltaLon,
    latitude - deltaLat,
    longitude + deltaLon,
    latitude + deltaLat
  ].join("%2C");
  const embedUrl = `https://www.openstreetmap.org/export/embed.html?bbox=${bbox}&layer=mapnik&marker=${latitude}%2C${longitude}`;
  const viewUrl = `https://www.openstreetmap.org/search?query=${query}`;
  const directionsUrl = `https://www.openstreetmap.org/directions?to=${latitude.toFixed(4)}%2C${longitude.toFixed(4)}`;

  return (
    <section className="map-card" aria-label="Company location map">
      <div className="map-head">
        <div>
          <span className="eyebrow">Visit Ningbo Target</span>
          <h3>Our Location in Ningbo, China</h3>
          <p>{address}</p>
        </div>
        <a className="button" href={viewUrl} target="_blank" rel="noopener">
          View on OpenStreetMap
        </a>
      </div>
      <div className="map-frame-wrap">
        <iframe
          title="Ningbo Target Machinery location on OpenStreetMap"
          src={embedUrl}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          allowFullScreen
        />
        <span className="map-pin-card map-pin-card-floating">
          <strong>Ningbo Target Machinery Co., Ltd.</strong>
          <span>{address}</span>
        </span>
      </div>
      <div className="map-actions">
        <a className="button secondary" href={directionsUrl} target="_blank" rel="noopener">
          Get Directions
        </a>
      </div>
    </section>
  );
}
