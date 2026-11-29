'use client';

import React, { useEffect, useState } from 'react';
import { X } from 'lucide-react';
import { type LabExperiment } from '@/data/portfolio';
import { DashedFrame } from '@/components/ui/DashedFrame';
import { ActionButton } from '@/components/ui/ActionButton';
import { AccentAsterisk } from '@/components/ui/AccentAsterisk';

interface LabWorkbenchProps {
  experiments: LabExperiment[];
}

export const LabWorkbench: React.FC<LabWorkbenchProps> = ({ experiments }) => {
  const [selected, setSelected] = useState<LabExperiment | null>(null);

  useEffect(() => {
    if (!selected) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelected(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [selected]);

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
              Experiments // {experiments.length} Studies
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
              Lab<AccentAsterisk size="0.34em" className="ml-[0.06em] align-baseline" />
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
              Browser-first AI inference, vector projection sandboxes, deterministic FFmpeg
              filtergraphs, and zero-build client runtimes.
            </p>
            <ActionButton text="Back home" href="/" />
          </div>
        </DashedFrame>

        <div className="grid-works-2col">
          {experiments.map((exp, idx) => (
            <DashedFrame
              key={exp.slug}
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
                <div
                  style={{
                    aspectRatio: '16 / 10',
                    overflow: 'hidden',
                    backgroundColor: 'var(--c-raised)',
                    border: '1px solid var(--c-glass-border)',
                  }}
                >
                  {exp.media.type === 'video' ? (
                    <video
                      src={exp.media.src}
                      poster={exp.media.poster}
                      autoPlay
                      loop
                      muted
                      playsInline
                      style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
                    />
                  ) : (
                    <img
                      src={exp.media.src}
                      alt={exp.media.alt}
                      loading="lazy"
                      style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
                    />
                  )}
                </div>

                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span
                    className="font-mono"
                    style={{
                      fontSize: '10px',
                      letterSpacing: '0.2em',
                      color: 'var(--c-accent)',
                    }}
                  >
                    {exp.code} · {exp.category}
                  </span>
                  <span
                    className="font-mono"
                    style={{
                      fontSize: '10px',
                      color: 'var(--c-text-ghost)',
                    }}
                  >
                    {exp.year}
                  </span>
                </div>

                <h2
                  className="font-display"
                  style={{
                    margin: 0,
                    fontSize: 'clamp(1.5rem, 2.5vw, 2.15rem)',
                    lineHeight: 1.05,
                    fontWeight: 700,
                    letterSpacing: '-0.025em',
                    color: 'var(--c-off-text)',
                  }}
                >
                  {exp.title}
                </h2>

                <p style={{ margin: 0, fontSize: '0.9375rem', lineHeight: 1.6, color: 'var(--c-text-2)' }}>
                  {exp.summary}
                </p>
              </div>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem', alignItems: 'center' }}>
                <ActionButton text="Inspect notes" onClick={() => setSelected(exp)} accent badge />
                {exp.liveUrl && <ActionButton text="Live" href={exp.liveUrl} external />}
              </div>
            </DashedFrame>
          ))}
        </div>
      </DashedFrame>

      {/* Slide-over inspection drawer */}
      {selected && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={selected.title}
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 70,
            display: 'flex',
            justifyContent: 'flex-end',
            backgroundColor: 'rgba(13, 13, 15, 0.65)',
            backdropFilter: 'blur(6px)',
          }}
          onClick={() => setSelected(null)}
        >
          <div
            data-lenis-prevent=""
            className="glass-panel"
            onClick={(e) => e.stopPropagation()}
            style={{
              width: 'min(100vw, 38rem)',
              height: '100%',
              borderTop: 'none',
              borderRight: 'none',
              borderBottom: 'none',
              padding: '2rem',
              overflowY: 'auto',
              display: 'flex',
              flexDirection: 'column',
              gap: '1.5rem',
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span
                className="font-mono"
                style={{
                  fontSize: '11px',
                  letterSpacing: '0.2em',
                  color: 'var(--c-accent)',
                }}
              >
                {selected.code} // {selected.category}
              </span>
              <button
                type="button"
                onClick={() => setSelected(null)}
                aria-label="Close experiment notes"
                className="font-mono"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.4rem',
                  minHeight: '44px',
                  paddingInline: '0.5rem',
                  fontSize: '0.75rem',
                  letterSpacing: '0.2em',
                  textTransform: 'uppercase',
                  color: 'var(--c-text-2)',
                }}
              >
                <span>Close</span>
                <X size={16} strokeWidth={2.2} aria-hidden="true" />
              </button>
            </div>

            <h2
              className="font-display"
              style={{ margin: 0, fontSize: '2rem', fontWeight: 700, lineHeight: 1.05, color: 'var(--c-off-text)' }}
            >
              {selected.title}
            </h2>

            <p style={{ margin: 0, fontSize: '0.95rem', lineHeight: 1.6, color: 'var(--c-text-2)' }}>
              {selected.summary}
            </p>

            <pre
              className="font-mono"
              style={{
                margin: 0,
                padding: '1rem',
                backgroundColor: 'rgba(13, 13, 15, 0.72)',
                border: '1px solid var(--c-glass-border)',
                fontSize: '0.8rem',
                overflowX: 'auto',
                color: 'var(--c-accent)',
              }}
            >
              <code>{selected.snippet}</code>
            </pre>

            <ul style={{ margin: 0, paddingLeft: '1.2rem', display: 'grid', gap: '0.65rem', color: 'var(--c-text-2)' }}>
              {selected.notes.map((n) => (
                <li key={n}>{n}</li>
              ))}
            </ul>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem', marginTop: 'auto' }}>
              {selected.liveUrl && <ActionButton text="Open live" href={selected.liveUrl} external accent badge />}
              {selected.repoUrl && <ActionButton text="GitHub" href={selected.repoUrl} external />}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
