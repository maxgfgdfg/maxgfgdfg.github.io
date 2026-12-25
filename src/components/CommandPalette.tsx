import { useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import { PROFILE, PROJECTS, UI_COPY, type Locale, type ProjectItem } from '../data/content';
import {
  IconArrowDown,
  IconArrowUp,
  IconArrowUpRight,
  IconCopy,
  IconGlobe,
  IconLayers,
  IconSearch,
} from './Icons';

interface CommandItem {
  id: string;
  group: 'nav' | 'projects' | 'actions';
  label: string;
  meta: string;
  keywords: string;
  icon: ReactNode;
  run: () => void;
}

interface CommandPaletteProps {
  open: boolean;
  locale: Locale;
  onClose: () => void;
  onToggleLocale: () => void;
  onCopyGithub: () => void;
  onCopySite: () => void;
  onInspectProject: (project: ProjectItem) => void;
}

export function CommandPalette({
  open,
  locale,
  onClose,
  onToggleLocale,
  onCopyGithub,
  onCopySite,
  onInspectProject,
}: CommandPaletteProps) {
  const [rendered, setRendered] = useState(open);
  const [closing, setClosing] = useState(false);
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const panelRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);
  const exitTimerRef = useRef<number | null>(null);

  useEffect(() => {
    if (exitTimerRef.current !== null) {
      window.clearTimeout(exitTimerRef.current);
      exitTimerRef.current = null;
    }

    if (open) {
      setRendered(true);
      setClosing(false);
      return;
    }

    if (rendered) {
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      setClosing(true);
      exitTimerRef.current = window.setTimeout(
        () => {
          setRendered(false);
          setClosing(false);
          exitTimerRef.current = null;
        },
        reduced ? 90 : 175,
      );
    }

    return () => {
      if (exitTimerRef.current !== null) {
        window.clearTimeout(exitTimerRef.current);
      }
    };
  }, [open, rendered]);

  const items = useMemo<CommandItem[]>(() => {
    const jumpTo = (selector: string) => {
      onClose();
      const target = document.querySelector(selector);
      target?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    };

    const nexus = PROJECTS.find((p) => p.id === 'nexus-ops');

    const navItems: CommandItem[] = [
      {
        id: 'nav-top',
        group: 'nav',
        label: UI_COPY.palette.items.top[locale],
        meta: '#top',
        keywords: 'top home hero overview наверх начало',
        icon: <IconArrowUp size={14} />,
        run: () => {
          onClose();
          window.scrollTo({ top: 0, behavior: 'smooth' });
        },
      },
      {
        id: 'nav-work',
        group: 'nav',
        label: UI_COPY.palette.items.work[locale],
        meta: '#work',
        keywords: 'work projects repos selected проекты репозитории',
        icon: <IconArrowDown size={14} />,
        run: () => jumpTo('#work'),
      },
      {
        id: 'nav-stack',
        group: 'nav',
        label: UI_COPY.palette.items.stack[locale],
        meta: '#stack',
        keywords: 'stack tech skills tools стек технологии',
        icon: <IconArrowDown size={14} />,
        run: () => jumpTo('#stack'),
      },
      {
        id: 'nav-principles',
        group: 'nav',
        label: UI_COPY.palette.items.principles[locale],
        meta: '#principles',
        keywords: 'principles approach build architecture принципы подход архитектура',
        icon: <IconArrowDown size={14} />,
        run: () => jumpTo('#principles'),
      },
    ];

    const projectItems: CommandItem[] = PROJECTS.map((project) => ({
      id: `proj-${project.id}`,
      group: 'projects',
      label: project.name,
      meta: project.kindLabel[locale],
      keywords: `${project.name} ${project.summary.en} ${project.summary.ru} ${project.stack.join(' ')}`,
      icon: <IconArrowUpRight size={14} />,
      run: () => {
        onClose();
        window.open(project.repoUrl, '_blank', 'noopener,noreferrer');
      },
    }));

    if (nexus) {
      projectItems.push({
        id: 'inspect-nexus',
        group: 'projects',
        label: UI_COPY.palette.items.inspectNexus[locale],
        meta: 'dialog',
        keywords: 'inspect architecture monorepo nexus-ops архитектура обзор',
        icon: <IconLayers size={14} />,
        run: () => {
          onClose();
          onInspectProject(nexus);
        },
      });
    }

    const actionItems: CommandItem[] = [
      {
        id: 'act-lang',
        group: 'actions',
        label: UI_COPY.palette.items.switchLang[locale],
        meta: locale === 'en' ? 'EN → RU' : 'RU → EN',
        keywords: 'language locale english russian язык русский английский',
        icon: <IconGlobe size={14} />,
        run: () => {
          onToggleLocale();
          onClose();
        },
      },
      {
        id: 'act-copy-gh',
        group: 'actions',
        label: UI_COPY.palette.items.copyGithub[locale],
        meta: PROFILE.handle,
        keywords: 'copy github url link profile копировать ссылку',
        icon: <IconCopy size={14} />,
        run: () => {
          onCopyGithub();
          onClose();
        },
      },
      {
        id: 'act-copy-site',
        group: 'actions',
        label: UI_COPY.palette.items.copySite[locale],
        meta: 'github.io',
        keywords: 'copy site portfolio url link копировать сайт',
        icon: <IconCopy size={14} />,
        run: () => {
          onCopySite();
          onClose();
        },
      },
    ];

    return [...navItems, ...projectItems, ...actionItems];
  }, [locale, onClose, onCopyGithub, onCopySite, onInspectProject, onToggleLocale]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    return items.filter(
      (item) =>
        item.label.toLowerCase().includes(q) ||
        item.meta.toLowerCase().includes(q) ||
        item.keywords.toLowerCase().includes(q),
    );
  }, [items, query]);

  useEffect(() => {
    if (!open) return;
    previousFocusRef.current = document.activeElement as HTMLElement | null;
    setQuery('');
    setActiveIndex(0);
    window.requestAnimationFrame(() => inputRef.current?.focus());

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    return () => {
      document.body.style.overflow = prevOverflow;
      const target = previousFocusRef.current;
      window.requestAnimationFrame(() => {
        if (!document.querySelector('[role="dialog"][data-state="open"]')) {
          target?.focus();
        }
      });
    };
  }, [open]);

  useEffect(() => {
    if (activeIndex >= filtered.length) {
      setActiveIndex(0);
    }
  }, [activeIndex, filtered.length]);

  useEffect(() => {
    if (!open) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onClose();
        return;
      }
      if (event.key === 'ArrowDown') {
        event.preventDefault();
        setActiveIndex((prev) => (filtered.length === 0 ? 0 : (prev + 1) % filtered.length));
        return;
      }
      if (event.key === 'ArrowUp') {
        event.preventDefault();
        setActiveIndex((prev) =>
          filtered.length === 0 ? 0 : (prev - 1 + filtered.length) % filtered.length,
        );
        return;
      }
      if (event.key === 'Tab' && panelRef.current) {
        const focusable = Array.from(
          panelRef.current.querySelectorAll<HTMLElement>(
            'input:not([disabled]), button:not([disabled]), [tabindex]:not([tabindex="-1"])',
          ),
        );
        if (focusable.length === 0) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
        return;
      }
      if (event.key === 'Enter' && filtered[activeIndex]) {
        event.preventDefault();
        filtered[activeIndex].run();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeIndex, filtered, onClose, open]);

  if (!rendered) return null;

  const groupedOrder: Array<CommandItem['group']> = ['nav', 'projects', 'actions'];

  return (
    <div
      className="dialog-backdrop palette-backdrop"
      data-state={closing ? 'closing' : 'open'}
      role="presentation"
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
    >
      <div
        ref={panelRef}
        className="palette-panel"
        data-state={closing ? 'closing' : 'open'}
        role="dialog"
        aria-modal="true"
        aria-label={UI_COPY.palette.ariaLabel[locale]}
      >
        <div className="palette-search">
          <IconSearch size={16} />
          <input
            ref={inputRef}
            type="text"
            className="palette-input"
            value={query}
            onChange={(event) => {
              setQuery(event.target.value);
              setActiveIndex(0);
            }}
            placeholder={UI_COPY.palette.placeholder[locale]}
            aria-label={UI_COPY.palette.placeholder[locale]}
            autoComplete="off"
            spellCheck={false}
          />
          <kbd className="kbd">Esc</kbd>
        </div>

        <div className="palette-list" role="listbox">
          {filtered.length === 0 ? (
            <div className="palette-empty">{UI_COPY.palette.empty[locale]}</div>
          ) : (
            groupedOrder.map((groupKey) => {
              const groupItems = filtered.filter((item) => item.group === groupKey);
              if (groupItems.length === 0) return null;

              return (
                <div key={groupKey}>
                  <div className="palette-group-label">{UI_COPY.palette.groups[groupKey][locale]}</div>
                  {groupItems.map((item) => {
                    const flatIndex = filtered.indexOf(item);
                    const isActive = flatIndex === activeIndex;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        role="option"
                        aria-selected={isActive}
                        data-active={isActive}
                        className="palette-item"
                        onMouseMove={() => setActiveIndex(flatIndex)}
                        onClick={() => item.run()}
                      >
                        <span className="palette-item-left">
                          {item.icon}
                          <span className="palette-item-title">{item.label}</span>
                        </span>
                        <span className="palette-item-meta">{item.meta}</span>
                      </button>
                    );
                  })}
                </div>
              );
            })
          )}
        </div>

        <div className="palette-foot">
          <div className="palette-hints">
            <span>
              <kbd className="kbd">↑↓</kbd> {UI_COPY.palette.hints.navigate[locale]}
            </span>
            <span>
              <kbd className="kbd">Enter</kbd> {UI_COPY.palette.hints.run[locale]}
            </span>
            <span>
              <kbd className="kbd">Esc</kbd> {UI_COPY.palette.hints.close[locale]}
            </span>
          </div>
          <span className="tabular">{filtered.length}</span>
        </div>
      </div>
    </div>
  );
}
