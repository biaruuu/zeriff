import React from 'react';

type P = React.SVGProps<SVGSVGElement>;

const svg = (p: P, children: React.ReactNode, filled = false) => (
  <svg
    width={16}
    height={16}
    viewBox="0 0 24 24"
    fill={filled ? 'currentColor' : 'none'}
    stroke={filled ? 'none' : 'currentColor'}
    strokeWidth={2}
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
    {...p}
  >
    {children}
  </svg>
);

export const StarIcon = (p: P) =>
  svg(p, <path d="M12 2.5l2.9 6.1 6.6.8-4.9 4.6 1.3 6.6L12 17.3 6.1 20.6l1.3-6.6L2.5 9.4l6.6-.8z" />, true);
export const PlayIcon = (p: P) => svg(p, <path d="M7 4.5v15l13-7.5z" />, true);
export const CcIcon = (p: P) =>
  svg(p, <><rect x="3" y="5" width="18" height="14" rx="3" /><path d="M10.5 10.5a2 2 0 100 3M16.5 10.5a2 2 0 100 3" /></>);
export const ChevronDown = (p: P) => svg(p, <path d="M6 9l6 6 6-6" />);
export const ChevronRight = (p: P) => svg(p, <path d="M9 6l6 6-6 6" />);
export const ChevronLeft = (p: P) => svg(p, <path d="M15 6l-6 6 6 6" />);
export const SearchIcon = (p: P) => svg(p, <><circle cx="11" cy="11" r="7" /><path d="M20 20l-3.5-3.5" /></>);
export const InfoIcon = (p: P) => svg(p, <><circle cx="12" cy="12" r="9" /><path d="M12 11v5M12 8h.01" /></>);
