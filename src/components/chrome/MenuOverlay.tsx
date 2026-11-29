'use client';

import React, { useEffect, useRef, useState } from 'react';
import { usePathname } from 'next/navigation';
import { ArrowUpRight, X } from 'lucide-react';
import { ensureGsapRegistered, gsap } from '@/lib/gsap';
import { OWNER } from '@/data/portfolio';
import { useTheme } from '@/context/ThemeContext';
import { useTransitionNav } from '@/context/TransitionContext';
import { DashedFrame } from '@/components/ui/DashedFrame';
import { RollText } from '@/components/ui/RollText';
import { UnderlineLink } from '@/components/ui/UnderlineLink';
import { ActionButton } from '@/components/ui/ActionButton';

interface MenuOverlayProps {
  open: boolean;
  onClose: () => void;
}

const MENU_ITEMS = [
  { label: 'Home', route: '/', caption: '00 // INDEX & OVERVIEW' },
  { label: 'Works', route: '/works', caption: '01 // SELECTED BUILDS & BL4NK' },
  { label: 'Lab', route: '/lab', caption: '02 // BROWSER AI & MOTION LAB' },
  { label: 'About', route: '/#about', caption: '03 // BACKGROUND & BEYOND TERMINAL' },
  { label: 'Contact', route: '/#contact', caption: '04 // DIRECT CHANNELS & NOTE' },
] as const;

export const MenuOverlay: React.FC<MenuOverlayProps> = ({ open, onClose }) => {
  const pathname = usePathname();
  const { isDark } = useTheme();
  const { navigateTo } = useTransitionNav();
  const [hoveredRoute, setHoveredRoute] = useState<string | null>(null);
  const [istTime, setIstTime] = useState('--:--:--');
  const backdropRef = useRef<HTMLDivElement | null>(null);
  const panelRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const updateClock = () => {
      try {
        setIstTime(
          new Date().toLocaleTimeString('en-GB', {
            hour: '2-digit',
            minute: '2-digit',
            second: '2-digit',
            timeZone: 'Asia/Kolkata',
            hour12: false,
          }),
        );
      } catch {
        setIstTime('--:--:--');
      }
    };
    updateClock();
    const id = window.setInterval(updateClock, 1000);
    return () => window.clearInterval(id);
  }, []);

  useEffect(() => {
    if (!open) return;
    ensureGsapRegistered();
    document.documentElement.style.overflow = 'hidden';

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const backdrop = backdropRef.current;
    const panel = panelRef.current;

    if (!reduced && backdrop && panel) {
      const tl = gsap.timeline();
      tl.fromTo(backdrop, { opacity: 0 }, { opacity: 1, duration: 0.4, ease: 'power2.out' }, 0);
      tl.fromTo(
        panel,
        { clipPath: 'inset(0 0 100% 0)' },
        { clipPath: 'inset(0 0 0% 0)', duration: 0.7, ease: 'power4.inOut' },
        0,
      );
      const reveals = panel.querySelectorAll('[data-menu-reveal]');
      if (reveals.length) {
        tl.fromTo(
          reveals,
          { yPercent: 110 },
          { yPercent: 0, duration: 0.75, ease: 'power4.out', stagger: 0.055 },
          0.25,
        );
      }
    }

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.documentElement.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [open, onClose]);

  if (!open) return null;

  const activeCaption =
    MENU_ITEMS.find((item) => item.route === (hoveredRoute ?? pathname))?.caption ??
    MENU_ITEMS[0].caption;

  const isCurrent = (route: string) => {
    if (route === '/') return pathname === '/';
    if (route.startsWith('/#')) return false;
    return pathname.startsWith(route);
  };

  const handleNav = (route: string) => {
    onClose();
    if (route.startsWith('/#')) {
      navigateTo(route, { scrollTarget: route.slice(1) });
    } else {
      navigateTo(route);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Site navigation menu"
      style={{ position: 'fixed', inset: 0, zIndex: 60 }}
    >
      <div
        ref={backdropRef}
        onClick={onClose}
        style={{
          position: 'fixed',
          inset: 0,
          backdropFilter: 'blur(6px)',
          WebkitBackdropFilter: 'blur(6px)',
          backgroundColor: isDark ? 'rgba(13, 13, 15, 0.65)' : 'rgba(244, 243, 240, 0.5)',
        }}
      />

      <div
        ref={panelRef}
        className="glass-panel"
        style={{
          position: 'fixed',
          top: '5vh',
          left: 'clamp(1rem, 4vw, 4rem)',
          right: 'clamp(1rem, 4vw, 4rem)',
          maxWidth: 'var(--container-site)',
          marginInline: 'auto',
          height: '90dvh',
          color: 'var(--c-text)',
          display: 'flex',
          flexDirection: 'column',
          overflow: 'hidden',
          zIndex: 61,
        }}
      >
        <DashedFrame
          sides={['bottom', 'left', 'right']}
          style={{ display: 'flex', flexDirection: 'column', flex: 1, minHeight: 0 }}
        >
          {/* Top bar */}
          <DashedFrame
            sides={['top', 'bottom']}
            className="header-inner"
            style={{ flexShrink: 0 }}
          >
            <span
              style={{
                justifySelf: 'start',
                fontFamily: 'var(--font-mono), ui-monospace, monospace',
                fontSize: '0.875rem',
                fontWeight: 700,
                letterSpacing: '0.3em',
                textTransform: 'uppercase',
              }}
            >
              AYUSHJHA
            </span>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close navigation menu"
              style={{
                justifySelf: 'center',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.5rem',
                minHeight: '44px',
                paddingInline: '0.75rem',
                fontFamily: 'var(--font-mono), ui-monospace, monospace',
                fontSize: '0.75rem',
                letterSpacing: '0.26em',
                textTransform: 'uppercase',
                color: 'var(--c-text-2)',
              }}
            >
              <RollText text="Close" />
              <X size={16} strokeWidth={2.2} aria-hidden="true" />
            </button>

            <div className="hidden sm:block" style={{ justifySelf: 'end' }}>
              <ActionButton
                text="LET'S TALK"
                href="/#contact"
                scrollTarget="#contact"
                focusSelector="#contact-name"
                accent
                badge
                onClick={(e) => {
                  e.preventDefault();
                  handleNav('/#contact');
                }}
              />
            </div>
          </DashedFrame>

          {/* Body 64fr / 36fr */}
          <div
            className="grid-64-36"
            data-lenis-prevent=""
            style={{ flex: 1, minHeight: 0, overflowY: 'auto' }}
          >
            {/* Left Nav Links */}
            <DashedFrame
              as="nav"
              sides={['bottom']}
              mdSides={['right']}
              style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center' }}
            >
              {MENU_ITEMS.map((item, idx) => {
                const current = isCurrent(item.route);
                return (
                  <DashedFrame
                    key={item.label}
                    sides={idx < MENU_ITEMS.length - 1 ? ['bottom'] : []}
                  >
                    <button
                      type="button"
                      aria-current={current ? 'page' : undefined}
                      onClick={() => handleNav(item.route)}
                      onMouseEnter={() => setHoveredRoute(item.route)}
                      onFocus={() => setHoveredRoute(item.route)}
                      onMouseLeave={() => setHoveredRoute(null)}
                      className="group"
                      style={{
                        position: 'relative',
                        width: '100%',
                        minHeight: '64px',
                        display: 'grid',
                        gridTemplateColumns: 'minmax(0, 1fr) auto',
                        alignItems: 'center',
                        gap: '1rem',
                        padding: '1rem 1.5rem',
                        textAlign: 'left',
                        overflow: 'hidden',
                      }}
                    >
                      <span
                        style={{
                          position: 'absolute',
                          inset: '1px',
                          zIndex: 0,
                          backgroundColor: 'var(--c-accent-soft)',
                          opacity: hoveredRoute === item.route ? 1 : 0,
                          transition: 'opacity 0.25s ease',
                          pointerEvents: 'none',
                        }}
                      />
                      <span
                        style={{
                          position: 'relative',
                          zIndex: 1,
                          display: 'block',
                          overflow: 'hidden',
                          paddingBottom: '0.08em',
                        }}
                      >
                        <span
                          data-menu-reveal=""
                          className="font-display"
                          style={{
                            display: 'block',
                            fontSize: 'clamp(2.25rem, 5.5vw, 4.75rem)',
                            lineHeight: 0.95,
                            fontWeight: 700,
                            letterSpacing: '-0.03em',
                            color: current ? 'var(--c-text-dim)' : 'var(--c-off-text)',
                            transform:
                              hoveredRoute === item.route ? 'translateX(0.75rem)' : 'translateX(0)',
                            transition: 'transform 0.3s var(--ease-out-expo)',
                          }}
                        >
                          {item.label}
                          {current && <span style={{ color: 'var(--c-accent)' }}>*</span>}
                        </span>
                      </span>
                      <span
                        aria-hidden="true"
                        style={{
                          position: 'relative',
                          zIndex: 1,
                          display: 'inline-flex',
                          color:
                            hoveredRoute === item.route
                              ? 'var(--c-accent)'
                              : 'var(--c-text-ghost)',
                          transform:
                            hoveredRoute === item.route ? 'rotate(45deg)' : 'rotate(0deg)',
                          transition: 'transform 0.3s ease, color 0.3s ease',
                        }}
                      >
                        <ArrowUpRight size={24} strokeWidth={2} />
                      </span>
                    </button>
                  </DashedFrame>
                );
              })}
            </DashedFrame>

            {/* Right Status & Metadata */}
            <div style={{ display: 'flex', flexDirection: 'column', minHeight: 0, justifyContent: 'space-between' }}>
              <DashedFrame
                sides={['bottom']}
                className="hidden md:flex"
                style={{
                  position: 'relative',
                  flex: 1,
                  minHeight: '180px',
                  padding: '1.5rem',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                }}
              >
                <p
                  style={{
                    margin: 0,
                    fontFamily: 'var(--font-mono), ui-monospace, monospace',
                    fontSize: '10px',
                    letterSpacing: '0.2em',
                    textTransform: 'uppercase',
                    color: 'var(--c-accent)',
                  }}
                >
                  {activeCaption}
                </p>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                  <p style={{ margin: 0, fontSize: '1.1rem', fontWeight: 600, color: 'var(--c-text)' }}>
                    {OWNER.name}
                  </p>
                  <p style={{ margin: 0, fontSize: '0.875rem', color: 'var(--c-text-2)' }}>
                    {OWNER.origin}
                  </p>
                </div>
              </DashedFrame>

              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
                  flexShrink: 0,
                }}
              >
                <DashedFrame sides={['right', 'bottom']} style={{ padding: '1rem 1.25rem', overflowWrap: 'anywhere' }}>
                  <p
                    style={{
                      margin: '0 0 0.4rem',
                      fontFamily: 'var(--font-mono), ui-monospace, monospace',
                      fontSize: '10px',
                      letterSpacing: '0.2em',
                      textTransform: 'uppercase',
                      color: 'var(--c-text-ghost)',
                    }}
                  >
                    Contact
                  </p>
                  <UnderlineLink
                    text={OWNER.email}
                    href={`mailto:${OWNER.email}`}
                    className="text-xs sm:text-sm"
                  />
                </DashedFrame>

                <DashedFrame sides={['bottom']} style={{ padding: '1rem 1.25rem' }}>
                  <p
                    style={{
                      margin: '0 0 0.4rem',
                      fontFamily: 'var(--font-mono), ui-monospace, monospace',
                      fontSize: '10px',
                      letterSpacing: '0.2em',
                      textTransform: 'uppercase',
                      color: 'var(--c-text-ghost)',
                    }}
                  >
                    GitHub
                  </p>
                  <UnderlineLink
                    text={`@${OWNER.handle}`}
                    href={OWNER.github}
                    external
                    className="text-xs sm:text-sm"
                  />
                </DashedFrame>

                <DashedFrame sides={['right', 'bottom']} style={{ padding: '1rem 1.25rem' }}>
                  <p
                    style={{
                      margin: '0 0 0.4rem',
                      fontFamily: 'var(--font-mono), ui-monospace, monospace',
                      fontSize: '10px',
                      letterSpacing: '0.2em',
                      textTransform: 'uppercase',
                      color: 'var(--c-text-ghost)',
                    }}
                  >
                    Socials
                  </p>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem', fontSize: '0.875rem' }}>
                    <UnderlineLink text="GitHub" href={OWNER.github} external />
                    <UnderlineLink text="LinkedIn" href={OWNER.linkedin} external />
                  </div>
                </DashedFrame>

                <DashedFrame sides={['bottom']} style={{ padding: '1rem 1.25rem' }}>
                  <p
                    style={{
                      margin: '0 0 0.4rem',
                      fontFamily: 'var(--font-mono), ui-monospace, monospace',
                      fontSize: '10px',
                      letterSpacing: '0.2em',
                      textTransform: 'uppercase',
                      color: 'var(--c-text-ghost)',
                    }}
                  >
                    Pune, India
                  </p>
                  <span style={{ fontVariantNumeric: 'tabular-nums', fontSize: '0.875rem' }}>
                    {istTime} IST
                  </span>
                </DashedFrame>

                <div style={{ gridColumn: 'span 2', padding: '1rem 1.25rem' }}>
                  <p
                    style={{
                      margin: '0 0 0.4rem',
                      fontFamily: 'var(--font-mono), ui-monospace, monospace',
                      fontSize: '10px',
                      letterSpacing: '0.2em',
                      textTransform: 'uppercase',
                      color: 'var(--c-text-ghost)',
                    }}
                  >
                    Status
                  </p>
                  <span style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.875rem' }}>
                    <span className="status-dot-wrap">
                      <span className="status-dot-ping" />
                      <span className="status-dot-core" />
                    </span>
                    {OWNER.statusLine}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </DashedFrame>
      </div>
    </div>
  );
};
