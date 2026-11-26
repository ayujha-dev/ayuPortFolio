'use client';

import React, { useEffect, useRef, useState } from 'react';
import { CURATED_PROJECTS, type ProjectEntry } from '@/data/portfolio';
import { useTransitionNav } from '@/context/TransitionContext';
import { OutlineButton } from '@/components/ui/OutlineButton';
import { LangbarScene } from './LangbarScene';
import { PortfolioCarousel } from './PortfolioCarousel';

export interface WorkSectionProps {
  initialProjects?: ProjectEntry[];
}

export const WorkSection: React.FC<WorkSectionProps> = ({ initialProjects = CURATED_PROJECTS }) => {
  const { navigateTo } = useTransitionNav();
  const [projects, setProjects] = useState<ProjectEntry[]>(initialProjects);
  const headingRef = useRef<HTMLHeadingElement | null>(null);

  useEffect(() => {
    setProjects(initialProjects);
  }, [initialProjects]);

  return (
    <section id="work" className="work-section" aria-label="Selected Work">
      <LangbarScene />

      <div className="work-header-row">
        <div>
          <h2 ref={headingRef} className="work-big-heading">
            WORK
          </h2>
          <p
            style={{
              margin: '10px 0 0',
              fontFamily: 'var(--mono-font)',
              fontSize: 13,
              fontWeight: 700,
              letterSpacing: '0.05em',
              textTransform: 'uppercase',
              color: 'var(--color-ink-muted)',
            }}
          >
            CURATED BUILDS, BL4NK UTILITIES &amp; CLIENT-SIDE AI ({projects.length} REPOSITORIES)
          </p>
        </div>

        <OutlineButton
          href="/lab"
          onClick={(e) => {
            e.preventDefault();
            navigateTo('/lab');
          }}
        >
          <span>Open Experimental Lab</span>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" aria-hidden="true">
            <path d="M5 12h14M13 6l6 6-6 6" />
          </svg>
        </OutlineButton>
      </div>

      <PortfolioCarousel projects={projects} />

      <div className="work-repo-strip">
        <span
          style={{
            fontFamily: 'var(--mono-font)',
            fontSize: 13,
            fontWeight: 700,
            textTransform: 'uppercase',
            letterSpacing: '0.04em',
          }}
        >
          ALL CODE SHIPPED OPENLY ON GITHUB · EXCLUDING PRIVATE SECRET PROJECT ?
        </span>
        <span
          style={{
            fontFamily: 'var(--mono-font)',
            fontSize: 12,
            color: 'var(--color-ink-muted)',
          }}
        >
          Interactive 12×12 WebGL Distortion · VideoTexture &amp; Keyboard Navigation
        </span>
      </div>
    </section>
  );
};
