'use client';

import React, { useEffect, useRef } from 'react';
import { useCircadian } from '@/context/CircadianContext';
import { useTransitionNav } from '@/context/TransitionContext';
import { useLenis } from '@/context/LenisContext';
import type { ProjectEntry } from '@/data/portfolio';
import { OutlineButton } from '@/components/ui/OutlineButton';
import { MediaFrame } from '@/components/ui/MediaFrame';
import { PixelQuestionMark } from './PixelQuestionMark';
import { ProjectInfoDrawer } from './ProjectInfoDrawer';

export interface ProjectHeroProps {
  project: ProjectEntry;
  prevSlug: string;
  nextSlug: string;
}

export const ProjectHero: React.FC<ProjectHeroProps> = ({ project, prevSlug, nextSlug }) => {
  const { isDark: isGold } = useCircadian();
  const { navigateTo } = useTransitionNav();
  const { mountScopedLenis } = useLenis();
  const wrapperRef = useRef<HTMLDivElement | null>(null);
  const contentRef = useRef<HTMLDivElement | null>(null);
  const thumbBarRef = useRef<HTMLDivElement | null>(null);

  const palette = isGold ? project.goldColors : project.normalColors;

  useEffect(() => {
    const wrapper = wrapperRef.current;
    const content = contentRef.current;
    if (!wrapper || !content) return;
    return mountScopedLenis(wrapper, content);
  }, [mountScopedLenis, project.slug]);

  useEffect(() => {
    const wrapper = wrapperRef.current;
    const bar = thumbBarRef.current;
    if (!wrapper || !bar) return;

    const handleScroll = () => {
      const maxScroll = Math.max(1, wrapper.scrollHeight - wrapper.clientHeight);
      const progress = Math.min(1, Math.max(0, wrapper.scrollTop / maxScroll));
      bar.style.transform = `scaleY(${Math.max(0.08, progress)})`;
    };
    handleScroll();
    wrapper.addEventListener('scroll', handleScroll, { passive: true });
    return () => wrapper.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <section
      className="work-detail-layout"
      style={{ background: palette.cardBg, color: palette.textInk }}
      aria-label={project.title}
    >
      <aside className="work-detail-rail" style={{ background: palette.cardBg, borderColor: palette.border }}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <h1
              style={{
                margin: 0,
                fontFamily: 'var(--heading-font)',
                fontWeight: 700,
                fontSize: 'clamp(40px, 4vw, 62px)',
                lineHeight: 0.88,
                textTransform: 'uppercase',
              }}
            >
              {project.title}
            </h1>
            {project.isSecret && <PixelQuestionMark size={38} />}
          </div>

          <p
            style={{
              margin: '10px 0 0',
              fontFamily: 'var(--mono-font)',
              fontSize: 12,
              fontWeight: 700,
              textTransform: 'uppercase',
              opacity: 0.85,
            }}
          >
            {project.code} · {project.clientOrScope}
          </p>

          <p style={{ margin: '18px 0', fontSize: 16, lineHeight: 1.55 }}>{project.summary}</p>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
            {project.tags.map((tag) => (
              <span key={tag} className="carousel-tag-chip">
                {tag}
              </span>
            ))}
          </div>

          <ProjectInfoDrawer project={project} />
        </div>

        <div style={{ display: 'grid', gap: 10 }}>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
            {project.liveUrl && (
              <OutlineButton href={project.liveUrl} target="_blank" rel="noreferrer">
                <span>Live Deployment</span>
              </OutlineButton>
            )}
            {project.repoUrl && (
              <OutlineButton href={project.repoUrl} target="_blank" rel="noreferrer">
                <span>GitHub Source</span>
              </OutlineButton>
            )}
          </div>

          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              gap: 10,
              paddingTop: 12,
              borderTop: `1.5px dashed ${palette.border}`,
            }}
          >
            <OutlineButton
              href={`/work/${prevSlug}`}
              onClick={(e) => {
                e.preventDefault();
                navigateTo(`/work/${prevSlug}`, { accentColor: palette.accent });
              }}
            >
              <span>Prev</span>
            </OutlineButton>
            <OutlineButton
              href="/#work"
              onClick={(e) => {
                e.preventDefault();
                navigateTo('/#work', { scrollTarget: '#work' });
              }}
            >
              <span>All Work</span>
            </OutlineButton>
            <OutlineButton
              href={`/work/${nextSlug}`}
              onClick={(e) => {
                e.preventDefault();
                navigateTo(`/work/${nextSlug}`, { accentColor: palette.accent });
              }}
            >
              <span>Next</span>
            </OutlineButton>
          </div>
        </div>
      </aside>

      <div style={{ position: 'relative' }}>
        <div
          aria-hidden="true"
          style={{
            position: 'absolute',
            top: 24,
            right: 12,
            bottom: 24,
            width: 4,
            background: 'var(--color-border-subtle)',
            zIndex: 8,
            borderRadius: 99,
          }}
        >
          <div
            ref={thumbBarRef}
            style={{
              width: '100%',
              height: '100%',
              background: 'var(--color-accent)',
              transformOrigin: 'top',
              transform: 'scaleY(0.1)',
              borderRadius: 99,
            }}
          />
        </div>

        <div ref={wrapperRef} className="work-detail-gallery">
          <div ref={contentRef} style={{ display: 'grid', gap: 28 }}>
            {project.gallery.map((asset, i) => (
              <figure
                key={`${asset.src}-${i}`}
                style={{
                  margin: 0,
                  border: `2px solid ${palette.border}`,
                  borderRadius: 'var(--radius-m)',
                  overflow: 'hidden',
                  aspectRatio: '3 / 2',
                  background: 'var(--color-bg-band)',
                }}
              >
                <MediaFrame media={asset} priority={i === 0} active burstKey={`${project.slug}-${i}`} />
              </figure>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
