import { useState, type CSSProperties } from 'react';
import { PROFILE, UI_COPY, type Locale } from '../data/content';
import { IconArrowDown, IconArrowUpRight, IconCheck, IconCopy, IconGitHub, IconSearch, IconTerminal } from './Icons';

interface HeroProps {
  locale: Locale;
  isMac: boolean;
  onOpenPalette: () => void;
  onCopyGithub: () => void;
}

export function Hero({ locale, isMac, onOpenPalette, onCopyGithub }: HeroProps) {
  const [copied, setCopied] = useState(false);
  const shortcut = isMac ? '⌘K' : 'Ctrl+K';

  function handleCopy() {
    onCopyGithub();
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  }

  return (
    <section id="top" className="hero" aria-labelledby="hero-heading">
      <div className="container hero-grid">
        <div>
          <div className="hero-enter" style={{ '--enter-delay': '0ms' } as CSSProperties}>
            <div className="status-pill">
              <span className="status-dot" aria-hidden="true" />
              <span>{UI_COPY.hero.status[locale]}</span>
            </div>
          </div>

          <div
            className="hero-eyebrow hero-enter"
            style={{ '--enter-delay': '45ms' } as CSSProperties}
          >
            <span>{PROFILE.handle}</span>
            <span className="hero-eyebrow-sep" aria-hidden="true">
              /
            </span>
            <span className="hero-eyebrow-role">{UI_COPY.hero.role[locale]}</span>
          </div>

          <h1
            id="hero-heading"
            className="hero-title hero-enter"
            style={{ '--enter-delay': '90ms' } as CSSProperties}
          >
            {PROFILE.name}
          </h1>

          <p
            className="hero-lead hero-enter"
            style={{ '--enter-delay': '135ms' } as CSSProperties}
          >
            {UI_COPY.hero.lead[locale]}
          </p>

          <div
            className="hero-actions hero-enter"
            style={{ '--enter-delay': '180ms' } as CSSProperties}
          >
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

        <aside
          className="manifest-panel hero-enter"
          style={{ '--enter-delay': '160ms' } as CSSProperties}
          aria-label={UI_COPY.hero.manifestFile}
        >
          <div className="manifest-head">
            <span className="manifest-file">
              <IconTerminal size={13} />
              <span>{UI_COPY.hero.manifestFile}</span>
            </span>
            <span className="manifest-badge">{UI_COPY.hero.manifestState[locale]}</span>
          </div>

          <dl className="manifest-rows">
            <div className="manifest-row">
              <dt>{UI_COPY.hero.manifestRows.handle[locale]}</dt>
              <dd>{PROFILE.handle}</dd>
            </div>
            <div className="manifest-row">
              <dt>{UI_COPY.hero.manifestRows.focus[locale]}</dt>
              <dd>{UI_COPY.hero.manifestRows.focusVal[locale]}</dd>
            </div>
            <div className="manifest-row">
              <dt>{UI_COPY.hero.manifestRows.stack[locale]}</dt>
              <dd>{UI_COPY.hero.manifestRows.stackVal}</dd>
            </div>
            <div className="manifest-row">
              <dt>{UI_COPY.hero.manifestRows.repos[locale]}</dt>
              <dd className="tabular">{UI_COPY.hero.manifestRows.reposVal[locale]}</dd>
            </div>
            <div className="manifest-row">
              <dt>{UI_COPY.hero.manifestRows.deploy[locale]}</dt>
              <dd>{UI_COPY.hero.manifestRows.deployVal}</dd>
            </div>
          </dl>

          <div className="manifest-foot">
            <span className="manifest-foot-note">{UI_COPY.hero.manifestFoot[locale]}</span>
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
        </aside>
      </div>
    </section>
  );
}
