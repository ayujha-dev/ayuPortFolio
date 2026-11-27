'use client';

import React, { useEffect, useRef, useState } from 'react';
import { usePathname } from 'next/navigation';
import { useTransitionNav } from '@/context/TransitionContext';
import { CURATED_PROJECTS, OWNER } from '@/data/portfolio';
import { STATIC_FORK_SNAPSHOTS } from '@/lib/github';
import { useTheme } from '@/context/ThemeContext';
import { AyjMonogram } from './AyjMonogram';

const HOME_SECTIONS = [
  { id: 'work', label: 'WORK', href: '/#work' },
  { id: 'stack', label: 'STACK', href: '/#stack' },
  { id: 'about', label: 'ABOUT', href: '/#about' },
  { id: 'contact', label: 'CONTACT', href: '/#contact' },
] as const;

export const SiteHeader: React.FC = () => {
  const pathname = usePathname();
  const { navigateTo } = useTransitionNav();
  const { theme } = useTheme();
  const [activeSection, setActiveSection] = useState<string>('hero');
  const [drawerOpen, setDrawerOpen] = useState(false);
  const mobileBtnRef = useRef<HTMLButtonElement | null>(null);
  const firstDrawerLinkRef = useRef<HTMLAnchorElement | null>(null);

  // Sync dynamic header tint on /work/[slug]
  useEffect(() => {
    const root = document.documentElement;
    if (pathname.startsWith('/work/')) {
      const slug = pathname.replace('/work/', '').replace(/\/+$/, '');
      const project =
        CURATED_PROJECTS.find((p) => p.slug === slug) ??
        STATIC_FORK_SNAPSHOTS.find((p) => p.slug === slug);
      if (project) {
        const pal = theme === 'gold' ? project.goldColors : project.normalColors;
        root.style.setProperty('--header-tint', pal.headerBg);
        root.style.setProperty('--header-ink', pal.headerInk);
        return;
      }
    }
    root.style.removeProperty('--header-tint');
    root.style.removeProperty('--header-ink');
  }, [pathname, theme]);

  // Active section tracker via IntersectionObserver
  useEffect(() => {
    if (pathname !== '/') {
      setActiveSection('');
      return;
    }

    const targets = ['hero', 'work', 'stack', 'about', 'contact']
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (!targets.length) return;

    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        }
      },
      { threshold: 0.35 },
    );

    targets.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [pathname]);

  // Escape closes mobile drawer and restores trigger focus
  useEffect(() => {
    if (!drawerOpen) return;
    firstDrawerLinkRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setDrawerOpen(false);
        window.requestAnimationFrame(() => mobileBtnRef.current?.focus());
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [drawerOpen]);

  const handleLink = (
    e: React.MouseEvent,
    href: string,
    opts?: { scrollTarget?: string; focusSelector?: string },
  ) => {
    e.preventDefault();
    setDrawerOpen(false);
    navigateTo(href, opts);
  };

  return (
    <>
      <header className="site-header">
        <div className="header-brand-cell">
          <a
            href="/"
            className="header-logo-link"
            aria-label={`${OWNER.name} — Home`}
            onClick={(e) => handleLink(e, '/')}
          >
            <AyjMonogram id="header-ayj" height={30} />
          </a>
        </div>

        <nav className="header-right-cell" aria-label="Primary navigation">
          <ul className="header-nav-list">
            {HOME_SECTIONS.map((sec) => {
              const isActive =
                (pathname === '/' && activeSection === sec.id) ||
                (sec.id === 'work' && pathname.startsWith('/work/'));
              return (
                <li key={sec.id}>
                  <a
                    href={sec.href}
                    className="header-nav-link"
                    aria-current={isActive ? 'page' : undefined}
                    onClick={(e) =>
                      handleLink(e, sec.href, { scrollTarget: `#${sec.id}` })
                    }
                  >
                    {isActive ? `• ${sec.label} •` : sec.label}
                  </a>
                </li>
              );
            })}
            <li>
              <a
                href="/lab"
                className="header-nav-link"
                aria-current={pathname === '/lab' ? 'page' : undefined}
                onClick={(e) => handleLink(e, '/lab')}
              >
                {pathname === '/lab' ? '• LAB •' : 'LAB'}
              </a>
            </li>
          </ul>

          <a
            href="/#contact-form"
            className="header-cta-btn"
            onClick={(e) =>
              handleLink(e, '/#contact-form', {
                scrollTarget: '#contact-form',
                focusSelector: '#contact-name',
              })
            }
          >
            LET&apos;S TALK
          </a>

          <button
            ref={mobileBtnRef}
            type="button"
            className="header-mobile-btn"
            aria-expanded={drawerOpen}
            aria-controls="mobile-nav-drawer"
            onClick={() => setDrawerOpen((prev) => !prev)}
          >
            {drawerOpen ? 'CLOSE' : 'MENU'}
          </button>
        </nav>
      </header>

      {drawerOpen && (
        <div
          id="mobile-nav-drawer"
          className="mobile-drawer"
          role="dialog"
          aria-modal="true"
          aria-label="Navigation menu"
        >
          <div className="mobile-drawer-links">
            {HOME_SECTIONS.map((sec, idx) => (
              <a
                key={sec.id}
                ref={idx === 0 ? firstDrawerLinkRef : undefined}
                href={sec.href}
                className="mobile-drawer-link"
                onClick={(e) => handleLink(e, sec.href, { scrollTarget: `#${sec.id}` })}
              >
                {sec.label}
              </a>
            ))}
            <a href="/lab" className="mobile-drawer-link" onClick={(e) => handleLink(e, '/lab')}>
              LAB
            </a>
          </div>

          <a
            href="/#contact-form"
            className="outline-btn"
            onClick={(e) =>
              handleLink(e, '/#contact-form', {
                scrollTarget: '#contact-form',
                focusSelector: '#contact-name',
              })
            }
          >
            <span>LET&apos;S TALK</span>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true">
              <path d="M5 12h14M13 6l6 6-6 6" />
            </svg>
          </a>
        </div>
      )}
    </>
  );
};
