'use client';

import React from 'react';
import type { MediaAsset } from '@/data/portfolio';
import { PixelDistortionImage } from './PixelDistortionImage';

export interface MediaFrameProps {
  media: MediaAsset;
  className?: string;
  priority?: boolean;
  active?: boolean;
  burstKey?: string | number;
}

export const MediaFrame: React.FC<MediaFrameProps> = ({
  media,
  className = '',
  priority = false,
  active = true,
  burstKey,
}) => {
  return (
    <PixelDistortionImage
      media={media}
      className={className}
      priority={priority}
      active={active}
      burstKey={burstKey}
    />
  );
};
