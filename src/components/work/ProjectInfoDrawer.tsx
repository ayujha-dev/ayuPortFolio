'use client';

import React, { useState } from 'react';
import type { ProjectEntry } from '@/data/portfolio';
import { OutlineButton } from '@/components/ui/OutlineButton';

export interface ProjectInfoDrawerProps {
  project: ProjectEntry;
}

export const ProjectInfoDrawer: React.FC<ProjectInfoDrawerProps> = ({ project }) => {
  const [open, setOpen] = useState(false);

  return (
    <div style={{ marginTop: 12 }}>
      <OutlineButton type="button" onClick={() => setOpen((v) => !v)} aria-expanded={open}>
        <span>{open ? 'Hide Specs' : 'Architecture & Deliverables'}</span>
      </OutlineButton>

      {open && (
        <div
          style={{
            marginTop: 14,
            padding: 16,
            borderRadius: 'var(--radius-s)',
            border: 'var(--border-width) solid var(--color-border-strong)',
            background: 'var(--color-bg)',
            display: 'grid',
            gap: 10,
          }}
        >
          <p style={{ margin: 0, fontFamily: 'var(--mono-font)', fontSize: 12, fontWeight: 700 }}>
            ROLE: {project.details.role} · YEAR: {project.details.year}
          </p>
          <p style={{ margin: 0, fontSize: 14, lineHeight: 1.5 }}>{project.details.architecture}</p>
          <ul style={{ margin: 0, paddingLeft: 18, fontSize: 13, lineHeight: 1.5 }}>
            {project.details.deliverables.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
};
