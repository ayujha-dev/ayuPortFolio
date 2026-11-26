'use client';

import React, { useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { ensureGsapRegistered, gsap } from '@/lib/gsap';
import type { LabExperiment } from '@/data/portfolio';
import { MediaFrame } from '@/components/ui/MediaFrame';
import { OutlineButton } from '@/components/ui/OutlineButton';

export interface LabDrawerProps {
  experiments: LabExperiment[];
  activeIndex: number | null;
  onClose: () => void;
  onSelectIndex: (index: number) => void;
}

export const LabDrawer: React.FC<LabDrawerProps> = ({
  experiments,
  activeIndex,
  onClose,
  onSelectIndex,
}) => {
  const panelRef = useRef<HTMLDivElement | null>(null);
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);
  const experiment = activeIndex !== null ? experiments[activeIndex] : null;

  useEffect(() => {
    if (!experiment) return;

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowRight' && activeIndex !== null) {
        onSelectIndex((activeIndex + 1) % experiments.length);
      } else if (e.key === 'ArrowLeft' && activeIndex !== null) {
        onSelectIndex((activeIndex - 1 + experiments.length) % experiments.length);
      }
    };

    window.addEventListener('keydown', handleKey);
    closeBtnRef.current?.focus();

    ensureGsapRegistered();
    if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches && panelRef.current) {
      gsap.fromTo(
        panelRef.current,
        { clipPath: 'inset(0% 0% 0% 100%)' },
        { clipPath: 'inset(0% 0% 0% 0%)', duration: 0.42, ease: 'expo.out' },
      );
    }

    return () => window.removeEventListener('keydown', handleKey);
  }, [activeIndex, experiment, experiments.length, onClose, onSelectIndex]);

  if (!experiment || activeIndex === null) return null;

  const prevIdx = (activeIndex - 1 + experiments.length) % experiments.length;
  const nextIdx = (activeIndex + 1) % experiments.length;

  const content = (
    <div
      className="lab-drawer-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="lab-drawer-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div ref={panelRef} className="lab-drawer-panel">
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 12,
            paddingBottom: 14,
            borderBottom: 'var(--border-width) solid var(--color-border-strong)',
          }}
        >
          <span
            style={{
              fontFamily: 'var(--mono-font)',
              fontSize: 12,
              fontWeight: 700,
              color: 'var(--color-ink-muted)',
            }}
          >
            NOTES // LAB ARCHIVE
          </span>

          <button
            ref={closeBtnRef}
            type="button"
            className="filter-chip"
            aria-label="Close experiment notes"
            onClick={onClose}
          >
            Close [ESC]
          </button>
        </div>

        <h2
          id="lab-drawer-title"
          style={{
            margin: '18px 0 6px',
            fontFamily: 'var(--heading-font)',
            fontWeight: 700,
            fontSize: 'clamp(34px, 4vw, 52px)',
            lineHeight: 0.9,
            textTransform: 'uppercase',
          }}
        >
          {experiment.title}
        </h2>
        <p
          style={{
            margin: '0 0 18px',
            fontFamily: 'var(--mono-font)',
            fontSize: 12,
            fontWeight: 700,
            color: 'var(--color-accent-link)',
          }}
        >
          {experiment.code} · {experiment.year} · {experiment.category}
        </p>

        <div
          style={{
            aspectRatio: '3 / 2',
            borderRadius: 'var(--radius-m)',
            overflow: 'hidden',
            border: 'var(--border-width) solid var(--color-border-strong)',
            marginBottom: 18,
          }}
        >
          <MediaFrame media={experiment.media} priority active />
        </div>

        <p style={{ fontSize: 16, lineHeight: 1.55, margin: '0 0 16px' }}>{experiment.summary}</p>

        <ul style={{ margin: '0 0 18px', paddingLeft: 20, display: 'grid', gap: 8, fontSize: 14, lineHeight: 1.5 }}>
          {experiment.notes.map((note) => (
            <li key={note}>{note}</li>
          ))}
        </ul>

        <pre
          style={{
            margin: '0 0 22px',
            padding: 14,
            borderRadius: 'var(--radius-s)',
            border: 'var(--border-width) solid var(--color-border-strong)',
            background: 'var(--color-bg)',
            fontFamily: 'var(--mono-font)',
            fontSize: 12,
            overflowX: 'auto',
          }}
        >
          <code>{experiment.snippet}</code>
        </pre>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, justifyContent: 'space-between' }}>
          <div style={{ display: 'flex', gap: 10 }}>
            <OutlineButton type="button" onClick={() => onSelectIndex(prevIdx)}>
              <span>Prev</span>
            </OutlineButton>
            <OutlineButton type="button" onClick={() => onSelectIndex(nextIdx)}>
              <span>Next</span>
            </OutlineButton>
          </div>

          <div style={{ display: 'flex', gap: 10 }}>
            {experiment.repoUrl && (
              <OutlineButton href={experiment.repoUrl} target="_blank" rel="noreferrer">
                <span>Repo</span>
              </OutlineButton>
            )}
            {experiment.liveUrl && (
              <OutlineButton href={experiment.liveUrl} target="_blank" rel="noreferrer">
                <span>Live App</span>
              </OutlineButton>
            )}
          </div>
        </div>
      </div>
    </div>
  );

  if (typeof document === 'undefined') return null;
  return createPortal(content, document.body);
};
