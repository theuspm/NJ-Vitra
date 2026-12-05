/**
 * Marca VidroGestão: placa de vidro com canto chanfrado (bisotê)
 * e dois reflexos diagonais.
 */
import React from 'react';

export const BrandMark: React.FC<{ size?: number; className?: string }> = ({
  size = 40,
  className = '',
}) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 44 44"
    aria-hidden="true"
    className={`shrink-0 ${className}`}
  >
    <path d="M4 4 H32 L40 12 V40 H4 Z" fill="#0E5E54" />
    <path d="M32 4 V12 H40" fill="none" stroke="#7FD1BF" strokeWidth="2" />
    <path
      d="M12 30 L26 16 M17 33 L29 21"
      stroke="#E2EFEB"
      strokeWidth="2.5"
      strokeLinecap="round"
    />
  </svg>
);
