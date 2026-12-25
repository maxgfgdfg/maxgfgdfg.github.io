import { STACK_GROUPS, UI_COPY, type Locale } from '../data/content';
import { useReveal } from '../hooks/useReveal';

interface StackSectionProps {
  locale: Locale;
}

export function StackSection({ locale }: StackSectionProps) {
  const { ref, visible } = useReveal<HTMLElement>();

  return (
    <section
      id="stack"
      ref={ref}
      className="section reveal"
      data-visible={visible}
      aria-labelledby="stack-heading"
    >
      <div className="container">
        <div className="section-header">
          <div>
            <div className="section-eyebrow tabular">{UI_COPY.stack.eyebrow[locale]}</div>
            <h2 id="stack-heading" className="section-title">
              {UI_COPY.stack.title[locale]}
            </h2>
            <p className="section-desc">{UI_COPY.stack.desc[locale]}</p>
          </div>
        </div>

        <div className="stack-grid">
          {STACK_GROUPS.map((group) => (
            <article key={group.id} className="stack-cell">
              <div className="stack-cell-head">
                <h3 className="stack-cell-title">{group.title[locale]}</h3>
                <span className="stack-cell-index tabular">{group.index}</span>
              </div>
              <p className="stack-cell-note">{group.note[locale]}</p>
              <div className="stack-items">
                {group.items.map((item) => (
                  <span key={item} className="stack-chip">
                    <span className="stack-dot" aria-hidden="true" />
                    <span>{item}</span>
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
