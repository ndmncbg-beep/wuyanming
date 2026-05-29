const defaultAddress = "Room801, NO.456 Taikang Middle Road, Yinzhou, Ningbo, 315100 P.R. China";

type OpenStreetMapCardProps = {
  address?: string;
  latitude?: number;
  longitude?: number;
};

export function OpenStreetMapCard({
  address = defaultAddress,
  latitude = 29.80618,
  longitude = 121.551967
}: OpenStreetMapCardProps) {
  const query = encodeURIComponent(address);
  const staticMapUrl = `https://staticmap.openstreetmap.de/staticmap.php?center=${latitude},${longitude}&zoom=15&size=900x480&maptype=mapnik&markers=${latitude},${longitude},red-pushpin`;
  const viewUrl = `https://www.openstreetmap.org/search?query=${query}`;
  const markerUrl = `https://www.openstreetmap.org/?mlat=${latitude}&mlon=${longitude}#map=16/${latitude}/${longitude}`;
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
        <a
          className="static-map-link"
          href={markerUrl}
          target="_blank"
          rel="noopener"
          aria-label="Open Ningbo Target location on OpenStreetMap"
        >
          <img src={staticMapUrl} alt="OpenStreetMap static map for Ningbo Target Machinery location" />
          <span className="map-pin-card">
            <strong>Ningbo Target Machinery Co., Ltd.</strong>
            <span>{address}</span>
          </span>
        </a>
      </div>
      <div className="map-actions">
        <span className="map-note">
          OpenStreetMap version: no API key required. Marker is set to the No.456 Taikang Middle Road / Bona Plaza area.
        </span>
        <a className="button secondary" href={directionsUrl} target="_blank" rel="noopener">
          Get Directions
        </a>
      </div>
    </section>
  );
}
