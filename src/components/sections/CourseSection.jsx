import { useState } from "react";
import { COURSES_HEADER_DATA, COURSES_LIST, getCourseWhatsappUrl } from "../../data/coursesData";
import { WhatsAppIcon } from "../ui/Icons";
import { CoursePremiere } from "./CoursePremiere";
import { EditorialTitle } from "../ui/EditorialTitle";

function CourseDescription({ description, id }) {
  const [open, setOpen] = useState(false);
  const paragraphs = Array.isArray(description) ? description : [description];
  return (
    <div className="course-band-desc-wrap">
      <div id={`desc-${id}`} className={`course-band-desc-box ${open ? "is-open" : ""}`}>
        {paragraphs.map((par, pIdx) => (
          <p key={pIdx} className="course-band-desc">{par}</p>
        ))}
      </div>
      <button
        type="button"
        className="btn-text-more"
        aria-expanded={open}
        aria-controls={`desc-${id}`}
        onClick={() => setOpen((v) => !v)}
      >
        {open ? "Ler menos" : "Ler mais"}
      </button>
    </div>
  );
}

export function CourseSection() {
  const generalWhatsappUrl = getCourseWhatsappUrl("Olá Steffani! Tenho interesse em saber mais sobre os cursos oferecidos por você. Gostaria de receber mais informações.");

  return (
    <section id="cursos" className="courses-section">
      <div className="container">
        <div className="courses-header-centered">
          <div className="meta-label-ornament">
            <span className="ornament-line" />
            <span className="meta-label">{COURSES_HEADER_DATA.eyebrow}</span>
            <span className="ornament-line" />
          </div>

          <EditorialTitle text={COURSES_HEADER_DATA.title} className="courses-title-main" />

          <p className="courses-subtitle">
            {COURSES_HEADER_DATA.subtitle}
          </p>

          <p className="courses-header-note">
            {COURSES_HEADER_DATA.bottomDisclaimer}
          </p>

          <div className="courses-header-action">
            <a
              href={generalWhatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-courses-pill"
              aria-label="Falar no WhatsApp sobre os cursos oferecidos pela Steffani"
            >
              <span>{COURSES_HEADER_DATA.ctaPill}</span>
              <WhatsAppIcon />
            </a>
          </div>
        </div>
      </div>

      <CoursePremiere />

      <div className="courses-bands-list">
        {COURSES_LIST.map((course, idx) => {
          const courseWhatsappUrl = getCourseWhatsappUrl(course.whatsappMessage);
          const isReversed = idx % 2 === 1;
          const isDarkTheme = idx % 2 === 1;

          return (
            <article
              key={course.id}
              className={`course-band-item ${isDarkTheme ? "is-dark-theme" : "is-light-theme"} ${isReversed ? "is-reversed" : ""} ${course.imageRatio ? "has-natural-media" : ""} ${course.fillHeight ? "is-fill-height" : ""}`}
              id={`curso-${course.id}`}
            >
              <div className="container course-band-inner">
                <div className={course.extraImages ? "course-band-media-col" : "course-band-media-single"}>
                  {course.extraImages?.[0] && (
                    <div className="course-band-media course-band-media--extra">
                      <img
                        src={course.extraImages[0].src}
                        alt={course.extraImages[0].alt}
                        className="course-band-img"
                        style={course.extraImages[0].position ? { objectPosition: course.extraImages[0].position } : undefined}
                        loading="lazy"
                        decoding="async"
                      />
                    </div>
                  )}

                  <div
                    className="course-band-media"
                    style={course.imageRatio ? { "--media-ratio": course.imageRatio } : undefined}
                  >
                    <img
                      src={course.image}
                      alt={course.title}
                      className="course-band-img"
                      style={course.imagePosition ? { objectPosition: course.imagePosition } : undefined}
                      loading="lazy"
                      decoding="async"
                    />
                    <div className="course-media-overlay-subtle" />
                  </div>

                  {course.extraImages?.[1] && (
                    <div className="course-band-media course-band-media--extra">
                      <img
                        src={course.extraImages[1].src}
                        alt={course.extraImages[1].alt}
                        className="course-band-img"
                        style={course.extraImages[1].position ? { objectPosition: course.extraImages[1].position } : undefined}
                        loading="lazy"
                        decoding="async"
                      />
                    </div>
                  )}
                </div>

                <div className="course-band-body">
                  <div className="course-band-header">
                    <div className="course-band-kicker">
                      <span className="course-band-index" aria-hidden="true">{String(idx + 1).padStart(2, "0")}</span>
                      <span className="course-band-category">{course.category}</span>
                    </div>
                    <h3 className="course-band-title">{course.title}</h3>
                    {course.headline && (
                      <p className="course-band-headline">{course.headline}</p>
                    )}
                  </div>

                  {course.quickFacts && (
                    <ul className="course-quick-facts" aria-label="Resumo da formação">
                      {course.quickFacts.map((fact) => (
                        <li key={fact} className="course-quick-fact">{fact}</li>
                      ))}
                    </ul>
                  )}

                  <CourseDescription description={course.description} id={course.id} />

                  <div className="course-value-pillars">
                    <div className="course-pillars-heading-wrap">
                      <span className="course-pillars-heading">Diferenciais e Entrega da Formação:</span>
                    </div>

                    <div className="course-pillars-grid">
                      {course.pillars.map((pillar, pIdx) => (
                        <div key={pIdx} className="course-pillar-item">
                          <span className="pillar-num" aria-hidden="true">{String(pIdx + 1).padStart(2, "0")}</span>
                          <div className="pillar-text-group">
                            <h4 className="pillar-title">{pillar.title}</h4>
                            <p className="pillar-desc">{pillar.desc}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="course-band-action-row">
                    <a
                      href={courseWhatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-course-band-cta"
                      aria-label={`Garantir minha vaga na formação ${course.title} pelo WhatsApp`}
                    >
                      <span>{course.buttonText}</span>
                      <WhatsAppIcon />
                    </a>
                  </div>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
