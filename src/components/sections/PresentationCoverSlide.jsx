import React from 'react';

/**
 * PresentationCoverSlide
 * Exact visual implementation of presentation Slide 01 (Cover / Title Slide):
 * "NEXAAGEN - INTEGRATED FACILITY MANAGEMENT SERVICES PRIVATE LIMITED
 * SMARTER SPACES. SEAMLESS OPERATIONS.
 * Corporate Profile | Proposed Business Activities"
 */
export default function PresentationCoverSlide({ showSlideBorders = true }) {
  const verticalStripes = [
    "bg-[#00A896]", // Teal
    "bg-[#0066CC]", // Royal Blue
    "bg-[#F58220]", // Vibrant Orange
    "bg-[#5E50A1]", // Purple
    "bg-[#2E9B63]"  // Forest Green
  ];

  return (
    <section className="section-padding bg-transparent" id="presentation-cover-slide">
      <div className="container-custom">
        {/* Main Slide Card Container matching presentation frame */}
        <div className={`w-full bg-white/95 backdrop-blur-sm rounded-3xl sm:rounded-[36px] p-8 sm:p-14 lg:p-20 ${showSlideBorders ? 'border border-slate-200/80 shadow-2xl' : ''} relative overflow-hidden min-h-[480px] sm:min-h-[560px] flex flex-col justify-between group`}>
          
          {/* Main Content Area */}
          <div className="max-w-2xl sm:max-w-3xl text-left z-10 my-auto">
            
            {/* Official Brand Logo */}
            <div className="mb-6 sm:mb-8">
              <img
                src="/assets/logo/nexaagen-logo-banner.jpg"
                alt="Nexaagen Integrated Facility Management"
                className="h-14 sm:h-16 md:h-20 w-auto max-w-[280px] sm:max-w-[340px] md:max-w-[400px] object-contain rounded-2xl shadow-xl border border-purple-900/20"
              />
            </div>

            {/* Main Brand Title */}
            <h1 className="text-4xl sm:text-6xl lg:text-7xl font-heading font-black text-[#0B1B3D] tracking-tight leading-none mb-3 sm:mb-4">
              NEXAAGEN
            </h1>

            {/* Sub-Brand Legal Entity */}
            <h2 className="text-xl sm:text-3xl lg:text-4xl font-heading font-extrabold text-[#0B1B3D] tracking-tight leading-snug mb-8 sm:mb-10">
              INTEGRATED FACILITY<br />
              MANAGEMENT SERVICES<br />
              PRIVATE LIMITED
            </h2>

            {/* Horizontal Orange Accent Divider Bar */}
            <div className="w-24 sm:w-28 h-1.5 sm:h-2 bg-[#F58220] rounded-full mb-6 sm:mb-8" />

            {/* Cyan Tagline */}
            <p className="text-base sm:text-xl lg:text-2xl font-heading font-extrabold text-[#00A3E0] tracking-wider uppercase mb-6 sm:mb-8">
              SMARTER SPACES. SEAMLESS OPERATIONS.
            </p>

            {/* Presentation Subtitle / Scope */}
            <p className="text-sm sm:text-base lg:text-lg font-medium text-slate-500 tracking-wide">
              Corporate Profile <span className="mx-2 text-slate-300">|</span> Proposed Business Activities
            </p>

          </div>

          {/* Right Architectural 5-Color Stripes */}
          <div className="absolute right-0 top-0 bottom-0 flex h-full gap-2 sm:gap-3 lg:gap-4 pr-6 sm:pr-10 lg:pr-14 py-0 pointer-events-none">
            {verticalStripes.map((colorClass, idx) => (
              <div
                key={idx}
                className={`w-3 sm:w-5 lg:w-7 h-full ${colorClass} opacity-95 transition-transform duration-500 group-hover:scale-y-105`}
              />
            ))}
          </div>

          {/* Subtle Ambient Background Gradient */}
          <div className="absolute -bottom-16 -left-16 w-64 h-64 bg-slate-100 rounded-full blur-3xl pointer-events-none" />

        </div>
      </div>
    </section>
  );
}

export { PresentationCoverSlide as CoverSlide01 };
