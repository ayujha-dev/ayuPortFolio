'use client';

import React from 'react';
import { type ProjectEntry } from '@/data/portfolio';
import { DashedFrame } from '@/components/ui/DashedFrame';
import { ActionButton } from '@/components/ui/ActionButton';
import { AccentAsterisk } from '@/components/ui/AccentAsterisk';

interface ProjectCaseStudyProps {
  project: ProjectEntry;
  prevSlug: string;
  nextSlug: string;
}

export const ProjectCaseStudy: React.FC<ProjectCaseStudyProps> = ({
  project,
  prevSlug,
  nextSlug,
}) => {
  return (
    <article
      className="site-gutter"
      style={{
        paddingTop: 'calc(5vh + 6.5rem)',
        paddingBottom: 'clamp(4rem, 10vh, 7rem)',
        minHeight: '100dvh',
      }}
    >
      <DashedFrame sides={['top', 'right', 'bottom', 'left']} className="site-wrap glass-panel">
        {/* Top Meta + Title */}
        <DashedFrame sides={['bottom']} className="grid-36-64">
          <DashedFrame
            sides={['bottom']}
            mdSides={['right']}
            style={{
              padding: 'clamp(1.25rem, 2.5vw, 2.5rem)',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              gap: '1.5rem',
            }}
          >
            <div>
              <p
                className="font-mono"
                style={{
                  margin: '0 0 0.75rem',
                  fontSize: '10px',
                  letterSpacing: '0.2em',
                  textTransform: 'uppercase',
                  color: 'var(--c-accent)',
                }}
              >
                {project.code} // {project.clientOrScope}
              </p>
              <h1
                className="font-display"
                style={{
                  margin: 0,
                  fontSize: 'clamp(2.5rem, 5vw, 4.5rem)',
                  lineHeight: 0.92,
                  fontWeight: 700,
                  letterSpacing: '-0.03em',
                  color: 'var(--c-off-text)',
                }}
              >
                {project.title}
                <AccentAsterisk size="0.3em" className="ml-[0.06em] align-baseline" />
              </h1>
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem' }}>
              <ActionButton text="All works" href="/works" direction="prev" />
              {project.liveUrl && <ActionButton text="Live site" href={project.liveUrl} external accent badge />}
              {project.repoUrl && <ActionButton text="GitHub" href={project.repoUrl} external brand="github" />}
            </div>
          </DashedFrame>

          <div
            style={{
              padding: 'clamp(1.25rem, 2.5vw, 2.5rem)',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              gap: '1.5rem',
            }}
          >
            <p style={{ margin: 0, fontSize: 'clamp(1rem, 1.25vw, 1.15rem)', lineHeight: 1.6, color: 'var(--c-text)' }}>
              {project.summary}
            </p>

            <dl
              style={{
                margin: 0,
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))',
                gap: '1rem',
                paddingTop: '1.25rem',
                borderTop: '1px dashed var(--c-grid)',
              }}
            >
              <div>
                <dt
                  className="font-mono"
                  style={{
                    fontSize: '10px',
                    letterSpacing: '0.2em',
                    textTransform: 'uppercase',
                    color: 'var(--c-text-ghost)',
                  }}
                >
                  Year
                </dt>
                <dd style={{ margin: '0.25rem 0 0', fontSize: '0.9375rem' }}>{project.details.year}</dd>
              </div>
              <div>
                <dt
                  className="font-mono"
                  style={{
                    fontSize: '10px',
                    letterSpacing: '0.2em',
                    textTransform: 'uppercase',
                    color: 'var(--c-text-ghost)',
                  }}
                >
                  Role
                </dt>
                <dd style={{ margin: '0.25rem 0 0', fontSize: '0.9375rem' }}>{project.details.role}</dd>
              </div>
              <div>
                <dt
                  className="font-mono"
                  style={{
                    fontSize: '10px',
                    letterSpacing: '0.2em',
                    textTransform: 'uppercase',
                    color: 'var(--c-text-ghost)',
                  }}
                >
                  Deliverables
                </dt>
                <dd style={{ margin: '0.25rem 0 0', fontSize: '0.9375rem' }}>
                  {project.details.deliverables.join(' · ')}
                </dd>
              </div>
            </dl>
          </div>
        </DashedFrame>

        {/* Architecture */}
        <DashedFrame sides={['bottom']} style={{ padding: 'clamp(1.25rem, 2.5vw, 2.5rem)' }}>
          <p
            className="font-mono"
            style={{
              margin: '0 0 0.5rem',
              fontSize: '10px',
              letterSpacing: '0.2em',
              textTransform: 'uppercase',
              color: 'var(--c-text-ghost)',
            }}
          >
            Architecture &amp; Engineering Notes
          </p>
          <p style={{ margin: 0, maxWidth: '52rem', fontSize: '1rem', lineHeight: 1.65, color: 'var(--c-text-2)' }}>
            {project.details.architecture}
          </p>
        </DashedFrame>

        {/* Media Gallery */}
        <DashedFrame sides={['bottom']} style={{ padding: 'clamp(1.25rem, 2.5vw, 2.5rem)', display: 'grid', gap: '1.5rem' }}>
          {project.gallery.map((media, idx) => (
            <div
              key={idx}
              style={{
                overflow: 'hidden',
                backgroundColor: 'var(--c-raised)',
                border: '1px solid var(--c-glass-border)',
              }}
            >
              {media.type === 'video' ? (
                <video
                  src={media.src}
                  poster={media.poster}
                  autoPlay
                  loop
                  muted
                  playsInline
                  controls
                  style={{ width: '100%', height: 'auto', display: 'block' }}
                />
              ) : (
                <img
                  src={media.src}
                  alt={media.alt}
                  style={{ width: '100%', height: 'auto', display: 'block' }}
                />
              )}
            </div>
          ))}
        </DashedFrame>

        {/* Prev / Next Navigation */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            padding: '1.5rem clamp(1.25rem, 2.5vw, 2.5rem)',
          }}
        >
          <ActionButton text="Previous" href={`/work/${prevSlug}`} direction="prev" />
          <ActionButton text="Next project" href={`/work/${nextSlug}`} />
        </div>
      </DashedFrame>
    </article>
  );
};
