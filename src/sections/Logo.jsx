import React from 'react';

// Custom "AH" monogram: the right leg of the A is also the left stem of the H,
// set on a slanted blue tile that echoes the diagonal in the hero.
export default function Logo({ size = 40, title = 'Amer Hatem' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 40 40" role="img" aria-label={title} className="pf-logo-svg">
      <path
        d="M10 4.5 H36 Q38.6 4.5 38.1 7.1 L33.2 33.4 Q32.7 35.5 30.5 35.5 H4.5 Q1.9 35.5 2.4 32.9 L7.3 6.6 Q7.8 4.5 10 4.5 Z"
        fill="#0d00ff"
      />
      <g fill="none" stroke="#ffffff" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round">
        <path d="M10.5 28.5 L20.5 10.5 V28.5" />
        <path d="M14.6 21.6 H29.5" />
        <path d="M29.5 10.5 V28.5" />
      </g>
    </svg>
  );
}
