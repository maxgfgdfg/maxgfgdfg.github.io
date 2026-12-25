import { useState, type CSSProperties } from 'react';
import { PROFILE, UI_COPY, type Locale } from '../data/content';
import { IconArrowDown, IconArrowUpRight, IconCheck, IconCopy, IconGitHub, IconSearch } from './Icons';

interface HeroProps {
  locale: Locale;
  isMac: boolean;
  onOpenPalette: () => void;
  onCopyGithub: () => void;
}

export function Hero({ locale, isMac, onOpenPalette, onCopyGithub }: HeroProps) {
  const [copied, setCopied] = useState(false);
  const shortcut = isMac ? '⌘K' : 'Ctrl+K';
  const [firstName, lastName] = PROFILE.name.split(' ');

  function handleCopy() {
    onCopyGithub();
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  }

  return (
    <section id="top" className="hero" aria-labelledby="hero-heading">
      <div className="container">
        <div className="hero-top-meta hero-enter" style={{ '--enter-delay': '0ms' } as CSSProperties}>
          <div className="status-pill">
            <span className="status-dot" aria-hidden="true" />
            <span>{UI_COPY.hero.status[locale]}</span>
          </div>
          <span className="hero-coords">{UI_COPY.hero.coords[locale]}</span>
        </div>

        <div className="hero-masthead-wrap">
          <h1 id="hero-heading" className="hero-title">
            <span className="hero-title-line hero-slit" style={{ '--enter-delay': '40ms' } as CSSProperties}>
              {firstName}
            </span>
            <span
              className="hero-title-line hero-title-line-accent hero-slit"
              style={{ '--enter-delay': '95ms' } as CSSProperties}
            >
              {lastName}
            </span>
          </h1>
        </div>

        <div className="hero-stage-row hero-enter" style={{ '--enter-delay': '155ms' } as CSSProperties}>
          <p className="hero-lead">{UI_COPY.hero.lead[locale]}</p>

          <div className="hero-actions">
            <a href="#work" className="btn btn-primary">
              <span>{UI_COPY.hero.ctaProjects[locale]}</span>
              <IconArrowDown size={15} />
            </a>

            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="btn btn-secondary"
            >
              <IconGitHub size={15} />
              <span>{UI_COPY.hero.ctaGithub[locale]}</span>
              <IconArrowUpRight size={14} />
            </a>

            <button
              type="button"
              className="btn btn-ghost"
              onClick={onOpenPalette}
              aria-haspopup="dialog"
            >
              <IconSearch size={14} />
              <span>{UI_COPY.hero.ctaPalette[locale]}</span>
              <kbd className="kbd">{shortcut}</kbd>
            </button>
          </div>
        </div>

        <dl className="datum-strip hero-enter" style={{ '--enter-delay': '215ms' } as CSSProperties}>
          <div className="datum-item">
            <dt>{UI_COPY.hero.datum.handle[locale]}</dt>
            <dd>{PROFILE.handle}</dd>
          </div>
          <div className="datum-item">
            <dt>{UI_COPY.hero.datum.focus[locale]}</dt>
            <dd>{UI_COPY.hero.datum.focusVal[locale]}</dd>
          </div>
          <div className="datum-item">
            <dt>{UI_COPY.hero.datum.core[locale]}</dt>
            <dd>{UI_COPY.hero.datum.coreVal}</dd>
          </div>
          <div className="datum-item">
            <dt>{UI_COPY.hero.datum.deploy[locale]}</dt>
            <dd>{UI_COPY.hero.datum.deployVal}</dd>
          </div>
          <div className="datum-copy-cell">
            <button
              type="button"
              className="copy-inline-btn"
              data-copied={copied}
              onClick={handleCopy}
            >
              {copied ? <IconCheck size={13} /> : <IconCopy size={13} />}
              <span>{copied ? UI_COPY.hero.copied[locale] : UI_COPY.hero.copyHandle[locale]}</span>
            </button>
          </div>
        </dl>
      </div>
    </section>
  );
}
