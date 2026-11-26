import React from 'react';
import { LAB_EXPERIMENTS } from '@/data/portfolio';
import { LabHeader } from '@/components/lab/LabHeader';
import { LabGrid } from '@/components/lab/LabGrid';

export default function LabPage() {
  return (
    <div style={{ minHeight: 'calc(100vh - var(--header-height))' }}>
      <LabHeader />
      <LabGrid experiments={LAB_EXPERIMENTS} />
    </div>
  );
}
