'use client';

import React from 'react';
import { CircadianProvider } from '@/context/CircadianContext';
import { LenisProvider } from '@/context/LenisContext';
import { TransitionProvider } from '@/context/TransitionContext';
import { CoastalBackground } from '@/components/coastal/CoastalBackground';
import { SiteHeader } from './SiteHeader';
import { SiteFooter } from './SiteFooter';
import { TransitionOverlay } from './TransitionOverlay';
import { CursorPill } from './CursorPill';

export const AppShell: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  return (
    <CircadianProvider>
      <LenisProvider>
        <TransitionProvider>
          <CoastalBackground />
          <a href="#main-content" className="skip-link">
            Skip to main content
          </a>
          <div className="swiss-frame-shell">
            <SiteHeader />
            <main id="main-content" className="swiss-main">
              {children}
            </main>
            <SiteFooter />
          </div>
          <CursorPill />
          <TransitionOverlay />
        </TransitionProvider>
      </LenisProvider>
    </CircadianProvider>
  );
};
