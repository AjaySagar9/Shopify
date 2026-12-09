import React from 'react';

interface SectionDividerProps {
  spaced?: boolean;
}

export default function SectionDivider({ spaced = false }: SectionDividerProps) {
  return (
    <div className={spaced ? 'section-divider--spaced' : ''}>
      <div className="section-divider" />
    </div>
  );
}
