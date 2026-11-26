'use client';

import React, { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import { ScrollTrigger } from '@/lib/gsap';
import { useLenis } from './LenisContext';

export type CurtainVariant = 'idle' | 'horizontal' | 'lab' | 'fade';

interface PendingHash {
  selector: string;
  focusSelector?: string;
}

interface CurtainRequest {
  variant: CurtainVariant;
  accentColor: string;
  token: number;
}

interface TransitionContextValue {
  curtain: CurtainRequest;
  navigateTo: (
    href: string,
    opts?: {
      accentColor?: string;
      scrollTarget?: string;
      focusSelector?: string;
    },
  ) => void;
  notifyCurtainCovered: () => void;
  notifyCurtainDone: () => void;
}

const TransitionContext = createContext<TransitionContextValue | null>(null);

export const TransitionProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const router = useRouter();
  const pathname = usePathname();
  const { scrollTo, resetScrollTop } = useLenis();

  const [curtain, setCurtain] = useState<CurtainRequest>({
    variant: 'idle',
    accentColor: '#1D4ED8',
    token: 0,
  });

  const pendingHrefRef = useRef<string | null>(null);
  const pendingHashRef = useRef<PendingHash | null>(null);
  const lockRef = useRef(false);

  // Execute deferred hash scroll cleanly after route mounts & ScrollTrigger refreshes
  useEffect(() => {
    const hash = pendingHashRef.current;
    if (!hash) {
      ScrollTrigger.refresh();
      return;
    }

    const timer = window.setTimeout(() => {
      ScrollTrigger.refresh();
      scrollTo(hash.selector, {
        duration: 0.9,
        focusSelector: hash.focusSelector,
      });
      pendingHashRef.current = null;
    }, 120);

    return () => window.clearTimeout(timer);
  }, [pathname, scrollTo]);

  const notifyCurtainCovered = useCallback(() => {
    const nextHref = pendingHrefRef.current;
    if (!nextHref) return;
    resetScrollTop();
    router.push(nextHref);
    pendingHrefRef.current = null;
  }, [resetScrollTop, router]);

  const notifyCurtainDone = useCallback(() => {
    lockRef.current = false;
    setCurtain((prev) => ({ ...prev, variant: 'idle' }));
    requestAnimationFrame(() => {
      ScrollTrigger.refresh();
    });
  }, []);

  const navigateTo = useCallback(
    (
      href: string,
      opts: { accentColor?: string; scrollTarget?: string; focusSelector?: string } = {},
    ) => {
      if (lockRef.current) return;

      // Same-page hash navigation when already on `/`
      if ((href.startsWith('/#') || href === '/') && pathname === '/') {
        if (opts.scrollTarget) {
          scrollTo(opts.scrollTarget, { focusSelector: opts.focusSelector });
          return;
        }
        if (href === '/') {
          scrollTo(0);
          return;
        }
      }

      const [routePart, hashPart] = href.split('#');
      const normalizedPath = routePart || '/';

      if (normalizedPath === pathname) {
        const sel = opts.scrollTarget || (hashPart ? `#${hashPart}` : undefined);
        if (sel) {
          scrollTo(sel, { focusSelector: opts.focusSelector });
        } else {
          scrollTo(0);
        }
        return;
      }

      lockRef.current = true;
      pendingHrefRef.current = normalizedPath;
      if (opts.scrollTarget) {
        pendingHashRef.current = {
          selector: opts.scrollTarget,
          focusSelector: opts.focusSelector,
        };
      } else if (hashPart) {
        pendingHashRef.current = {
          selector: `#${hashPart}`,
          focusSelector: opts.focusSelector,
        };
      } else {
        pendingHashRef.current = null;
      }

      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      const isEnteringLab = normalizedPath === '/lab';

      setCurtain((prev) => ({
        variant: reduced ? 'fade' : isEnteringLab ? 'lab' : 'horizontal',
        accentColor: opts.accentColor ?? '#1D4ED8',
        token: prev.token + 1,
      }));
    },
    [pathname, scrollTo],
  );

  return (
    <TransitionContext.Provider
      value={{
        curtain,
        navigateTo,
        notifyCurtainCovered,
        notifyCurtainDone,
      }}
    >
      {children}
    </TransitionContext.Provider>
  );
};

export function useTransitionNav(): TransitionContextValue {
  const ctx = useContext(TransitionContext);
  if (!ctx) throw new Error('useTransitionNav must be used inside TransitionProvider');
  return ctx;
}
