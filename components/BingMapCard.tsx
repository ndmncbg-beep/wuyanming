const defaultAddress = "Room801, NO.456 Taikang Middle Road, Yinzhou, Ningbo, 315100 P.R. China";

type BingMapCardProps = {
  address?: string;
  latitude?: number;
  longitude?: number;
  zoom?: number;
};

export function BingMapCard({
  address = defaultAddress,
  latitude = 29.80618,
  longitude = 121.551967,
  zoom = 16
}: BingMapCardProps) {
  const encodedAddress = encodeURIComponent(address);
  const embedUrl = `https://www.bing.com/maps/embed?h=480&w=900&cp=${latitude}~${longitude}&lvl=${zoom}&typ=d&sty=r&src=SHELL&FORM=MBEDV8&setmkt=en-US&setlang=en-US`;
  const viewUrl = `https://www.bing.com/maps?cp=${latitude}~${longitude}&lvl=${zoom}&style=r&where1=${encodedAddress}&setmkt=en-US&setlang=en-US`;
  const directionsUrl = `https://www.bing.com/maps?rtp=~pos.${latitude}_${longitude}_Ningbo%20Target%20Machinery&lvl=${zoom}&setmkt=en-US&setlang=en-US`;

  return (
    <section className="map-card" aria-label="Company location map">
      <div className="map-head">
        <div>
          <span className="eyebrow">Visit Ningbo Target</span>
          <h3>Our Location in Ningbo, China</h3>
          <p>{address}</p>
        </div>
        <a className="button" href={viewUrl} target="_blank" rel="noopener">
          View Larger Map
        </a>
      </div>
      <div className="map-frame-wrap">
        <iframe
          title="Ningbo Target Machinery English location map"
          loading="lazy"
          allowFullScreen
          referrerPolicy="no-referrer-when-downgrade"
          src={embedUrl}
        />
      </div>
      <div className="map-actions">
        <span className="map-note">
          English map embed. No API key required. Location set to the No.456 Taikang Middle Road / Bona Plaza area.
        </span>
        <a className="button secondary" href={directionsUrl} target="_blank" rel="noopener">
          Get Directions
        </a>
      </div>
    </section>
  );
}
