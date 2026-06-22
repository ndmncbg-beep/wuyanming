import Link from "next/link";
import { Locale } from "@/i18n/config";

export function VerticalVideoShowcase({
  locale = "en",
  title = "See aluminum die casting parts in a vertical product story",
  text = "A quick visual overview of product texture, manufacturing context, and application value before sending an RFQ."
}: {
  locale?: Locale;
  title?: string;
  text?: string;
}) {
  return (
    <section className="video-showcase" id="video">
      <div className="video-copy">
        <span className="eyebrow">Product video</span>
        <h2>{title}</h2>
        <p>{text}</p>
        <div className="hero-actions">
          <Link className="button" href={`/${locale}/inquiry`}>
            Send Your Requirements
          </Link>
          <Link className="button secondary" href={`/${locale}/products`}>
            View Product Categories
          </Link>
        </div>
      </div>
      <div className="video-shell">
        <video
          className="vertical-video"
          src="/videos/aluminum-die-casting-intro.mp4"
          controls
          loop
          muted
          playsInline
          preload="metadata"
          poster="/assets/brief/aluminum-die-casting-parts.jpg"
        >
          Your browser does not support the video tag.
        </video>
      </div>
    </section>
  );
}
