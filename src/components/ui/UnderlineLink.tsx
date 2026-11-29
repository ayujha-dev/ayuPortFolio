'use client';

import React from 'react';
import { useTransitionNav } from '@/context/TransitionContext';

interface UnderlineLinkProps {
  text: string;
  href: string;
  external?: boolean;
  className?: string;
  style?: React.CSSProperties;
  onClick?: (e: React.MouseEvent<HTMLAnchorElement>) => void;
}

export const UnderlineLink: React.FC<UnderlineLinkProps> = ({
  text,
  href,
  external = false,
  className = '',
  style,
  onClick,
}) => {
  const { navigateTo } = useTransitionNav();
  const isExternal = external || href.startsWith('http') || href.startsWith('mailto:');

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (onClick) {
      onClick(e);
      if (e.defaultPrevented) return;
    }
    if (!isExternal) {
      e.preventDefault();
      navigateTo(href);
    }
  };

  return (
    <a
      href={href}
      target={isExternal && !href.startsWith('mailto:') ? '_blank' : undefined}
      rel={isExternal && !href.startsWith('mailto:') ? 'noopener noreferrer' : undefined}
      className={`underline-link inline-block w-fit ${className}`.trim()}
      style={style}
      onClick={handleClick}
    >
      <span className="underline-link-line">{text}</span>
    </a>
  );
};
