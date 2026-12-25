import { PRINCIPLES, UI_COPY, type Locale } from '../data/content';
import { useReveal } from '../hooks/useReveal';

interface PrinciplesSectionProps {
  locale: Locale;
}

export function PrinciplesSection({ locale }: PrinciplesSectionProps) {
  const { ref, visible } = useReveal<HTMLElement>();

  return (
    <section
      id="principles"
      ref={ref}
      className="section reveal"
      data-visible={visible}
      aria-labelledby="principles-heading"
    >
      <div className="container">
        <div className="section-header">
          <div>
            <div className="section-eyebrow tabular">{UI_COPY.principles.eyebrow[locale]}</div>
            <h2 id="principles-heading" className="section-title">
              {UI_COPY.principles.title[locale]}
            </h2>
            <p className="section-desc">{UI_COPY.principles.desc[locale]}</p>
          </div>
        </div>

        <div className="principles-grid">
          {PRINCIPLES.map((item) => (
            <article key={item.index} className="principle-card">
              <span className="principle-index tabular">{item.index}</span>
              <h3 className="principle-title">{item.title[locale]}</h3>
              <p className="principle-body">{item.body[locale]}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
