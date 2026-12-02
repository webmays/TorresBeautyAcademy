import { CROSS_SELL_CONTENT } from "../../data/siteContent";
import { SectionLink } from "../ui/SectionLink";
import { EditorialTitle } from "../ui/EditorialTitle";

export function CrossSellSection() {
  return (
    <section className="cross-sell-section section-spacing-sm">
      <div className="container">
        <div className="reveal">
          <span className="meta-label">{CROSS_SELL_CONTENT.metaLabel}</span>
          <EditorialTitle text={CROSS_SELL_CONTENT.title} className="mb-2" />
          <p>{CROSS_SELL_CONTENT.subtitle}</p>
        </div>

        <div className="cross-sell-grid">
          {CROSS_SELL_CONTENT.cards.map((card, idx) => (
            <div key={idx} className="cross-sell-card">
              <div>
                <span className="meta-label text-[0.7rem]">{card.label}</span>
                <h3 className="text-[1.35rem] mb-2">{card.title}</h3>
                <p className="text-[0.85rem]">{card.desc}</p>
              </div>
              <SectionLink target={card.target} className="link-editorial">
                {card.cta}
              </SectionLink>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
