'use client';

import React from 'react';

interface RollTextProps {
  text: string;
  className?: string;
}

export const RollText: React.FC<RollTextProps> = ({ text, className = '' }) => {
  const words = text.split(' ');
  return (
    <span className={className}>
      {words.map((word, idx) => (
        <React.Fragment key={`${word}-${idx}`}>
          <span className="roll-word">
            <span className="roll-copy" data-text={word}>
              {word}
            </span>
          </span>
          {idx < words.length - 1 ? ' ' : null}
        </React.Fragment>
      ))}
    </span>
  );
};
