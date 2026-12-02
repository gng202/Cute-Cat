import React, { useMemo } from 'react';

interface SnowfallOverlayProps {
  enabled: boolean;
}

export const SnowfallOverlay: React.FC<SnowfallOverlayProps> = ({ enabled }) => {
  const flakes = useMemo(
    () =>
      Array.from({ length: 28 }, (_, i) => ({
        id: i,
        left: `${(i * 3.7 + (i % 5) * 4.2) % 100}%`,
        size: 6 + (i % 4) * 3.5,
        duration: `${9 + (i % 7) * 2.2}s`,
        delay: `${-(i * 0.9)}s`,
        drift: `${(i % 2 === 0 ? 1 : -1) * (14 + (i % 5) * 8)}px`,
        opacity: 0.45 + (i % 4) * 0.14,
        isStar: i % 6 === 0,
      })),
    [],
  );

  if (!enabled) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-30 overflow-hidden"
    >
      {flakes.map((f) => (
        <span
          key={f.id}
          className="animate-snowfall absolute -top-6 select-none"
          style={
            {
              left: f.left,
              fontSize: `${f.size}px`,
              '--snow-duration': f.duration,
              '--snow-drift': f.drift,
              '--snow-opacity': f.opacity,
              animationDelay: f.delay,
              color: f.isStar ? '#f7c96e' : '#ffffff',
              textShadow: f.isStar
                ? '0 0 6px rgba(247,201,110,0.8)'
                : '0 1px 4px rgba(196,158,214,0.65)',
            } as React.CSSProperties
          }
        >
          {f.isStar ? '✦' : '❄'}
        </span>
      ))}
    </div>
  );
};
