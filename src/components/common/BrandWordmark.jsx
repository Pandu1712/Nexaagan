import React from 'react';

export function BrandWordmark({ className = '' }) {
  return (
    <span
      className={`font-brandLogo font-bold lowercase tracking-[-0.02em] bg-gradient-to-b from-[#F5D061] via-[#D4AF37] to-[#A8771F] bg-clip-text text-transparent ${className}`}
    >
      nexaagen
    </span>
  );
}

export function renderWithBrandWordmark(text) {
  if (typeof text !== 'string') return text;
  const parts = text.split(/(nexaagen)/gi);
  if (parts.length === 1) return text;
  return parts.map((part, idx) =>
    part.toLowerCase() === 'nexaagen' ? <BrandWordmark key={idx} /> : part
  );
}
