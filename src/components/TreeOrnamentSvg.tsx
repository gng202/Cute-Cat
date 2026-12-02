import React from 'react';

interface TreeOrnamentSvgProps {
  kindId: string;
  size?: number;
}

const INK = '#5c3f4b';

// Hand-drawn vector Christmas ornaments (replaces raw OS emojis on tree & PNG export)
export const TreeOrnamentGlyph: React.FC<{ kindId: string }> = ({ kindId }) => {
  switch (kindId) {
    case 'cat-pink':
      return (
        <g>
          <rect x="-3" y="-17.5" width="6" height="4" rx="1.2" fill="#e8ba62" stroke={INK} strokeWidth="1.4" />
          <path d="M-9 -9 L-10 -16 L-4 -12 M9 -9 L10 -16 L4 -12" fill="#ffb8d6" stroke={INK} strokeWidth="1.6" strokeLinejoin="round" />
          <circle cx="0" cy="0" r="13.5" fill="#ffd2e6" stroke={INK} strokeWidth="2" />
          <ellipse cx="-4.5" cy="-5" rx="3" ry="1.8" transform="rotate(-24 -4.5 -5)" fill="#ffffff" opacity="0.7" />
          <circle cx="-4.2" cy="-0.5" r="1.5" fill={INK} />
          <circle cx="4.2" cy="-0.5" r="1.5" fill={INK} />
          <circle cx="-6.8" cy="2.2" r="2" fill="#ff8db8" opacity="0.75" />
          <circle cx="6.8" cy="2.2" r="2" fill="#ff8db8" opacity="0.75" />
          <path d="M-2.2 2.5 Q0 4.5 2.2 2.5" fill="none" stroke={INK} strokeWidth="1.4" strokeLinecap="round" />
        </g>
      );
    case 'cat-gold':
      return (
        <g>
          <rect x="-3" y="-17.5" width="6" height="4" rx="1.2" fill="#ff9bc4" stroke={INK} strokeWidth="1.4" />
          <path d="M-9 -9 L-10 -16 L-4 -12 M9 -9 L10 -16 L4 -12" fill="#ffe282" stroke={INK} strokeWidth="1.6" strokeLinejoin="round" />
          <circle cx="0" cy="0" r="13.5" fill="#ffea9c" stroke={INK} strokeWidth="2" />
          <ellipse cx="-4.5" cy="-5" rx="3" ry="1.8" transform="rotate(-24 -4.5 -5)" fill="#ffffff" opacity="0.75" />
          <path d="M-5.5 -0.5 Q-3.8 -2.5 -2.2 -0.5 M2.2 -0.5 Q3.8 -2.5 5.5 -0.5" fill="none" stroke={INK} strokeWidth="1.5" strokeLinecap="round" />
          <path d="M-2.2 2.8 Q0 4.8 2.2 2.8" fill="none" stroke={INK} strokeWidth="1.4" strokeLinecap="round" />
        </g>
      );
    case 'bow':
      return (
        <g>
          <path d="M-2 3 L-9 14 L-3 11 Z M2 3 L9 14 L3 11 Z" fill="#f585b4" stroke={INK} strokeWidth="1.7" strokeLinejoin="round" />
          <path d="M0 0 L-13 -7 Q-16 2 -9 7 Z" fill="#ff9cc6" stroke={INK} strokeWidth="1.9" strokeLinejoin="round" />
          <path d="M0 0 L13 -7 Q16 2 9 7 Z" fill="#ff9cc6" stroke={INK} strokeWidth="1.9" strokeLinejoin="round" />
          <circle cx="0" cy="0.5" r="3.8" fill="#ffe17d" stroke={INK} strokeWidth="1.7" />
        </g>
      );
    case 'candy':
      return (
        <g transform="rotate(14)">
          <path d="M-2 13 V-6 Q-2 -13 4.5 -13 Q10 -13 10 -7" fill="none" stroke={INK} strokeWidth="8.2" strokeLinecap="round" />
          <path d="M-2 13 V-6 Q-2 -13 4.5 -13 Q10 -13 10 -7" fill="none" stroke="#ffffff" strokeWidth="4.6" strokeLinecap="round" />
          <path d="M-2 13 V-6 Q-2 -13 4.5 -13 Q10 -13 10 -7" fill="none" stroke="#e46290" strokeWidth="4.6" strokeDasharray="4 4.5" strokeLinecap="round" />
        </g>
      );
    case 'bell':
      return (
        <g>
          <circle cx="0" cy="-12" r="3" fill="#ff9bc4" stroke={INK} strokeWidth="1.5" />
          <path d="M0 -9 Q10 -9 12 7 H-12 Q-10 -9 0 -9 Z" fill="#ffe07a" stroke={INK} strokeWidth="2" strokeLinejoin="round" />
          <path d="M-6 -2 Q-4 -6 0 -6" fill="none" stroke="#ffffff" strokeWidth="2" strokeLinecap="round" opacity="0.8" />
          <circle cx="0" cy="9" r="3.2" fill="#e5ab3e" stroke={INK} strokeWidth="1.7" />
        </g>
      );
    case 'star':
      return (
        <g>
          <path
            d="M0 -14 L4 -4.5 L14 -3.5 L6.5 3.2 L8.8 13 L0 7.8 L-8.8 13 L-6.5 3.2 L-14 -3.5 L-4 -4.5 Z"
            fill="#ffe282"
            stroke={INK}
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <circle cx="-2.5" cy="-2.5" r="1.8" fill="#ffffff" opacity="0.85" />
        </g>
      );
    case 'snowflake':
      return (
        <g>
          <circle cx="0" cy="0" r="13" fill="#ebf6ff" stroke="#8abde8" strokeWidth="1.8" />
          <g stroke="#5b9ed4" strokeWidth="2" strokeLinecap="round">
            <line x1="0" y1="-8.5" x2="0" y2="8.5" />
            <line x1="-8.5" y1="0" x2="8.5" y2="0" />
            <line x1="-6" y1="-6" x2="6" y2="6" />
            <line x1="6" y1="-6" x2="-6" y2="6" />
          </g>
          <circle cx="0" cy="0" r="2.6" fill="#ffffff" stroke="#5b9ed4" strokeWidth="1.4" />
        </g>
      );
    case 'paw':
      return (
        <g>
          <circle cx="0" cy="0" r="13.5" fill="#fff4f8" stroke="#e892b6" strokeWidth="2" />
          <ellipse cx="0" cy="3.2" rx="5.2" ry="4" fill="#f38ab5" />
          <circle cx="-5.5" cy="-2.5" r="2.2" fill="#f38ab5" />
          <circle cx="-1.8" cy="-5.2" r="2.2" fill="#f38ab5" />
          <circle cx="1.8" cy="-5.2" r="2.2" fill="#f38ab5" />
          <circle cx="5.5" cy="-2.5" r="2.2" fill="#f38ab5" />
        </g>
      );
    case 'cookie':
      return (
        <g>
          <circle cx="0" cy="0" r="13.2" fill="#dfa477" stroke={INK} strokeWidth="2" />
          <circle cx="0" cy="0" r="9.6" fill="none" stroke="#fff7f0" strokeWidth="1.6" strokeDasharray="3 3" />
          <circle cx="-3.5" cy="-1.5" r="1.4" fill={INK} />
          <circle cx="3.5" cy="-1.5" r="1.4" fill={INK} />
          <path d="M-2.8 2.8 Q0 5.5 2.8 2.8" fill="none" stroke="#fff7f0" strokeWidth="1.8" strokeLinecap="round" />
        </g>
      );
    case 'heart':
      return (
        <g>
          <path
            d="M0 -5 C0 -12 -13 -13 -13 -3.5 C-13 4.5 0 11.5 0 13 C0 11.5 13 4.5 13 -3.5 C13 -13 0 -12 0 -5 Z"
            fill="#ff9bc4"
            stroke={INK}
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <ellipse cx="-5" cy="-4.5" rx="2.5" ry="1.5" transform="rotate(-30 -5 -4.5)" fill="#ffffff" opacity="0.7" />
        </g>
      );
    case 'gift':
      return (
        <g>
          <rect x="-11" y="-7" width="22" height="19" rx="3.5" fill="#d9c8fc" stroke={INK} strokeWidth="2" />
          <rect x="-12.5" y="-10" width="25" height="6" rx="2.5" fill="#ebe1ff" stroke={INK} strokeWidth="1.8" />
          <rect x="-2.4" y="-10" width="4.8" height="22" fill="#ff8db8" />
          <circle cx="-3.8" cy="-12" r="3" fill="#ff8db8" stroke={INK} strokeWidth="1.5" />
          <circle cx="3.8" cy="-12" r="3" fill="#ff8db8" stroke={INK} strokeWidth="1.5" />
        </g>
      );
    case 'cocoa':
      return (
        <g>
          <path d="M8 -3 Q14 -3 14 2.5 Q14 8 8 8" fill="none" stroke={INK} strokeWidth="2" />
          <rect x="-10" y="-6" width="18" height="17" rx="4.5" fill="#f7b2cf" stroke={INK} strokeWidth="2" />
          <ellipse cx="-1" cy="-6" rx="8" ry="3.2" fill="#fffaf7" stroke={INK} strokeWidth="1.6" />
          <circle cx="-1" cy="-9" r="3.4" fill="#ffffff" stroke={INK} strokeWidth="1.4" />
        </g>
      );
    case 'berry':
      return (
        <g>
          <path d="M0 -10 Q11 -8 9 3 Q7 12 0 13 Q-7 12 -9 3 Q-11 -8 0 -10 Z" fill="#ee6c92" stroke={INK} strokeWidth="2" />
          <path d="M-7 -9 Q0 -4 7 -9 L3 -13 L0 -10 L-3 -13 Z" fill="#7ecfa9" stroke={INK} strokeWidth="1.6" strokeLinejoin="round" />
          <circle cx="-3" cy="0" r="1.1" fill="#fff0f5" />
          <circle cx="3" cy="1" r="1.1" fill="#fff0f5" />
          <circle cx="0" cy="6" r="1.1" fill="#fff0f5" />
        </g>
      );
    case 'moon':
    default:
      return (
        <g>
          <path
            d="M4 -12 A12 12 0 1 0 12 5 A9 9 0 1 1 4 -12 Z"
            fill="#ffe491"
            stroke={INK}
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <circle cx="6" cy="-5" r="2" fill="#ffb7d5" />
        </g>
      );
  }
};

export const TreeOrnamentIcon: React.FC<TreeOrnamentSvgProps> = ({ kindId, size = 32 }) => (
  <svg viewBox="-20 -20 40 40" width={size} height={size} aria-hidden="true">
    <TreeOrnamentGlyph kindId={kindId} />
  </svg>
);
