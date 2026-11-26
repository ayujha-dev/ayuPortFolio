'use client';

import React from 'react';
import { ThemeProvider } from '@/context/ThemeContext';
import { LenisProvider } from '@/context/LenisContext';
import { TransitionProvider } from '@/context/TransitionContext';
import { LoadingSequence } from './LoadingSequence';
import { SiteHeader } from './SiteHeader';
import { TransitionOverlay } from './TransitionOverlay';
import { GoldSnow } from './GoldSnow';
import { ButterflyFlap } from './ButterflyFlap';
import { GoldTogglePill } from './GoldTogglePill';
import { SiteFooter } from './SiteFooter';

export const AppShell: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  return (
    <ThemeProvider>
      <LenisProvider>
        <TransitionProvider>
          <a href="#main-content" className="skip-link">
            Skip to content
          </a>

          <div className="swiss-frame-shell">
            <div className="swiss-rail-left" aria-hidden="true" />
            <div className="swiss-rail-right" aria-hidden="true" />

            <SiteHeader />

            <main id="main-content" className="swiss-main">
              {children}
              <SiteFooter />
            </main>
          </div>

          <GoldSnow />
          <ButterflyFlap />
          <GoldTogglePill />
          <TransitionOverlay />
          <LoadingSequence />
        </TransitionProvider>
      </LenisProvider>
    </ThemeProvider>
  );
};
