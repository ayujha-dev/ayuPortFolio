'use client';

import React, { useMemo } from 'react';

export type FrameSide = 'top' | 'right' | 'bottom' | 'left';

interface DashedFrameProps {
  as?: 'div' | 'section' | 'header' | 'footer' | 'nav' | 'article' | 'aside' | 'li';
  sides?: FrameSide[];
  mdSides?: FrameSide[];
  color?: string;
  className?: string;
  style?: React.CSSProperties;
  children?: React.ReactNode;
}

function buildVars(sides: FrameSide[], prefix: string, colorVar: string): Record<string, string> {
  const xImg: string[] = [];
  const xSize: string[] = [];
  const xPos: string[] = [];
  const yImg: string[] = [];
  const ySize: string[] = [];
  const yPos: string[] = [];

  const dashX = `repeating-linear-gradient(to right, ${colorVar} 0, ${colorVar} 12px, transparent 12px, transparent 20px)`;
  const dashY = `repeating-linear-gradient(to bottom, ${colorVar} 0, ${colorVar} 12px, transparent 12px, transparent 20px)`;

  if (sides.includes('top')) {
    xImg.push(dashX);
    xSize.push('100% 1px');
    xPos.push('top left');
  }
  if (sides.includes('bottom')) {
    xImg.push(dashX);
    xSize.push('100% 1px');
    xPos.push('bottom left');
  }
  if (sides.includes('right')) {
    yImg.push(dashY);
    ySize.push('1px 100%');
    yPos.push('top right');
  }
  if (sides.includes('left')) {
    yImg.push(dashY);
    ySize.push('1px 100%');
    yPos.push('top left');
  }

  return {
    [`${prefix}-x-image`]: xImg.length ? xImg.join(', ') : 'none',
    [`${prefix}-x-size`]: xSize.length ? xSize.join(', ') : 'auto',
    [`${prefix}-x-position`]: xPos.length ? xPos.join(', ') : '0 0',
    [`${prefix}-y-image`]: yImg.length ? yImg.join(', ') : 'none',
    [`${prefix}-y-size`]: ySize.length ? ySize.join(', ') : 'auto',
    [`${prefix}-y-position`]: yPos.length ? yPos.join(', ') : '0 0',
  };
}

export const DashedFrame: React.FC<DashedFrameProps> = ({
  as = 'div',
  sides = [],
  mdSides,
  color = 'var(--c-grid)',
  className = '',
  style,
  children,
}) => {
  const Tag = as;

  const cssVars = useMemo(() => {
    const base = buildVars(sides, '--dashed', color);
    const md = buildVars(mdSides ?? sides, '--dashed-md', color);
    return { ...base, ...md } as React.CSSProperties;
  }, [sides, mdSides, color]);

  return (
    <Tag className={`dashed-frame ${className}`.trim()} style={{ ...cssVars, ...style }}>
      {children}
    </Tag>
  );
};
