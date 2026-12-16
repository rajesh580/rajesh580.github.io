import React from 'react';

function ScrollBackground() {
  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-background">
      {/* Lightweight static ambient radial gradients (GPU-cached, zero scroll recalculation) */}
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-70"
        style={{
          backgroundImage:
            'radial-gradient(600px circle at 18% 12%, hsl(var(--color-primary) / 0.14), transparent 60%), radial-gradient(650px circle at 82% 72%, hsl(var(--color-primary-accent) / 0.12), transparent 60%)',
        }}
      />

      {/* Subtle static architectural grid */}
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage:
            'linear-gradient(hsl(var(--color-primary)) 1px, transparent 1px), linear-gradient(90deg, hsl(var(--color-primary)) 1px, transparent 1px)',
          backgroundSize: '48px 48px',
        }}
      />
    </div>
  );
}

export default ScrollBackground;
