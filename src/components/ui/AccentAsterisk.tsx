import React from 'react';

export const AccentAsterisk: React.FC<{ className?: string; size?: string }> = ({
  className = '',
  size = '0.32em',
}) => (
  <span
    className={`relative inline-block ${className}`.trim()}
    style={{ width: size, height: size, color: 'var(--c-accent)' }}
    aria-hidden="true"
  >
    <svg viewBox="-50 -50 100 100" style={{ width: '100%', height: '100%', overflow: 'visible' }}>
      <rect x="-9" y="-50" width="18" height="100" fill="currentColor" transform="rotate(0)" />
      <rect x="-9" y="-50" width="18" height="100" fill="currentColor" transform="rotate(60)" />
      <rect x="-9" y="-50" width="18" height="100" fill="currentColor" transform="rotate(120)" />
    </svg>
  </span>
);
