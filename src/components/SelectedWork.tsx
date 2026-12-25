import { useState } from 'react';
import {
  PROJECTS,
  UI_COPY,
  type ArchLayer,
  type Locale,
  type ProjectCategory,
  type ProjectItem,
} from '../data/content';
import { useReveal } from '../hooks/useReveal';
import { IconArrowUpRight, IconGitHub, IconLayers } from './Icons';

interface SelectedWorkProps {
  locale: Locale;
  onInspect: (project: ProjectItem) => void;
}

const FILTER_OPTIONS: ProjectCategory[] = ['all', 'fullstack', 'frontend', 'experiments'];

function NexusTopologyDiagram({
  layers,
  activeId,
  onSelect,
}: {
  layers: ArchLayer[];
  activeId: string;
  onSelect: (id: string) => void;
}) {
  const activeStroke = '#58a6ff';
  const idleStroke = 'rgba(196, 212, 232, 0.22)';
  const activeFill = 'rgba(88, 166, 255, 0.14)';
  const idleFill = '#101620';

  const isSelected = (id: string) => activeId === id;

  return (
    <svg
      className="arch-diagram"
      viewBox="0 0 420 206"
      role="img"
      aria-label="nexus-ops monorepo architecture diagram"
    >
      <defs>
        <marker
          id="arch-arrow"
          viewBox="0 0 8 8"
          refX="7"
          refY="4"
          markerWidth="5"
          markerHeight="5"
          orient="auto-start-reverse"
        >
          <path d="M0 1 L7 4 L0 7" fill="none" stroke="rgba(196,212,232,0.45)" strokeWidth="1.4" />
        </marker>
      </defs>

      {/* Subtle guide frame */}
      <rect
        x="4"
        y="4"
        width="412"
        height="198"
        rx="8"
        fill="#090d13"
        stroke="rgba(196,212,232,0.08)"
      />

      {/* Connector lines */}
      <line
        x1="158"
        y1="52"
        x2="258"
        y2="52"
        stroke="rgba(88,166,255,0.55)"
        strokeWidth="1.25"
        markerEnd="url(#arch-arrow)"
        markerStart="url(#arch-arrow)"
      />
      <text
        x="208"
        y="44"
        textAnchor="middle"
        fill="#8291a5"
        fontSize="9.5"
        fontFamily="JetBrains Mono, monospace"
      >
        REST + SSE
      </text>

      <line
        x1="92"
        y1="82"
        x2="164"
        y2="122"
        stroke="rgba(196,212,232,0.28)"
        strokeWidth="1.15"
        strokeDasharray="3 3"
      />
      <line
        x1="328"
        y1="82"
        x2="256"
        y2="122"
        stroke="rgba(196,212,232,0.28)"
        strokeWidth="1.15"
        strokeDasharray="3 3"
      />

      {/* apps/web */}
      <g
        className="arch-node-btn"
        onClick={() => onSelect('web')}
        role="button"
        tabIndex={0}
        aria-label={layers[0]?.label ?? 'apps/web'}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            onSelect('web');
          }
        }}
      >
        <rect
          x="22"
          y="24"
          width="136"
          height="58"
          rx="6"
          fill={isSelected('web') ? activeFill : idleFill}
          stroke={isSelected('web') ? activeStroke : idleStroke}
          strokeWidth={isSelected('web') ? 1.5 : 1}
        />
        <text
          x="90"
          y="48"
          textAnchor="middle"
          fill={isSelected('web') ? '#e6edf3' : '#a8b4c4'}
          fontSize="11.5"
          fontWeight="600"
          fontFamily="JetBrains Mono, monospace"
        >
          apps/web
        </text>
        <text
          x="90"
          y="66"
          textAnchor="middle"
          fill="#8291a5"
          fontSize="9.5"
          fontFamily="JetBrains Mono, monospace"
        >
          React 19 · Vite
        </text>
      </g>

      {/* apps/api */}
      <g
        className="arch-node-btn"
        onClick={() => onSelect('api')}
        role="button"
        tabIndex={0}
        aria-label={layers[1]?.label ?? 'apps/api'}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            onSelect('api');
          }
        }}
      >
        <rect
          x="262"
          y="24"
          width="136"
          height="58"
          rx="6"
          fill={isSelected('api') ? activeFill : idleFill}
          stroke={isSelected('api') ? activeStroke : idleStroke}
          strokeWidth={isSelected('api') ? 1.5 : 1}
        />
        <text
          x="330"
          y="48"
          textAnchor="middle"
          fill={isSelected('api') ? '#e6edf3' : '#a8b4c4'}
          fontSize="11.5"
          fontWeight="600"
          fontFamily="JetBrains Mono, monospace"
        >
          apps/api
        </text>
        <text
          x="330"
          y="66"
          textAnchor="middle"
          fill="#8291a5"
          fontSize="9.5"
          fontFamily="JetBrains Mono, monospace"
        >
          node:http · SSE
        </text>
      </g>

      {/* packages/shared */}
      <g
        className="arch-node-btn"
        onClick={() => onSelect('shared')}
        role="button"
        tabIndex={0}
        aria-label={layers[2]?.label ?? 'packages/shared'}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            onSelect('shared');
          }
        }}
      >
        <rect
          x="120"
          y="108"
          width="180"
          height="42"
          rx="6"
          fill={isSelected('shared') ? activeFill : idleFill}
          stroke={isSelected('shared') ? activeStroke : idleStroke}
          strokeWidth={isSelected('shared') ? 1.5 : 1}
        />
        <text
          x="210"
          y="133"
          textAnchor="middle"
          fill={isSelected('shared') ? '#e6edf3' : '#a8b4c4'}
          fontSize="11"
          fontWeight="500"
          fontFamily="JetBrains Mono, monospace"
        >
          packages/shared/types.ts
        </text>
      </g>

      {/* docker + ci bar */}
      <g
        className="arch-node-btn"
        onClick={() => onSelect('infra')}
        role="button"
        tabIndex={0}
        aria-label={layers[3]?.label ?? 'docker + ci'}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            onSelect('infra');
          }
        }}
      >
        <rect
          x="22"
          y="162"
          width="376"
          height="28"
          rx="5"
          fill={isSelected('infra') ? 'rgba(63, 185, 80, 0.14)' : '#101620'}
          stroke={isSelected('infra') ? '#3fb950' : 'rgba(63, 185, 80, 0.32)'}
          strokeWidth={isSelected('infra') ? 1.5 : 1}
        />
        <text
          x="210"
          y="180"
          textAnchor="middle"
          fill={isSelected('infra') ? '#e6edf3' : '#8291a5'}
          fontSize="10"
          fontFamily="JetBrains Mono, monospace"
        >
          docker-compose.yml · GitHub Actions CI · node:test
        </text>
      </g>
    </svg>
  );
}

export function SelectedWork({ locale, onInspect }: SelectedWorkProps) {
  const [activeFilter, setActiveFilter] = useState<ProjectCategory>('all');
  const [activeLayerId, setActiveLayerId] = useState<string>('web');
  const { ref, visible } = useReveal<HTMLElement>();

  const filteredProjects =
    activeFilter === 'all'
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === activeFilter);

  return (
    <section
      id="work"
      ref={ref}
      className="section reveal"
      data-visible={visible}
      aria-labelledby="work-heading"
    >
      <div className="container">
        <div className="section-header section-header-split">
          <div>
            <div className="section-eyebrow tabular">{UI_COPY.work.eyebrow[locale]}</div>
            <h2 id="work-heading" className="section-title">
              {UI_COPY.work.title[locale]}
            </h2>
            <p className="section-desc">{UI_COPY.work.desc[locale]}</p>
          </div>

          <div className="filter-bar" role="group" aria-label="Filter repositories">
            {FILTER_OPTIONS.map((option) => (
              <button
                key={option}
                type="button"
                className="filter-btn"
                aria-pressed={activeFilter === option}
                onClick={() => setActiveFilter(option)}
              >
                {UI_COPY.work.filters[option][locale]}
              </button>
            ))}
          </div>
        </div>

        <div className="work-grid">
          {filteredProjects.map((project) => {
            const isFeatured = Boolean(project.featured);
            const isSolo = filteredProjects.length === 1 && !isFeatured;
            const layers = project.archLayers ?? [];
            const activeLayer = layers.find((layer) => layer.id === activeLayerId) ?? layers[0];

            return (
              <article
                key={project.id}
                className={`project-card${isFeatured ? ' project-card-featured' : ''}${isSolo ? ' project-card-solo' : ''}`}
              >
                <div className={isFeatured ? 'project-card-featured-inner' : undefined}>
                  <div className="project-card-body">
                    <div className="project-meta-row">
                      <span className="project-index tabular">{project.index}</span>
                      <span
                        className={`project-kind${project.featured ? ' project-kind-featured' : ''}`}
                      >
                        {project.kindLabel[locale]}
                      </span>
                    </div>

                    <h3 className="project-title">
                      <a href={project.repoUrl} target="_blank" rel="noreferrer">
                        {project.name}
                      </a>
                    </h3>

                    <p className="project-summary">{project.summary[locale]}</p>

                    <ul className="project-highlights">
                      {project.highlights[locale].slice(0, isFeatured ? 4 : 3).map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>

                    <div className="tag-list">
                      {project.stack.map((tech) => (
                        <span key={tech} className="tag">
                          {tech}
                        </span>
                      ))}
                    </div>

                    <div className="project-actions">
                      <a
                        href={project.repoUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="btn btn-secondary btn-sm"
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
                          className="btn btn-ghost btn-sm"
                        >
                          <span>{UI_COPY.work.liveSite[locale]}</span>
                          <IconArrowUpRight size={13} />
                        </a>
                      ) : null}

                      <button
                        type="button"
                        className="btn btn-ghost btn-sm"
                        onClick={() => onInspect(project)}
                        aria-haspopup="dialog"
                      >
                        <IconLayers size={14} />
                        <span>{UI_COPY.work.inspect[locale]}</span>
                      </button>
                    </div>
                  </div>

                  {isFeatured && layers.length > 0 && activeLayer ? (
                    <div className="arch-pane">
                      <div className="arch-pane-head">
                        <span>{UI_COPY.work.archHeader[locale]}</span>
                        <span>{UI_COPY.work.archHint[locale]}</span>
                      </div>

                      <NexusTopologyDiagram
                        layers={layers}
                        activeId={activeLayer.id}
                        onSelect={setActiveLayerId}
                      />

                      <div className="arch-tabs" role="tablist" aria-label={UI_COPY.work.archHeader[locale]}>
                        {layers.map((layer) => (
                          <button
                            key={layer.id}
                            type="button"
                            role="tab"
                            className="arch-tab"
                            aria-selected={activeLayer.id === layer.id}
                            onClick={() => setActiveLayerId(layer.id)}
                          >
                            {layer.label}
                          </button>
                        ))}
                      </div>

                      <div className="arch-detail-box" role="tabpanel">
                        <p className="arch-detail-title">{activeLayer.path}</p>
                        <p className="arch-detail-copy">{activeLayer.summary[locale]}</p>
                      </div>
                    </div>
                  ) : null}
                </div>

                {!isFeatured && project.pipelineSteps ? (
                  <div className="arch-visual-strip">
                    <div className="pipeline-strip" aria-label="Deployment pipeline">
                      {project.pipelineSteps.map((step, idx) => (
                        <span key={step} style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
                          <span
                            className={`pipeline-step${idx === project.pipelineSteps!.length - 1 ? ' pipeline-step-live' : ''}`}
                          >
                            {step}
                          </span>
                          {idx < project.pipelineSteps!.length - 1 ? (
                            <span aria-hidden="true">→</span>
                          ) : null}
                        </span>
                      ))}
                    </div>
                  </div>
                ) : null}
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
