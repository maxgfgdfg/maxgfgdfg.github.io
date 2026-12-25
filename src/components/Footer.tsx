import { PROFILE, UI_COPY, type Locale } from '../data/content';
import { IconArrowUp, IconArrowUpRight, IconGitHub } from './Icons';

interface FooterProps {
  locale: Locale;
  onOpenPalette: () => void;
}

export function Footer({ locale, onOpenPalette }: FooterProps) {
  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div className="footer-identity">
          <span className="footer-name">
            {PROFILE.name} <span className="mono" style={{ color: 'var(--text-muted)' }}>({PROFILE.handle})</span>
          </span>
          <span className="footer-meta">
            {UI_COPY.footer.builtWith[locale]} © <span className="tabular">{PROFILE.copyrightYear}</span>
          </span>
        </div>

        <div className="footer-links">
          <a
            href={PROFILE.githubUrl}
            target="_blank"
            rel="noreferrer"
            className="footer-link"
          >
            <IconGitHub size={15} />
            <span>GitHub</span>
            <IconArrowUpRight size={13} />
          </a>

          <a
            href={PROFILE.repoUrl}
            target="_blank"
            rel="noreferrer"
            className="footer-link"
          >
            <span>{UI_COPY.footer.source[locale]}</span>
            <IconArrowUpRight size={13} />
          </a>

          <button type="button" className="btn btn-ghost btn-sm" onClick={onOpenPalette}>
            <span>{UI_COPY.nav.commands[locale]}</span>
          </button>

          <a href="#top" className="footer-link">
            <IconArrowUp size={14} />
            <span>{UI_COPY.footer.backToTop[locale]}</span>
          </a>
        </div>
      </div>
    </footer>
  );
}
