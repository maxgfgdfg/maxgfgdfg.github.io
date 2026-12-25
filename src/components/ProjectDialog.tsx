import { useEffect, useRef, useState } from 'react';
import { UI_COPY, type Locale, type ProjectItem } from '../data/content';
import { IconArrowUpRight, IconCheck, IconClose, IconCopy, IconGitHub } from './Icons';

interface ProjectDialogProps {
  project: ProjectItem | null;
  locale: Locale;
  onClose: () => void;
  onCopyUrl: (url: string) => void;
}

export function ProjectDialog({ project, locale, onClose, onCopyUrl }: ProjectDialogProps) {
  const dialogRef = useRef<HTMLDivElement | null>(null);
  const closeRef = useRef<HTMLButtonElement | null>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!project) return;
    previousFocusRef.current = document.activeElement as HTMLElement | null;
    closeRef.current?.focus();
    setCopied(false);

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onClose();
        return;
      }
      if (event.key === 'Tab' && dialogRef.current) {
        const focusable = Array.from(
          dialogRef.current.querySelectorAll<HTMLElement>(
            'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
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
      }
    };

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
      previousFocusRef.current?.focus();
    };
  }, [project, onClose]);

  if (!project) return null;

  function handleCopy() {
    if (!project) return;
    onCopyUrl(project.repoUrl);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  }

  return (
    <div
      className="dialog-backdrop"
      role="presentation"
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
    >
      <div
        ref={dialogRef}
        className="dialog-panel"
        role="dialog"
        aria-modal="true"
        aria-labelledby="project-dialog-title"
      >
        <div className="dialog-head">
          <div>
            <div className="project-meta-row" style={{ marginBottom: 8 }}>
              <span className="project-index tabular">{project.index}</span>
              <span
                className={`project-kind${project.featured ? ' project-kind-featured' : ''}`}
              >
                {project.kindLabel[locale]}
              </span>
            </div>
            <h2 id="project-dialog-title" className="project-title">
              {project.name}
            </h2>
          </div>

          <button
            ref={closeRef}
            type="button"
            className="icon-btn"
            onClick={onClose}
            aria-label={UI_COPY.work.close[locale]}
          >
            <IconClose size={16} />
          </button>
        </div>

        <div className="dialog-body">
          <div>
            <h3 className="dialog-subtitle">{UI_COPY.work.dialogArch[locale]}</h3>
            <p className="project-summary">{project.architectureNotes[locale]}</p>
          </div>

          <div>
            <h3 className="dialog-subtitle">{UI_COPY.work.dialogHighlights[locale]}</h3>
            <ul className="project-highlights">
              {project.highlights[locale].map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="dialog-subtitle">{UI_COPY.work.dialogStack[locale]}</h3>
            <div className="tag-list" style={{ paddingTop: 0 }}>
              {project.stack.map((tech) => (
                <span key={tech} className="tag">
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="dialog-foot">
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
            <a
              href={project.repoUrl}
              target="_blank"
              rel="noreferrer"
              className="btn btn-primary btn-sm"
            >
              <IconGitHub size={14} />
              <span>{UI_COPY.work.source[locale]}</span>
              <IconArrowUpRight size={13} />
            </a>

            {project.liveUrl ? (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noreferrer"
                className="btn btn-secondary btn-sm"
              >
                <span>{UI_COPY.work.liveSite[locale]}</span>
                <IconArrowUpRight size={13} />
              </a>
            ) : null}
          </div>

          <button
            type="button"
            className="copy-inline-btn"
            data-copied={copied}
            onClick={handleCopy}
          >
            {copied ? <IconCheck size={13} /> : <IconCopy size={13} />}
            <span>{copied ? UI_COPY.hero.copied[locale] : UI_COPY.work.copyRepoUrl[locale]}</span>
          </button>
        </div>
      </div>
    </div>
  );
}
