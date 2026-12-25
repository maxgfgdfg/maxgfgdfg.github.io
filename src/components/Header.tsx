import { PROFILE, UI_COPY, type Locale } from '../data/content';
import { IconSearch } from './Icons';

interface HeaderProps {
  locale: Locale;
  onSelectLocale: (locale: Locale) => void;
  onOpenPalette: () => void;
  isMac: boolean;
}

export function Header({ locale, onSelectLocale, onOpenPalette, isMac }: HeaderProps) {
  const shortcut = isMac ? '⌘K' : 'Ctrl+K';

  return (
    <header className="site-header">
      <div className="container header-inner">
        <a href="#top" className="brand-link" aria-label={`${PROFILE.name} (${PROFILE.handle})`}>
          <span className="brand-mark" aria-hidden="true">
            EA
          </span>
          <span className="brand-handle">{PROFILE.handle}</span>
        </a>

        <nav className="header-nav" aria-label="Primary navigation">
          <a href="#work" className="nav-link">
            {UI_COPY.nav.work[locale]}
          </a>
          <a href="#stack" className="nav-link">
            {UI_COPY.nav.stack[locale]}
          </a>
          <a href="#principles" className="nav-link">
            {UI_COPY.nav.principles[locale]}
          </a>
        </nav>

        <div className="header-actions">
          <button
            type="button"
            className="cmd-trigger"
            onClick={onOpenPalette}
            aria-label={UI_COPY.hero.ctaPalette[locale]}
            aria-haspopup="dialog"
          >
            <IconSearch size={14} />
            <span className="cmd-trigger-label">{UI_COPY.nav.commands[locale]}</span>
            <kbd className="kbd">{shortcut}</kbd>
          </button>

          <div className="locale-toggle" role="group" aria-label="Language switcher">
            <span className="locale-thumb" data-locale={locale} aria-hidden="true" />
            <button
              type="button"
              className="locale-btn"
              aria-pressed={locale === 'en'}
              onClick={() => onSelectLocale('en')}
            >
              EN
            </button>
            <button
              type="button"
              className="locale-btn"
              aria-pressed={locale === 'ru'}
              onClick={() => onSelectLocale('ru')}
            >
              RU
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
