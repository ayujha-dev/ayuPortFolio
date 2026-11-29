'use client';

import React from 'react';
import { type ProjectEntry } from '@/data/portfolio';
import { useTransitionNav } from '@/context/TransitionContext';
import { DashedFrame } from '@/components/ui/DashedFrame';
import { ActionButton } from '@/components/ui/ActionButton';
import { AccentAsterisk } from '@/components/ui/AccentAsterisk';

interface WorksIndexViewProps {
  projects: ProjectEntry[];
}

export const WorksIndexView: React.FC<WorksIndexViewProps> = ({ projects }) => {
  const { navigateTo } = useTransitionNav();

  return (
    <div
      className="site-gutter"
      style={{
        paddingTop: 'calc(5vh + 6.5rem)',
        paddingBottom: 'clamp(4rem, 10vh, 7rem)',
        minHeight: '100dvh',
      }}
    >
      <DashedFrame sides={['top', 'right', 'bottom', 'left']} className="site-wrap glass-panel">
        <DashedFrame sides={['bottom']} className="grid-36-64">
          <DashedFrame
            sides={['bottom']}
            mdSides={['right']}
            style={{
              padding: 'clamp(1.25rem, 2.5vw, 2.5rem)',
              display: 'flex',
              flexDirection: 'column',
              gap: '1rem',
            }}
          >
            <p
              className="font-mono"
              style={{
                margin: 0,
                fontSize: '10px',
                letterSpacing: '0.2em',
                textTransform: 'uppercase',
                color: 'var(--c-text-ghost)',
              }}
            >
              Archive // {projects.length} Repositories
            </p>
            <h1
              className="font-display"
              style={{
                margin: 0,
                fontSize: 'clamp(3rem, 6vw, 5.5rem)',
                lineHeight: 0.88,
                fontWeight: 700,
                letterSpacing: '-0.03em',
                color: 'var(--c-off-text)',
              }}
            >
              All{' '}
              <span style={{ whiteSpace: 'nowrap' }}>
                works<AccentAsterisk size="0.34em" className="ml-[0.06em] align-baseline" />
              </span>
            </h1>
          </DashedFrame>

          <div
            style={{
              padding: 'clamp(1.25rem, 2.5vw, 2.5rem)',
              display: 'flex',
              alignItems: 'flex-end',
              justifyContent: 'space-between',
              flexWrap: 'wrap',
              gap: '1.5rem',
            }}
          >
            <p
              style={{
                margin: 0,
                maxWidth: '30rem',
                fontSize: 'clamp(0.9375rem, 1.05vw, 1.0625rem)',
                lineHeight: 1.6,
                color: 'var(--c-text-2)',
              }}
            >
              Complete index of curated builds, BL4NK utilities, browser AI labs, and open-source
              forks by Ayush Kumar Jha.
            </p>
            <ActionButton text="Back home" href="/" />
          </div>
        </DashedFrame>

        <div className="grid-works-2col">
          {projects.map((project, idx) => (
            <DashedFrame
              key={project.slug}
              sides={['bottom']}
              mdSides={idx % 2 === 0 ? ['right', 'bottom'] : ['bottom']}
              style={{
                padding: 'clamp(1.25rem, 2.5vw, 2.25rem)',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                gap: '1.25rem',
              }}
            >
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                <a
                  href={`/work/${project.slug}`}
                  onClick={(e) => {
                    e.preventDefault();
                    navigateTo(`/work/${project.slug}`);
                  }}
                  style={{
                    display: 'block',
                    aspectRatio: '16 / 10',
                    overflow: 'hidden',
                    backgroundColor: 'var(--c-raised)',
                    border: '1px solid var(--c-glass-border)',
                  }}
                >
                  {project.featuredMedia.type === 'video' ? (
                    <video
                      src={project.featuredMedia.src}
                      poster={project.featuredMedia.poster}
                      autoPlay
                      loop
                      muted
                      playsInline
                      style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
                    />
                  ) : (
                    <img
                      src={project.featuredMedia.src}
                      alt={project.featuredMedia.alt}
                      loading="lazy"
                      style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
                    />
                  )}
                </a>

                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span
                    className="font-mono"
                    style={{
                      fontSize: '10px',
                      letterSpacing: '0.2em',
                      color: 'var(--c-accent)',
                    }}
                  >
                    {project.code} · {project.details.year}
                  </span>
                  <span
                    className="font-mono"
                    style={{
                      fontSize: '10px',
                      letterSpacing: '0.16em',
                      color: 'var(--c-text-ghost)',
                      textTransform: 'uppercase',
                    }}
                  >
                    {project.isFork ? 'FORK' : project.isSecret ? 'PRIVATE' : 'PUBLIC'}
                  </span>
                </div>

                <h2
                  className="font-display"
                  style={{
                    margin: 0,
                    fontSize: 'clamp(1.5rem, 2.6vw, 2.25rem)',
                    lineHeight: 1.05,
                    fontWeight: 700,
                    letterSpacing: '-0.025em',
                    color: 'var(--c-off-text)',
                  }}
                >
                  <a
                    href={`/work/${project.slug}`}
                    onClick={(e) => {
                      e.preventDefault();
                      navigateTo(`/work/${project.slug}`);
                    }}
                  >
                    {project.title}
                  </a>
                </h2>

                <p style={{ margin: 0, fontSize: '0.9375rem', lineHeight: 1.6, color: 'var(--c-text-2)' }}>
                  {project.summary}
                </p>
              </div>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem', alignItems: 'center', justifyContent: 'space-between' }}>
                <ActionButton text="Open case" href={`/work/${project.slug}`} />
                {project.liveUrl && (
                  <ActionButton text="Live" href={project.liveUrl} external accent />
                )}
              </div>
            </DashedFrame>
          ))}
        </div>
      </DashedFrame>
    </div>
  );
};
