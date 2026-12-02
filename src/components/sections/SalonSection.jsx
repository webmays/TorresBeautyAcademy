import { useState } from "react";
import { SALON_CONTENT } from "../../data/siteContent";
import { EditorialTitle } from "../ui/EditorialTitle";

function SalonPortraitCard({ photo }) {
  const [isLoaded, setIsLoaded] = useState(false);
  const hasValidImage = Boolean(photo.image);

  return (
    <article
      className="salon-portrait-card"
      aria-label={photo.title || "Foto do Torres Beauty Academy"}
    >
      {hasValidImage ? (
        <div className="salon-card-media">
          <img
            src={photo.image}
            alt={photo.alt || photo.title || "Ambiente do Torres Beauty Academy"}
            className={`salon-card-img ${isLoaded ? "is-loaded" : ""}`}
            style={photo.objectPosition ? { objectPosition: photo.objectPosition } : undefined}
            loading="lazy"
            decoding="async"
            onLoad={() => setIsLoaded(true)}
          />
          <div className="salon-card-scrim">
            <h3 className="salon-card-caption-title">{photo.title}</h3>
            {photo.desc && <p className="salon-card-caption-desc">{photo.desc}</p>}
          </div>
        </div>
      ) : (
        <div className="salon-placeholder">
          <div className="salon-placeholder-badge">
            <svg
              className="salon-placeholder-icon"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z" />
              <circle cx="12" cy="13" r="4" />
            </svg>
            <span className="salon-placeholder-title">Torres Beauty Academy</span>
          </div>

          <div className="salon-placeholder-footer">
            <h3 className="salon-placeholder-area-title">{photo.title}</h3>
            {photo.desc && <p className="salon-placeholder-area-desc">{photo.desc}</p>}
          </div>
        </div>
      )}
    </article>
  );
}

export function SalonSection() {
  return (
    <section id={SALON_CONTENT.id || "espaco"} className="salon-section">
      <div className="container">
        <div className="salon-header-centered">
          <div className="meta-label-ornament">
            <span className="ornament-line" aria-hidden="true" />
            <span className="meta-label">{SALON_CONTENT.metaLabel}</span>
            <span className="ornament-line" aria-hidden="true" />
          </div>

          <EditorialTitle text={SALON_CONTENT.title} className="salon-title-main" />
          <p className="salon-subtitle">{SALON_CONTENT.subtitle}</p>
        </div>

        <div className="salon-gallery-grid">
          {SALON_CONTENT.photos.map((photo) => (
            <SalonPortraitCard key={photo.id} photo={photo} />
          ))}
        </div>
      </div>
    </section>
  );
}
