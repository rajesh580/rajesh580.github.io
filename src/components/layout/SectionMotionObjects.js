import React from 'react';

function SectionMotionObjects({ variant = 'default' }) {
  const isEven = variant.length % 2 === 0;

  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
      <div
        className={`absolute ${
          isEven ? '-right-16 top-12' : '-left-16 bottom-12'
        } h-48 w-48 rounded-full border border-primary/10 opacity-40`}
      />
    </div>
  );
}

export default SectionMotionObjects;
