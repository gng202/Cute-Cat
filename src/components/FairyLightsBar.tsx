import React from 'react';

const BULB_COLORS = ['#ffb7d5', '#ffe17d', '#b8f2e6', '#d8c7ff', '#ffc9a6'];

export const FairyLightsBar: React.FC = () => {
  return (
    <div aria-hidden="true" className="pointer-events-none relative h-4 w-full overflow-hidden">
      <svg className="h-full w-full" preserveAspectRatio="none" viewBox="0 0 600 20">
        <path
          d="M0 3 Q75 16 150 4 T300 4 T450 4 T600 4"
          fill="none"
          stroke="#d6b4c6"
          strokeWidth="1.8"
        />
      </svg>
      <div className="absolute inset-0 flex items-center justify-around px-3">
        {Array.from({ length: 12 }, (_, i) => {
          const color = BULB_COLORS[i % BULB_COLORS.length];
          return (
            <span
              key={i}
              className="animate-fairy block h-2.5 w-2.5 rounded-full border border-[#8e6677]/35"
              style={{
                backgroundColor: color,
                color,
                marginTop: i % 2 === 0 ? '4px' : '1px',
                animationDelay: `${i * 0.28}s`,
              }}
            />
          );
        })}
      </div>
    </div>
  );
};
