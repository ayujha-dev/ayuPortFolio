'use client';

import React, { useCallback, useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { ensureGsapRegistered, gsap } from '@/lib/gsap';
import { CURATED_PROJECTS, type ProjectEntry } from '@/data/portfolio';
import { useTransitionNav } from '@/context/TransitionContext';
import { DashedFrame } from '@/components/ui/DashedFrame';
import { ActionButton } from '@/components/ui/ActionButton';

interface SelectedWorksSectionProps {
  initialProjects?: ProjectEntry[];
}

export const SelectedWorksSection: React.FC<SelectedWorksSectionProps> = ({
  initialProjects = CURATED_PROJECTS,
}) => {
  const { navigateTo } = useTransitionNav();
  const projects = initialProjects;
  const [activeIndex, setActiveIndex] = useState(0);
  const [hoverSide, setHoverSide] = useState<'prev' | 'next' | null>(null);
  const sectionRef = useRef<HTMLElement | null>(null);
  const activeCardRef = useRef<HTMLDivElement | null>(null);
  const dragStartX = useRef<number | null>(null);

  const goTo = useCallback(
    (nextIdx: number) => {
      const wrapped = (nextIdx + projects.length) % projects.length;
      setActiveIndex(wrapped);
    },
    [projects.length],
  );

  const handlePrev = useCallback(() => goTo(activeIndex - 1), [activeIndex, goTo]);
  const handleNext = useCallback(() => goTo(activeIndex + 1), [activeIndex, goTo]);

  // Fade & pop #work cleanly to center right after Hero star fades out & orange wave slants
  useEffect(() => {
    ensureGsapRegistered();
    const sec = sectionRef.current;
    if (!sec) return;
    const mm = gsap.matchMedia();
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const card = sec.querySelector<HTMLElement>('[data-section-card]');
      if (!card) return;
      gsap.fromTo(
        card,
        { opacity: 0, y: 38, scale: 0.94 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.52,
          ease: 'power4.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: sec,
            start: 'top 76%',
            once: true,
          },
        },
      );
    });
    return () => mm.revert();
  }, []);

  useEffect(() => {
    ensureGsapRegistered();
    const card = activeCardRef.current;
    if (!card) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const items = card.querySelectorAll('[data-slide-animate]');
    gsap.fromTo(
      card,
      { opacity: 0.65, scale: 0.985 },
      { opacity: 1, scale: 1, duration: 0.4, ease: 'expo.out', clearProps: 'transform,opacity' },
    );
    if (items.length) {
      gsap.fromTo(
        items,
        { y: 14, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.42,
          stagger: 0.04,
          ease: 'expo.out',
          clearProps: 'transform,opacity',
        },
      );
    }
  }, [activeIndex]);

  const currentProject = projects[activeIndex] ?? projects[0];
  const progressPct = ((activeIndex + 1) / projects.length) * 100;

  return (
    <section
      ref={sectionRef}
      id="work"
      aria-label="Selected Work Showcase"
      className="site-gutter"
      style={{
        position: 'relative',
        zIndex: 2,
        minHeight: '90dvh',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        paddingTop: 'clamp(6rem, 12vh, 8rem)',
        paddingBottom: 'clamp(3rem, 6vh, 4.5rem)',
      }}
    >
      <div data-section-card="" className="site-wrap">
        <DashedFrame
          sides={['top', 'right', 'bottom', 'left']}
          className="glass-panel"
          style={{ overflow: 'hidden' }}
        >
        {/* Carousel Top Bar: Index Counter, Progress Bar, Side Swipe Controls */}
        <DashedFrame
          sides={['bottom']}
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '1rem',
            padding: 'clamp(1rem, 2vw, 1.5rem) clamp(1.25rem, 2.5vw, 2.25rem)',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '1.25rem', flex: '1 1 220px' }}>
            <span
              className="font-mono"
              style={{
                fontSize: '0.8125rem',
                fontWeight: 700,
                letterSpacing: '0.18em',
                color: 'var(--c-accent)',
                fontVariantNumeric: 'tabular-nums',
              }}
            >
              {String(activeIndex + 1).padStart(2, '0')} / {String(projects.length).padStart(2, '0')}
            </span>

            <div
              aria-hidden="true"
              style={{
                flex: 1,
                maxWidth: '18rem',
                height: '2px',
                backgroundColor: 'var(--c-border)',
                position: 'relative',
                overflow: 'hidden',
              }}
            >
              <div
                style={{
                  width: `${progressPct}%`,
                  height: '100%',
                  backgroundColor: 'var(--c-accent)',
                  transition: 'width 0.35s var(--ease-out-expo)',
                }}
              />
            </div>
          </div>

          {/* Dedicated Left / Right Side Swipe Buttons */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
            <button
              type="button"
              onClick={handlePrev}
              onMouseEnter={() => setHoverSide('prev')}
              onMouseLeave={() => setHoverSide(null)}
              aria-label="Previous project"
              className="glass-panel"
              style={{
                width: '48px',
                height: '48px',
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                borderColor: hoverSide === 'prev' ? 'var(--c-accent)' : 'var(--c-glass-border)',
                backgroundColor:
                  hoverSide === 'prev' ? 'var(--c-accent-soft)' : 'var(--c-glass-bg)',
                color: hoverSide === 'prev' ? 'var(--c-accent)' : 'var(--c-text)',
                transition: 'all 0.2s var(--ease-out-expo)',
              }}
            >
              <ChevronLeft
                size={20}
                strokeWidth={2.2}
                aria-hidden="true"
                style={{
                  transform: hoverSide === 'prev' ? 'translateX(-2px)' : 'translateX(0)',
                  transition: 'transform 0.2s var(--ease-out-expo)',
                }}
              />
            </button>

            <button
              type="button"
              onClick={handleNext}
              onMouseEnter={() => setHoverSide('next')}
              onMouseLeave={() => setHoverSide(null)}
              aria-label="Next project"
              className="glass-panel"
              style={{
                width: '48px',
                height: '48px',
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                borderColor: hoverSide === 'next' ? 'var(--c-accent)' : 'var(--c-glass-border)',
                backgroundColor:
                  hoverSide === 'next' ? 'var(--c-accent-soft)' : 'var(--c-glass-bg)',
                color: hoverSide === 'next' ? 'var(--c-accent)' : 'var(--c-text)',
                transition: 'all 0.2s var(--ease-out-expo)',
              }}
            >
              <ChevronRight
                size={20}
                strokeWidth={2.2}
                aria-hidden="true"
                style={{
                  transform: hoverSide === 'next' ? 'translateX(2px)' : 'translateX(0)',
                  transition: 'transform 0.2s var(--ease-out-expo)',
                }}
              />
            </button>
          </div>
        </DashedFrame>

        {/* Interactive Swipeable Project Stage */}
        <div
          role="region"
          aria-roledescription="carousel"
          aria-label="Featured projects"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === 'ArrowLeft') handlePrev();
            if (e.key === 'ArrowRight') handleNext();
          }}
          onPointerDown={(e) => {
            dragStartX.current = e.clientX;
          }}
          onPointerUp={(e) => {
            if (dragStartX.current === null) return;
            const delta = e.clientX - dragStartX.current;
            dragStartX.current = null;
            if (Math.abs(delta) > 48) {
              if (delta < 0) handleNext();
              else handlePrev();
            }
          }}
          style={{
            touchAction: 'pan-y',
            outline: 'none',
            cursor: 'grab',
          }}
        >
          <div ref={activeCardRef} className="grid-36-64">
            {/* Left Metadata + Summary */}
            <DashedFrame
              sides={['bottom']}
              mdSides={['right']}
              style={{
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                gap: '1.5rem',
                padding: 'clamp(1.25rem, 2.5vw, 2.5rem)',
              }}
            >
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1.2rem' }}>
                <div
                  data-slide-animate=""
                  style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '0.75rem' }}
                >
                  <span
                    className="font-mono"
                    style={{
                      fontSize: '11px',
                      letterSpacing: '0.2em',
                      color: 'var(--c-accent)',
                      fontWeight: 700,
                    }}
                  >
                    {String(activeIndex + 1).padStart(2, '0')} // {currentProject.code}
                  </span>
                  {currentProject.isSecret && (
                    <span
                      className="font-mono"
                      style={{
                        fontSize: '10px',
                        letterSpacing: '0.18em',
                        padding: '0.22rem 0.55rem',
                        backgroundColor: 'var(--c-accent-soft)',
                        border: '1px solid var(--c-accent)',
                        color: 'var(--c-accent)',
                        textTransform: 'uppercase',
                      }}
                    >
                      CLASSIFIED
                    </span>
                  )}
                </div>

                <h3
                  data-slide-animate=""
                  className="font-display"
                  style={{
                    margin: 0,
                    fontSize: 'clamp(1.85rem, 3.6vw, 3.5rem)',
                    lineHeight: 0.96,
                    fontWeight: 700,
                    letterSpacing: '-0.025em',
                    color: 'var(--c-text)',
                  }}
                >
                  <a
                    href={`/work/${currentProject.slug}`}
                    onClick={(e) => {
                      e.preventDefault();
                      navigateTo(`/work/${currentProject.slug}`);
                    }}
                    className="hover:text-[var(--c-accent)] transition-colors"
                  >
                    {currentProject.title}
                  </a>
                </h3>

                <dl
                  data-slide-animate=""
                  style={{
                    margin: 0,
                    display: 'grid',
                    gridTemplateColumns: 'repeat(3, minmax(0, 1fr))',
                    gap: '0.75rem',
                    paddingBlock: '0.85rem',
                    borderTop: '1px solid var(--c-border)',
                    borderBottom: '1px solid var(--c-border)',
                  }}
                >
                  <div>
                    <dt
                      className="font-mono"
                      style={{
                        fontSize: '10px',
                        letterSpacing: '0.18em',
                        textTransform: 'uppercase',
                        color: 'var(--c-text-ghost)',
                      }}
                    >
                      Year
                    </dt>
                    <dd style={{ margin: '0.25rem 0 0', fontSize: '0.875rem', color: 'var(--c-text)' }}>
                      {currentProject.details.year}
                    </dd>
                  </div>
                  <div style={{ gridColumn: 'span 2' }}>
                    <dt
                      className="font-mono"
                      style={{
                        fontSize: '10px',
                        letterSpacing: '0.18em',
                        textTransform: 'uppercase',
                        color: 'var(--c-text-ghost)',
                      }}
                    >
                      Scope
                    </dt>
                    <dd style={{ margin: '0.25rem 0 0', fontSize: '0.875rem', color: 'var(--c-text)' }}>
                      {currentProject.clientOrScope}
                    </dd>
                  </div>
                </dl>

                <p
                  data-slide-animate=""
                  style={{
                    margin: 0,
                    fontSize: 'clamp(0.9375rem, 1.05vw, 1rem)',
                    lineHeight: 1.6,
                    color: 'var(--c-text-2)',
                  }}
                >
                  {currentProject.summary}
                </p>
              </div>

              <div
                data-slide-animate=""
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '1rem',
                }}
              >
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem' }}>
                  {currentProject.tags.slice(0, 4).map((tag) => (
                    <span
                      key={tag}
                      className="font-mono"
                      style={{
                        fontSize: '10px',
                        letterSpacing: '0.14em',
                        padding: '0.28rem 0.55rem',
                        backgroundColor: 'var(--c-raised)',
                        border: '1px solid var(--c-border)',
                        color: 'var(--c-text-2)',
                        textTransform: 'uppercase',
                      }}
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.65rem' }}>
                  <ActionButton text="Open case" href={`/work/${currentProject.slug}`} accent badge />
                  {currentProject.liveUrl && (
                    <ActionButton text="Live" href={currentProject.liveUrl} external />
                  )}
                  {currentProject.repoUrl && (
                    <ActionButton text="GitHub" href={currentProject.repoUrl} external brand="github" />
                  )}
                </div>
              </div>
            </DashedFrame>

            {/* Right Media Preview */}
            <div style={{ padding: 'clamp(1.25rem, 2.5vw, 2.5rem)', display: 'flex', alignItems: 'center' }}>
              <a
                href={`/work/${currentProject.slug}`}
                onClick={(e) => {
                  e.preventDefault();
                  navigateTo(`/work/${currentProject.slug}`);
                }}
                aria-label={`Inspect ${currentProject.title}`}
                style={{
                  display: 'block',
                  width: '100%',
                  aspectRatio: '16 / 10',
                  overflow: 'hidden',
                  backgroundColor: 'var(--c-raised)',
                  border: '1px solid var(--c-glass-border)',
                }}
              >
                {currentProject.featuredMedia.type === 'video' ? (
                  <video
                    key={currentProject.slug}
                    src={currentProject.featuredMedia.src}
                    poster={currentProject.featuredMedia.poster}
                    autoPlay
                    loop
                    muted
                    playsInline
                    style={{
                      width: '100%',
                      height: '100%',
                      objectFit: 'cover',
                      display: 'block',
                    }}
                  />
                ) : (
                  <img
                    key={currentProject.slug}
                    src={currentProject.featuredMedia.src}
                    alt={currentProject.featuredMedia.alt}
                    style={{
                      width: '100%',
                      height: '100%',
                      objectFit: 'cover',
                      display: 'block',
                    }}
                  />
                )}
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Quick-Jump Project Pills */}
        <DashedFrame
          sides={['top']}
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '0.75rem',
            padding: '0.85rem clamp(1.25rem, 2.5vw, 2.25rem)',
          }}
        >
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.35rem' }}>
            {projects.map((p, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={p.slug}
                  type="button"
                  onClick={() => goTo(idx)}
                  aria-label={`Show project ${idx + 1}: ${p.title}`}
                  aria-current={isActive ? 'true' : undefined}
                  className="font-mono"
                  style={{
                    minHeight: '44px',
                    minWidth: '44px',
                    paddingInline: '0.75rem',
                    fontSize: '11px',
                    letterSpacing: '0.14em',
                    border: `1px solid ${isActive ? 'var(--c-accent)' : 'var(--c-border)'}`,
                    backgroundColor: isActive ? 'var(--c-accent-soft)' : 'transparent',
                    color: isActive ? 'var(--c-accent)' : 'var(--c-text-3)',
                    transition: 'all 0.2s ease',
                  }}
                >
                  {p.code}
                </button>
              );
            })}
          </div>

          <span
            className="font-mono"
            style={{
              fontSize: '10px',
              letterSpacing: '0.16em',
              color: 'var(--c-text-ghost)',
              textTransform: 'uppercase',
            }}
          >
            ALL CODE SHIPPED OPENLY ON GITHUB · EXCLUDING PRIVATE SECRET PROJECT ?
          </span>
        </DashedFrame>
      </DashedFrame>
      </div>
    </section>
  );
};
