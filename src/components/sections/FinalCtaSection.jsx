import { FINAL_CTA_CONTENT, CONTACT_INFO } from "../../data/siteContent";
import { EditorialTitle } from "../ui/EditorialTitle";

export function FinalCtaSection() {
  const whatsappProcedureUrl = `${CONTACT_INFO.whatsappRaw}?text=${encodeURIComponent(FINAL_CTA_CONTENT.buttonProcedure.prefilledMessage)}`;
  const whatsappCourseUrl = `${CONTACT_INFO.whatsappRaw}?text=${encodeURIComponent(FINAL_CTA_CONTENT.buttonCourse.prefilledMessage)}`;

  return (
    <section id="contato" className="final-cta-section section-spacing">
      <div className="container">
        <div className="final-cta-content">
          <span className="meta-label">{FINAL_CTA_CONTENT.metaLabel}</span>
          <EditorialTitle text={FINAL_CTA_CONTENT.title} className="final-cta-title" />
          <p className="final-cta-subtitle">
            {FINAL_CTA_CONTENT.subtitle}
          </p>

          <div className="final-cta-actions">
            <a
              href={whatsappProcedureUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-cta-light"
            >
              {FINAL_CTA_CONTENT.buttonProcedure.label}
            </a>
            <a
              href={whatsappCourseUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-dark-outline"
            >
              {FINAL_CTA_CONTENT.buttonCourse.label}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
