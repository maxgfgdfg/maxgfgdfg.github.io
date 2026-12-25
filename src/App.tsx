import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { CommandPalette } from './components/CommandPalette';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { PrinciplesSection } from './components/PrinciplesSection';
import { ProjectDialog } from './components/ProjectDialog';
import { SelectedWork } from './components/SelectedWork';
import { StackSection } from './components/StackSection';
import { Toast } from './components/Toast';
import { PROFILE, UI_COPY, type Locale, type ProjectItem } from './data/content';
import { useAmbientStage } from './hooks/useAmbientStage';
import { useLocale } from './hooks/useLocale';

export function App() {
  const { locale, setLocale, toggleLocale } = useLocale();
  const { lightRef, planeRef, progressRef } = useAmbientStage();
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  const isMac = useMemo(() => {
    if (typeof navigator === 'undefined') return false;
    return /mac|iphone|ipad|ipod/i.test(navigator.platform || navigator.userAgent);
  }, []);

  const showToast = useCallback((message: string) => {
    setToastMessage(message);
    if (toastTimerRef.current !== null) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => {
      setToastMessage(null);
      toastTimerRef.current = null;
    }, 2200);
  }, []);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current !== null) {
        window.clearTimeout(toastTimerRef.current);
      }
    };
  }, []);

  const copyText = useCallback(
    async (text: string, successMessage: string) => {
      try {
        if (navigator.clipboard && window.isSecureContext) {
          await navigator.clipboard.writeText(text);
        } else {
          const area = document.createElement('textarea');
          area.value = text;
          area.setAttribute('readonly', '');
          area.style.position = 'fixed';
          area.style.opacity = '0';
          document.body.appendChild(area);
          area.select();
          document.execCommand('copy');
          document.body.removeChild(area);
        }
        showToast(successMessage);
      } catch {
        showToast(text);
      }
    },
    [showToast],
  );

  const handleCopyGithub = useCallback(() => {
    void copyText(PROFILE.githubUrl, UI_COPY.toasts.copiedGithub[locale]);
  }, [copyText, locale]);

  const handleCopySite = useCallback(() => {
    void copyText(PROFILE.portfolioUrl, UI_COPY.toasts.copiedSite[locale]);
  }, [copyText, locale]);

  const handleCopyRepoUrl = useCallback(
    (url: string) => {
      void copyText(url, UI_COPY.toasts.copiedRepo[locale]);
    },
    [copyText, locale],
  );

  const handleSelectLocale = useCallback(
    (next: Locale) => {
      if (next === locale) return;
      setLocale(next);
      showToast(next === 'ru' ? UI_COPY.toasts.switchedRu.ru : UI_COPY.toasts.switchedEn.en);
    },
    [locale, setLocale, showToast],
  );

  const handleToggleLocale = useCallback(() => {
    const next: Locale = locale === 'en' ? 'ru' : 'en';
    toggleLocale();
    showToast(next === 'ru' ? UI_COPY.toasts.switchedRu.ru : UI_COPY.toasts.switchedEn.en);
  }, [locale, showToast, toggleLocale]);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        setActiveProject(null);
        setPaletteOpen((prev) => !prev);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <>
      <div ref={planeRef} className="drafting-plane" aria-hidden="true" />
      <div className="horizon-wash" aria-hidden="true" />
      <div ref={lightRef} className="pointer-light" data-active="false" aria-hidden="true" />
      <div ref={progressRef} className="scroll-progress" aria-hidden="true" />

      <div className="site-shell">
        <a href="#main-content" className="skip-link">
          {UI_COPY.skipToContent[locale]}
        </a>

        <Header
          locale={locale}
          onSelectLocale={handleSelectLocale}
          onOpenPalette={() => setPaletteOpen(true)}
          isMac={isMac}
        />

        <main id="main-content">
          <Hero
            locale={locale}
            isMac={isMac}
            onOpenPalette={() => setPaletteOpen(true)}
            onCopyGithub={handleCopyGithub}
          />

          <SelectedWork locale={locale} onInspect={(project) => setActiveProject(project)} />

          <StackSection locale={locale} />

          <PrinciplesSection locale={locale} />
        </main>

        <Footer locale={locale} onOpenPalette={() => setPaletteOpen(true)} />
      </div>

      <ProjectDialog
        project={activeProject}
        locale={locale}
        onClose={() => setActiveProject(null)}
        onCopyUrl={handleCopyRepoUrl}
      />

      <CommandPalette
        open={paletteOpen}
        locale={locale}
        onClose={() => setPaletteOpen(false)}
        onToggleLocale={handleToggleLocale}
        onCopyGithub={handleCopyGithub}
        onCopySite={handleCopySite}
        onInspectProject={(project) => setActiveProject(project)}
      />

      <Toast message={toastMessage} />
    </>
  );
}
