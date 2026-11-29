'use client';

import React, { useEffect, useRef, useState } from 'react';
import { usePathname } from 'next/navigation';
import { Menu, Moon, Sun, Terminal, X } from 'lucide-react';
import { useTheme } from '@/context/ThemeContext';
import { useTransitionNav } from '@/context/TransitionContext';
import { RollText } from '@/components/ui/RollText';
import { ActionButton } from '@/components/ui/ActionButton';
import { MenuOverlay } from './MenuOverlay';
import { TerminalOverlay } from './TerminalOverlay';

const ROUTE_LABELS: Record<string, string> = {
  '': 'index',
  works: 'works',
  work: 'works',
  lab: 'lab',
};

export const SiteHeader: React.FC = () => {
  const pathname = usePathname();
  const { isDark, toggleTheme } = useTheme();
  const { navigateTo } = useTransitionNav();
  const [menuOpen, setMenuOpen] = useState(false);
  const [terminalOpen, setTerminalOpen] = useState(false);
  const [visible, setVisible] = useState(true);
  const lastScrollY = useRef(0);

  const seg = pathname.split('/')[1] ?? '';
  const routeLabel = ROUTE_LABELS[seg] ?? seg;

  // Hide cleanly on downward scroll, show on upward scroll (without pushing lower section banner)
  useEffect(() => {
    const syncHeaderState = (isVisible: boolean) => {
      document.documentElement.dataset.headerVisible = isVisible ? 'true' : 'false';
      window.dispatchEvent(new CustomEvent('ayj:header-visibility', { detail: isVisible }));
    };
    syncHeaderState(true);

    const onScroll = () => {
      if (menuOpen || terminalOpen) return;
      const y = window.scrollY;
      if (y < 60) {
        setVisible(true);
        syncHeaderState(true);
      } else if (y > lastScrollY.current + 8) {
        setVisible(false);
        syncHeaderState(false);
      } else if (y < lastScrollY.current - 8) {
        setVisible(true);
        syncHeaderState(true);
      }
      lastScrollY.current = y;
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
    };
  }, [menuOpen, terminalOpen]);

  // Ctrl + ` shortcut for Terminal mode
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.ctrlKey && e.key === '`') {
        e.preventDefault();
        setTerminalOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  return (
    <>
      <header className={`site-header ${visible ? '' : 'is-hidden'}`.trim()}>
        <div className="header-inner">
          {/* Left: Brand & Route */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                navigateTo('/');
              }}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                minHeight: '44px',
                fontFamily: 'var(--font-mono), ui-monospace, monospace',
                fontSize: '0.875rem',
                fontWeight: 700,
                letterSpacing: '0.28em',
                textTransform: 'uppercase',
              }}
            >
              <RollText text="AYUSHJHA" />
            </a>
            <span
              className="hidden md:inline"
              style={{
                fontFamily: 'var(--font-mono), ui-monospace, monospace',
                fontSize: '10px',
                letterSpacing: '0.2em',
                textTransform: 'uppercase',
                color: 'var(--c-text-ghost)',
              }}
            >
              / {routeLabel}
            </span>
          </div>

          {/* Center: True 50% horizontal + vertical centered MENU button */}
          <button
            type="button"
            className="header-center-menu"
            aria-expanded={menuOpen}
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            onClick={() => setMenuOpen((p) => !p)}
            style={{
              minHeight: '44px',
              paddingInline: '0.85rem',
              fontFamily: 'var(--font-mono), ui-monospace, monospace',
              fontSize: '0.75rem',
              letterSpacing: '0.26em',
              textTransform: 'uppercase',
            }}
          >
            <RollText text={menuOpen ? 'CLOSE' : 'MENU'} />
            {menuOpen ? (
              <X size={16} strokeWidth={2.2} aria-hidden="true" />
            ) : (
              <Menu size={16} strokeWidth={2.2} aria-hidden="true" />
            )}
          </button>

          {/* Right: Theme Toggle, Terminal Toggle, CTA + Mobile Menu */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <button
              type="button"
              aria-label={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
              title="Toggle theme"
              className="header-icon-btn"
              onClick={toggleTheme}
            >
              {isDark ? (
                <Sun size={16} strokeWidth={2} aria-hidden="true" />
              ) : (
                <Moon size={16} strokeWidth={2} aria-hidden="true" />
              )}
            </button>

            <button
              type="button"
              aria-label="Toggle terminal mode"
              title="Terminal mode (Ctrl + `)"
              className="header-icon-btn"
              onClick={() => setTerminalOpen((p) => !p)}
            >
              <Terminal size={16} strokeWidth={2} aria-hidden="true" />
            </button>

            <div className="hidden sm:block">
              <ActionButton
                text="LET'S TALK"
                href="/#contact"
                scrollTarget="#contact"
                focusSelector="#contact-name"
                accent
                badge
              />
            </div>

            <button
              type="button"
              className="sm:hidden"
              aria-expanded={menuOpen}
              aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              onClick={() => setMenuOpen((p) => !p)}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '0.4rem',
                minHeight: '44px',
                minWidth: '44px',
                paddingInline: '0.5rem',
                fontFamily: 'var(--font-mono), ui-monospace, monospace',
                fontSize: '0.75rem',
                letterSpacing: '0.18em',
                textTransform: 'uppercase',
              }}
            >
              <span>{menuOpen ? 'CLOSE' : 'MENU'}</span>
              {menuOpen ? (
                <X size={16} strokeWidth={2.2} aria-hidden="true" />
              ) : (
                <Menu size={16} strokeWidth={2.2} aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </header>

      <MenuOverlay open={menuOpen} onClose={() => setMenuOpen(false)} />
      <TerminalOverlay open={terminalOpen} onClose={() => setTerminalOpen(false)} />
    </>
  );
};
