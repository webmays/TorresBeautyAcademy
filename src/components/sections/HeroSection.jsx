import { HERO_CONTENT, CONTACT_INFO, BRAND } from "../../data/siteContent";
import { SectionLink } from "../ui/SectionLink";
import { WhatsAppIcon } from "../ui/Icons";
import { SplitWords, staggerDelay } from "../ui/SplitWords";

export function HeroSection() {
  return (
    <section className="hero" id="hero" aria-labelledby="hero-title">
      <div className="hero__visual">
        <div className="hero__portrait-frame">
          <img
            src="/images/hero/torres-hero-1000.webp"
            srcSet="/images/hero/torres-hero-640.webp 640w, /images/hero/torres-hero-1000.webp 1000w, /images/hero/torres-hero-1400.webp 1400w"
            sizes="(max-aspect-ratio: 1/1) 100vw, (max-width: 900px) 100vw, 45vw"
            alt={`Steffani Torres, especialista da ${BRAND.fullAcademyTitle}`}
            className="hero__portrait"
            width="1400"
            height="2096"
            fetchPriority="high"
            decoding="async"
          />
        </div>
      </div>

      <div className="hero__content">
        <span className="meta-label hero__eyebrow">{HERO_CONTENT.eyebrow}</span>
        <h1 id="hero-title" className="hero__title">
          <span className="hero__title-main">
            <span className="sr-only">{HERO_CONTENT.titleMain}</span>
            <span aria-hidden="true">
              {Array.from(HERO_CONTENT.titleMain).map((letter, idx) => (
                <span className="split-mask" key={idx}>
                  <span className="split-item" style={{ "--split-delay": `${staggerDelay(idx, 400, 140)}ms` }}>
                    {letter}
                  </span>
                </span>
              ))}
            </span>
          </span>{" "}
          <span className="hero__title-sub">
            <SplitWords text={HERO_CONTENT.titleSub} start={850} step={100} />
          </span>
        </h1>
        <p className="hero__subtitle">{HERO_CONTENT.subtitle}</p>

        <div className="hero__actions">
          <a
            href={CONTACT_INFO.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-primary"
          >
            <span>{HERO_CONTENT.ctaPrimary}</span>
            <WhatsAppIcon />
          </a>
          <SectionLink target={HERO_CONTENT.ctaSecondary.target} className="hero__link">
            {HERO_CONTENT.ctaSecondary.label}
          </SectionLink>
        </div>
      </div>
    </section>
  );
}
