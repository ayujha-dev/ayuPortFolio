'use client';

import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { ensureGsapRegistered, Observer, SplitText } from '@/lib/gsap';
import { useTheme } from '@/context/ThemeContext';
import { useTransitionNav } from '@/context/TransitionContext';
import type { ProjectEntry } from '@/data/portfolio';
import { OutlineButton } from '@/components/ui/OutlineButton';
import { MediaFrame } from '@/components/ui/MediaFrame';
import { PixelQuestionMark } from './PixelQuestionMark';

export interface PortfolioCarouselProps {
  projects: ProjectEntry[];
}

export const PortfolioCarousel: React.FC<PortfolioCarouselProps> = ({ projects }) => {
  const { isGold } = useTheme();
  const { navigateTo } = useTransitionNav();
  const [filterMode, setFilterMode] = useState<'curated' | 'all'>('curated');
  const [activeIndex, setActiveIndex] = useState(0);
  const shellRef = useRef<HTMLDivElement | null>(null);
  const titleRef = useRef<HTMLHeadingElement | null>(null);

  const visibleProjects = useMemo(() => {
    const filtered =
      filterMode === 'curated' ? projects.filter((p) => !p.isFork) : projects;
    return filtered.length ? filtered : projects;
  }, [filterMode, projects]);

  useEffect(() => {
    if (activeIndex >= visibleProjects.length) {
      setActiveIndex(0);
    }
  }, [activeIndex, visibleProjects.length]);

  const currentProject = visibleProjects[activeIndex] ?? visibleProjects[0];
  const palette = isGold ? currentProject.goldColors : currentProject.normalColors;

  const stepIndex = useCallback(
    (delta: number) => {
      setActiveIndex((prev) => (prev + delta + visibleProjects.length) % visibleProjects.length);
    },
    [visibleProjects.length],
  );

  // Keyboard Left/Right navigation inside carousel region
  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      stepIndex(1);
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      stepIndex(-1);
    }
  };

  // GSAP Observer touch swipe & trackpad horizontal flick
  useEffect(() => {
    ensureGsapRegistered();
    const shell = shellRef.current;
    if (!shell) return;
    let locked = false;

    const obs = Observer.create({
      target: shell,
      type: 'touch,pointer',
      ignore: 'button, a, input, select, textarea',
      dragMinimum: 32,
      lockAxis: true,
      onLeft: () => {
        if (locked) return;
        locked = true;
        stepIndex(1);
        window.setTimeout(() => {
          locked = false;
        }, 280);
      },
      onRight: () => {
        if (locked) return;
        locked = true;
        stepIndex(-1);
        window.setTimeout(() => {
          locked = false;
        }, 280);
      },
    });

    return () => {
      obs.kill();
    };
  }, [stepIndex]);

  // SplitText kinetic title reveal on active project switch
  useEffect(() => {
    ensureGsapRegistered();
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const titleEl = titleRef.current;
    if (!titleEl) return;

    const split = SplitText.create(titleEl, { type: 'words,chars' });
    const anim = split.chars.length
      ? window.requestAnimationFrame(() => {
          import('@/lib/gsap').then(({ gsap }) => {
            gsap.fromTo(
              split.chars,
              { y: 14, opacity: 0 },
              {
                y: 0,
                opacity: 1,
                duration: 0.36,
                stagger: 0.015,
                ease: 'expo.out',
                clearProps: 'transform,opacity',
              },
            );
          });
        })
      : 0;

    return () => {
      if (anim) window.cancelAnimationFrame(anim);
      split.revert();
    };
  }, [currentProject.slug]);

  return (
    <div
      ref={shellRef}
      className="carousel-shell"
      tabIndex={0}
      onKeyDown={handleKeyDown}
      aria-label="Project carousel, use Left and Right arrow keys to browse"
    >
      <div className="work-filter-row" style={{ marginBottom: 16 }}>
        <button
          type="button"
          className="filter-chip"
          aria-pressed={filterMode === 'curated'}
          onClick={() => {
            setFilterMode('curated');
            setActiveIndex(0);
          }}
        >
          Curated + Originals
        </button>
        <button
          type="button"
          className="filter-chip"
          aria-pressed={filterMode === 'all'}
          onClick={() => {
            setFilterMode('all');
            setActiveIndex(0);
          }}
        >
          All GitHub + Forks ({projects.length})
        </button>
      </div>

      <article
        className="carousel-card"
        style={{
          background: palette.cardBg,
          color: palette.textInk,
          borderColor: palette.border,
        }}
      >
        <div className="carousel-left" style={{ borderColor: palette.border }}>
          <div
            className="carousel-code-header"
            style={{
              background: palette.headerBg,
              color: palette.headerInk,
              borderColor: palette.border,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: 12,
            }}
          >
            <p className="carousel-code">{currentProject.code}</p>
            <span
              style={{
                fontFamily: 'var(--mono-font)',
                fontSize: 13,
                fontWeight: 700,
                letterSpacing: '0.06em',
              }}
            >
              {String(activeIndex + 1).padStart(2, '0')} / {String(visibleProjects.length).padStart(2, '0')}
            </span>
          </div>

          <div className="carousel-body">
            <div>
              <div className="carousel-title-row">
                <h3 key={currentProject.slug} ref={titleRef} className="carousel-title">
                  {currentProject.title}
                </h3>
                {currentProject.isSecret && <PixelQuestionMark size={38} />}
              </div>
              <p className="carousel-scope">{currentProject.clientOrScope}</p>
              <p className="carousel-summary">{currentProject.summary}</p>

              <div className="carousel-tags">
                {currentProject.tags.slice(0, 4).map((tag) => (
                  <span key={tag} className="carousel-tag-chip">
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, paddingTop: 8 }}>
              <OutlineButton
                href={`/work/${currentProject.slug}`}
                onClick={(e) => {
                  e.preventDefault();
                  navigateTo(`/work/${currentProject.slug}`, {
                    accentColor: palette.accent,
                  });
                }}
              >
                <span>{currentProject.isSecret ? 'Inspect Brief' : 'View Case'}</span>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" aria-hidden="true">
                  <path d="M5 12h14M13 6l6 6-6 6" />
                </svg>
              </OutlineButton>

              {currentProject.liveUrl && (
                <OutlineButton href={currentProject.liveUrl} target="_blank" rel="noreferrer">
                  <span>Live App</span>
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" aria-hidden="true">
                    <path d="M7 17L17 7M9 7h8v8" />
                  </svg>
                </OutlineButton>
              )}

              {currentProject.repoUrl && (
                <OutlineButton href={currentProject.repoUrl} target="_blank" rel="noreferrer">
                  <span>Repo</span>
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" aria-hidden="true">
                    <path d="M7 17L17 7M9 7h8v8" />
                  </svg>
                </OutlineButton>
              )}
            </div>
          </div>
        </div>

        <div className="carousel-media-pane">
          <MediaFrame
            key={currentProject.slug}
            media={currentProject.featuredMedia}
            priority={activeIndex === 0}
            active
            burstKey={currentProject.slug}
          />
        </div>
      </article>

      <div className="carousel-nav-controls">
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <button
            type="button"
            className="carousel-arrow-btn"
            aria-label="Previous project"
            onClick={() => stepIndex(-1)}
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
              <path d="M19 12H5M11 6l-6 6 6 6" />
            </svg>
          </button>
          <button
            type="button"
            className="carousel-arrow-btn"
            aria-label="Next project"
            onClick={() => stepIndex(1)}
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
              <path d="M5 12h14M13 6l6 6-6 6" />
            </svg>
          </button>
        </div>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }} role="tablist" aria-label="Select project">
          {visibleProjects.map((proj, idx) => (
            <button
              key={proj.slug}
              type="button"
              role="tab"
              aria-selected={idx === activeIndex}
              onClick={() => setActiveIndex(idx)}
              className="filter-chip"
              style={{
                minHeight: 38,
                padding: '4px 11px',
                background: idx === activeIndex ? 'var(--color-cta-bg)' : 'var(--color-bg-elevated)',
                color: idx === activeIndex ? 'var(--color-cta-ink)' : 'var(--color-ink)',
              }}
            >
              {proj.code}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};
