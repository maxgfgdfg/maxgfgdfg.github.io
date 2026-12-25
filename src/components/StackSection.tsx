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
      className="section-stack reveal"
      data-visible={visible}
      aria-labelledby="stack-heading"
    >
      <div className="container">
        <div className="section-head" style={{ marginBottom: 28 }}>
          <h2 id="stack-heading" className="section-title section-title-compact">
            {UI_COPY.stack.title[locale]}
          </h2>
        </div>

        <div className="ledger-list">
          {STACK_GROUPS.map((group) => (
            <div key={group.id} className="ledger-row">
              <h3 className="ledger-layer">{group.title[locale]}</h3>
              <p className="ledger-note">{group.note[locale]}</p>
              <p className="ledger-tools">{group.items.join(' · ')}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
