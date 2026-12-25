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
  const signalBlue = '#58a6ff';
  const signalGreen = '#3fb950';
  const idleStroke = 'rgba(206, 222, 244, 0.2)';
  const activeFill = 'rgba(88, 166, 255, 0.14)';
  const idleFill = '#0e131b';

  const isSelected = (id: string) => activeId === id;
  const webApiLit = isSelected('web') || isSelected('api');
  const webSharedLit = isSelected('web') || isSelected('shared');
  const apiSharedLit = isSelected('api') || isSelected('shared');
  const infraLit = isSelected('infra');

  return (
    <svg
      className="arch-diagram"
      viewBox="0 0 420 206"
      role="img"
      aria-label="nexus-ops monorepo architecture signal diagram"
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
          <path d="M0 1 L7 4 L0 7" fill="none" stroke="rgba(206,222,244,0.48)" strokeWidth="1.4" />
        </marker>
        <marker
          id="arch-arrow-active"
          viewBox="0 0 8 8"
          refX="7"
          refY="4"
          markerWidth="5"
          markerHeight="5"
          orient="auto-start-reverse"
        >
          <path d="M0 1 L7 4 L0 7" fill="none" stroke={signalBlue} strokeWidth="1.4" />
        </marker>
      </defs>

      <rect
        x="4"
        y="4"
        width="412"
        height="198"
        rx="8"
        fill="#080b10"
        stroke="rgba(206,222,244,0.08)"
      />

      {/* Active signal links */}
      <line
        className="arch-signal-path"
        x1="158"
        y1="53"
        x2="258"
        y2="53"
        stroke={webApiLit ? signalBlue : 'rgba(206,222,244,0.28)'}
        strokeWidth={webApiLit ? 1.75 : 1.15}
        opacity={webApiLit ? 1 : 0.65}
        markerEnd={webApiLit ? 'url(#arch-arrow-active)' : 'url(#arch-arrow)'}
        markerStart={webApiLit ? 'url(#arch-arrow-active)' : 'url(#arch-arrow)'}
      />
      <text
        x="208"
        y="44"
        textAnchor="middle"
        fill={webApiLit ? '#e6edf3' : '#8493a8'}
        fontSize="9.5"
        fontFamily="JetBrains Mono, monospace"
      >
        REST + SSE
      </text>

      <line
        className="arch-signal-path"
        x1="92"
        y1="82"
        x2="164"
        y2="112"
        stroke={webSharedLit ? signalBlue : 'rgba(206,222,244,0.24)'}
        strokeWidth={webSharedLit ? 1.5 : 1.1}
        strokeDasharray="3 3"
        opacity={webSharedLit ? 1 : 0.6}
      />
      <line
        className="arch-signal-path"
        x1="328"
        y1="82"
        x2="256"
        y2="112"
        stroke={apiSharedLit ? signalBlue : 'rgba(206,222,244,0.24)'}
        strokeWidth={apiSharedLit ? 1.5 : 1.1}
        strokeDasharray="3 3"
        opacity={apiSharedLit ? 1 : 0.6}
      />

      {/* Infra vertical ticks */}
      <line
        className="arch-signal-path"
        x1="90"
        y1="82"
        x2="90"
        y2="162"
        stroke={infraLit ? signalGreen : 'rgba(206,222,244,0.12)'}
        strokeWidth={infraLit ? 1.4 : 1}
        opacity={infraLit ? 0.9 : 0.45}
      />
      <line
        className="arch-signal-path"
        x1="330"
        y1="82"
        x2="330"
        y2="162"
        stroke={infraLit ? signalGreen : 'rgba(206,222,244,0.12)'}
        strokeWidth={infraLit ? 1.4 : 1}
        opacity={infraLit ? 0.9 : 0.45}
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
          stroke={isSelected('web') ? signalBlue : idleStroke}
          strokeWidth={isSelected('web') ? 1.5 : 1}
        />
        <text
          x="90"
          y="48"
          textAnchor="middle"
          fill={isSelected('web') ? '#e6edf3' : '#adb9c9'}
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
          fill="#8493a8"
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
          stroke={isSelected('api') ? signalBlue : idleStroke}
          strokeWidth={isSelected('api') ? 1.5 : 1}
        />
        <text
          x="330"
          y="48"
          textAnchor="middle"
          fill={isSelected('api') ? '#e6edf3' : '#adb9c9'}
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
          fill="#8493a8"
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
          stroke={isSelected('shared') ? signalBlue : idleStroke}
          strokeWidth={isSelected('shared') ? 1.5 : 1}
        />
        <text
          x="210"
          y="133"
          textAnchor="middle"
          fill={isSelected('shared') ? '#e6edf3' : '#adb9c9'}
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
          fill={infraLit ? 'rgba(63, 185, 80, 0.14)' : '#0e131b'}
          stroke={infraLit ? signalGreen : 'rgba(63, 185, 80, 0.34)'}
          strokeWidth={infraLit ? 1.5 : 1}
        />
        <text
          x="210"
          y="180"
          textAnchor="middle"
          fill={infraLit ? '#e6edf3' : '#8493a8'}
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

  const featuredProject = filteredProjects.find((project) => project.featured);
  const secondaryProjects = filteredProjects.filter((project) => !project.featured);

  return (
    <section
      id="work"
      ref={ref}
      className="section-work reveal"
      data-visible={visible}
      aria-labelledby="work-heading"
    >
      <div className="container">
        <div className="section-head section-head-split">
          <h2 id="work-heading" className="section-title">
            {UI_COPY.work.title[locale]}
          </h2>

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

        {featuredProject && featuredProject.archLayers ? (() => {
          const layers = featuredProject.archLayers;
          const activeLayer = layers.find((layer) => layer.id === activeLayerId) ?? layers[0];

          return (
            <article className="lead-plate">
              <div className="lead-plate-grid">
                <div className="lead-plate-body">
                  <div className="project-meta-row">
                    <span className="project-index tabular">{featuredProject.index}</span>
                    <span className="project-kind">{featuredProject.kindLabel[locale]}</span>
                  </div>

                  <h3 className="project-title-lead">
                    <a href={featuredProject.repoUrl} target="_blank" rel="noreferrer">
                      {featuredProject.name}
                    </a>
                  </h3>

                  <p className="project-summary">{featuredProject.summary[locale]}</p>

                  <ul className="project-highlights">
                    {featuredProject.highlights[locale].map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>

                  <div className="tag-line">
                    {featuredProject.stack.map((tech) => (
                      <span key={tech} className="tag-pill">
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="project-actions">
                    <a
                      href={featuredProject.repoUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="btn btn-secondary btn-sm"
                    >
                      <IconGitHub size={14} />
                      <span>{UI_COPY.work.source[locale]}</span>
                      <IconArrowUpRight size={13} />
                    </a>

                    <button
                      type="button"
                      className="btn btn-ghost btn-sm"
                      onClick={() => onInspect(featuredProject)}
                      aria-haspopup="dialog"
                    >
                      <IconLayers size={14} />
                      <span>{UI_COPY.work.inspect[locale]}</span>
                    </button>
                  </div>
                </div>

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
                    <div key={activeLayer.id} className="arch-detail-inner">
                      <p className="arch-detail-title">{activeLayer.path}</p>
                      <p className="arch-detail-copy">{activeLayer.summary[locale]}</p>
                    </div>
                  </div>
                </div>
              </div>
            </article>
          );
        })() : null}

        {secondaryProjects.length > 0 ? (
          <div className="work-index">
            {secondaryProjects.map((project) => (
              <article key={project.id} className="work-row">
                <div className="project-index tabular">{project.index}</div>

                <div>
                  <div className="project-meta-row" style={{ marginBottom: 8 }}>
                    <span className="project-kind project-kind-quiet">
                      {project.kindLabel[locale]}
                    </span>
                  </div>
                  <h3 className="work-row-title">
                    <a href={project.repoUrl} target="_blank" rel="noreferrer">
                      {project.name}
                    </a>
                  </h3>
                  <p className="work-row-desc">{project.summary[locale]}</p>
                </div>

                <div className="work-row-meta">
                  {project.pipelineSteps ? (
                    <div className="pipeline-strip" aria-label="Deployment pipeline">
                      {project.pipelineSteps.map((step, idx) => (
                        <span
                          key={step}
                          style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}
                        >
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
                  ) : null}
                  <div className="tag-line" style={{ paddingTop: 0 }}>
                    {project.stack.map((tech) => (
                      <span key={tech}>{tech}</span>
                    ))}
                  </div>
                </div>

                <div className="work-row-actions">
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
              </article>
            ))}
          </div>
        ) : null}
      </div>
    </section>
  );
}
