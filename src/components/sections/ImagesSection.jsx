import { IMAGES_CONTENT, CONTACT_INFO } from "../../data/siteContent";
import { EditorialTitle } from "../ui/EditorialTitle";
import { InstagramIcon, WhatsAppIcon } from "../ui/Icons";

const PLACEHOLDER_COUNT = 3;

export function ImagesSection() {
  const { images } = IMAGES_CONTENT;
  const items = images.length ? images : Array.from({ length: PLACEHOLDER_COUNT }, () => null);
  const ctaUrl = `${CONTACT_INFO.whatsappRaw}?text=${encodeURIComponent(IMAGES_CONTENT.cta.prefilledMessage)}`;

  return (
    <section id={IMAGES_CONTENT.id} className="images-section" aria-labelledby="images-title">
      <div className="container">
        <div className="images-header-centered">
          <div className="meta-label-ornament">
            <span className="ornament-line" aria-hidden="true" />
            <span className="meta-label">{IMAGES_CONTENT.metaLabel}</span>
            <span className="ornament-line" aria-hidden="true" />
          </div>

          <EditorialTitle text={IMAGES_CONTENT.title} className="images-title-main" id="images-title" />
          <p className="images-subtitle">{IMAGES_CONTENT.subtitle}</p>
        </div>

        <div className="images-grid" role="list">
          {items.map((img, idx) =>
            img ? (
              <figure
                key={img.src}
                className="images-item reveal"
                style={{ "--reveal-delay": `${(idx % 3) * 120}ms`, ...(img.width && img.height ? { "--ratio": img.width / img.height } : {}) }}
                role="listitem"
              >
                <img
                  src={img.src}
                  alt={img.alt}
                  width={img.width}
                  height={img.height}
                  loading="lazy"
                  decoding="async"
                />
                {img.text && (
                  <figcaption className="images-bubble">
                    <span className="images-bubble__stars" aria-hidden="true">★★★★★</span>
                    <blockquote className="images-bubble__text">{img.text}</blockquote>
                    <cite className="images-bubble__author">{img.author}</cite>
                  </figcaption>
                )}
              </figure>
            ) : (
              <div
                key={idx}
                className="images-item images-item--empty reveal"
                role="img"
                aria-label={IMAGES_CONTENT.placeholderLabel}
              >
                <span className="images-placeholder-mark" aria-hidden="true">TORRES</span>
                <span className="images-placeholder-text">{IMAGES_CONTENT.placeholderLabel}</span>
              </div>
            )
          )}
        </div>

        <p className="images-swipe-hint" aria-hidden="true">
          {IMAGES_CONTENT.swipeHint}
          <span className="results-swipe-arrow">→</span>
        </p>

        <div className="images-more reveal">
          <a href={CONTACT_INFO.instagramUrl} target="_blank" rel="noopener noreferrer" className="images-more__link">
            <InstagramIcon />
            <span>{IMAGES_CONTENT.instagramLabel}</span>
          </a>
        </div>

        <div className="images-cta reveal">
          <a href={ctaUrl} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
            <span>{IMAGES_CONTENT.cta.label}</span>
            <WhatsAppIcon />
          </a>
        </div>
      </div>
    </section>
  );
}
