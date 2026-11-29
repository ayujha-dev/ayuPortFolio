'use client';

import React from 'react';
import { ArrowUpRight, ChevronsLeft, ChevronsRight } from 'lucide-react';
import { useTransitionNav } from '@/context/TransitionContext';
import { RollText } from './RollText';

interface ActionButtonProps {
  text: string;
  href?: string;
  accent?: boolean;
  badge?: boolean;
  external?: boolean;
  brand?: 'github' | 'linkedin';
  direction?: 'prev' | 'next';
  className?: string;
  style?: React.CSSProperties;
  onClick?: (e: React.MouseEvent<HTMLElement>) => void;
  scrollTarget?: string;
  focusSelector?: string;
}

const GithubLogo: React.FC = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M12 0.297C5.37 0.297 0 5.67 0 12.297c0 5.302 3.438 9.8 8.205 11.387.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
  </svg>
);

const LinkedinLogo: React.FC = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
  </svg>
);

export const ActionButton: React.FC<ActionButtonProps> = ({
  text,
  href,
  accent = false,
  badge = false,
  external = false,
  brand,
  direction = 'next',
  className = '',
  style,
  onClick,
  scrollTarget,
  focusSelector,
}) => {
  const { navigateTo } = useTransitionNav();
  const classes = `group action-btn ${accent ? 'action-btn-accent' : ''} ${className}`.trim();

  const arrowEl =
    direction === 'prev' ? (
      <ChevronsLeft size={15} strokeWidth={2.2} aria-hidden="true" />
    ) : external ? (
      <ArrowUpRight size={14} strokeWidth={2.2} aria-hidden="true" />
    ) : (
      <ChevronsRight size={15} strokeWidth={2.2} aria-hidden="true" />
    );

  const arrowBadge = badge ? (
    <span className="action-btn-badge" aria-hidden="true">
      {arrowEl}
    </span>
  ) : (
    <span
      aria-hidden="true"
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        transition: 'transform 0.2s var(--ease-out-expo)',
      }}
    >
      {arrowEl}
    </span>
  );

  const brandLogo =
    brand === 'github' ? <GithubLogo /> : brand === 'linkedin' ? <LinkedinLogo /> : null;

  const content =
    direction === 'prev' ? (
      <>
        {arrowBadge}
        {brandLogo}
        <RollText text={text} />
      </>
    ) : (
      <>
        {brandLogo}
        <RollText text={text} />
        {arrowBadge}
      </>
    );

  if (!href) {
    return (
      <button type="button" className={classes} style={style} onClick={onClick}>
        {content}
      </button>
    );
  }

  const isExternal = external || href.startsWith('http') || href.startsWith('mailto:');

  return (
    <a
      href={href}
      target={isExternal && !href.startsWith('mailto:') ? '_blank' : undefined}
      rel={isExternal && !href.startsWith('mailto:') ? 'noopener noreferrer' : undefined}
      className={classes}
      style={style}
      onClick={(e) => {
        if (onClick) {
          onClick(e);
          if (e.defaultPrevented) return;
        }
        if (!isExternal) {
          e.preventDefault();
          navigateTo(href, { scrollTarget, focusSelector });
        }
      }}
    >
      {content}
    </a>
  );
};
