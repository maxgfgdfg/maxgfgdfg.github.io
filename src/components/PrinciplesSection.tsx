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
      className="section-principles reveal"
      data-visible={visible}
      aria-labelledby="principles-heading"
    >
      <div className="container principles-split">
        <div className="principles-lead-col">
          <h2 id="principles-heading" className="section-title">
            {UI_COPY.principles.title[locale]}
          </h2>
          <p className="principles-lead-note">{UI_COPY.principles.note[locale]}</p>
        </div>

        <div className="principles-list">
          {PRINCIPLES.map((item) => (
            <article key={item.index} className="principle-row">
              <span className="principle-index tabular">{item.index}</span>
              <div>
                <h3 className="principle-title">{item.title[locale]}</h3>
                <p className="principle-body">{item.body[locale]}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
