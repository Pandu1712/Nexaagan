import React from 'react';

/**
 * VisionMissionValuesSlide
 * Exact visual implementation of presentation Slide 03:
 * "Vision, mission & values - A service culture built on reliability, accountability and continuous improvement."
 */
export default function VisionMissionValuesSlide({ showSlideBorders = true }) {
  return (
    <section className="section-padding bg-transparent" id="vision-mission-values-slide">
      <div className="container-custom">
        {/* Main Slide Card Container matching presentation frame */}
        <div className={`w-full bg-white/95 backdrop-blur-sm rounded-3xl sm:rounded-[36px] p-6 sm:p-10 lg:p-14 ${showSlideBorders ? 'border border-slate-200/80 shadow-xl' : ''}`}>
          
          {/* Top Teal Accent Bar from Slide */}
          <div className="w-full h-1.5 sm:h-2 bg-gradient-to-r from-[#00A896] via-[#009E96] to-[#008080] mb-6 sm:mb-8 rounded-full" />

          {/* Slide Heading & Subtitle */}
          <div className="mb-8 sm:mb-12 text-left">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-heading font-extrabold text-[#0B1B3D] tracking-tight leading-tight">
              Vision, mission &amp; values
            </h2>
            <p className="text-sm sm:text-base lg:text-lg text-slate-500 font-normal mt-2 leading-relaxed">
              A service culture built on reliability, accountability and continuous improvement.
            </p>
          </div>

          {/* Grid Layout: 3 Distinct Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 items-stretch">
            
            {/* Card 1: VISION (Blue accent bar) */}
            <div className="relative bg-white rounded-[28px] sm:rounded-[36px] p-7 sm:p-9 pl-9 sm:pl-11 border border-slate-200/80 shadow-md hover:shadow-xl transition-all duration-300 flex flex-col justify-start min-h-[340px] sm:min-h-[380px] group">
              {/* Left Blue Accent Stripe */}
              <div className="absolute left-0 top-6 bottom-6 w-2 sm:w-2.5 bg-[#0066CC] rounded-r-full group-hover:w-3 transition-all duration-300" />
              
              <h3 className="text-lg sm:text-xl font-heading font-extrabold uppercase tracking-wider text-[#0B1B3D] mb-5">
                VISION
              </h3>
              
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed font-normal">
                To become a trusted integrated facility management and engineering services partner across key industry sectors.
              </p>
            </div>

            {/* Card 2: MISSION (Teal accent bar) */}
            <div className="relative bg-white rounded-[28px] sm:rounded-[36px] p-7 sm:p-9 pl-9 sm:pl-11 border border-slate-200/80 shadow-md hover:shadow-xl transition-all duration-300 flex flex-col justify-start min-h-[340px] sm:min-h-[380px] group">
              {/* Left Teal Accent Stripe */}
              <div className="absolute left-0 top-6 bottom-6 w-2 sm:w-2.5 bg-[#00A896] rounded-r-full group-hover:w-3 transition-all duration-300" />
              
              <h3 className="text-lg sm:text-xl font-heading font-extrabold uppercase tracking-wider text-[#0B1B3D] mb-5">
                MISSION
              </h3>
              
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed font-normal">
                To deliver safe, efficient and dependable facility operations through skilled teams, structured processes and responsive management.
              </p>
            </div>

            {/* Card 3: CORE VALUES (Orange accent bar) */}
            <div className="relative bg-white rounded-[28px] sm:rounded-[36px] p-7 sm:p-9 pl-9 sm:pl-11 border border-slate-200/80 shadow-md hover:shadow-xl transition-all duration-300 flex flex-col justify-start min-h-[340px] sm:min-h-[380px] group">
              {/* Left Orange Accent Stripe */}
              <div className="absolute left-0 top-6 bottom-6 w-2 sm:w-2.5 bg-[#FF5722] rounded-r-full group-hover:w-3 transition-all duration-300" />
              
              <h3 className="text-lg sm:text-xl font-heading font-extrabold uppercase tracking-wider text-[#0B1B3D] mb-5">
                CORE VALUES
              </h3>
              
              <div className="space-y-4 text-sm sm:text-base text-slate-700 font-medium leading-relaxed">
                <div>Integrity &bull; Safety &bull; Ownership</div>
                <div>Customer focus &bull; Accountability</div>
                <div>Quality &bull; Continuous improvement</div>
              </div>
            </div>

          </div>

          {/* Slide Footer Tagline & Slide Number 03 */}
          <div className="flex items-center justify-between text-xs sm:text-sm font-semibold tracking-wider text-slate-400 uppercase pt-6 mt-8 sm:mt-12 border-t border-slate-200/70">
            <span>NEXAAGEN | INTEGRATED FACILITY MANAGEMENT</span>
            <span className="text-brand-orange font-bold text-sm sm:text-base">03</span>
          </div>

        </div>
      </div>
    </section>
  );
}
