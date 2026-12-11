import React from 'react';

/**
 * Signature sweeping purple & white diagonal wave overlay for all Hero sections.
 * Matches the uploaded corporate curved-ribbon hero geometry.
 */
export default function HeroSweepOverlay({ image, imageAlt }) {
  return (
    <>
      {/* Full-Bleed Right-Biased Background Photo */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <img
          src={image}
          alt={imageAlt}
          className="w-full h-full object-cover object-[75%_22%] lg:object-[80%_20%]"
        />
      </div>

      {/* Desktop Sweeping Purple + White Diagonal Curve */}
      <svg
        viewBox="0 0 1440 460"
        preserveAspectRatio="none"
        className="hidden lg:block absolute inset-0 w-full h-full z-10 pointer-events-none"
        aria-hidden="true"
      >
        {/* Top-left white diagonal wedge + sweeping white ribbon */}
        <path
          d="M0,0 L565,0 C820,95 1060,265 1235,460 L1080,460 C770,155 240,42 0,24 Z"
          fill="#FFFFFF"
        />
        {/* Bottom-right subtle white corner sweep */}
        <path
          d="M1190,460 C1295,435 1375,415 1440,395 L1440,460 Z"
          fill="#FFFFFF"
        />
        {/* Solid Deep Purple Left Panel */}
        <path
          d="M0,20 C245,42 770,155 1085,460 L0,460 Z"
          fill="#430D68"
        />
      </svg>

      {/* Mobile / Tablet Clean Purple Gradient Overlay */}
      <div className="lg:hidden absolute inset-0 z-10 bg-gradient-to-r from-[#2B0548]/95 via-[#430D68]/88 to-[#430D68]/65 pointer-events-none" />
    </>
  );
}
