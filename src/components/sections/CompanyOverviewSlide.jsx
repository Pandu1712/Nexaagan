import React from 'react';

/**
 * CompanyOverviewSlide
 * Exact visual implementation of presentation Slide 02:
 * "Company overview - An integrated facility management partner for specialised and everyday operating environments."
 */
export default function CompanyOverviewSlide({ showSlideBorders = true }) {
  const bulletPoints = [
    "Integrated management of facility operations, upkeep and support services",
    "Specialised solutions for pharmaceutical, healthcare, hospitality, industrial and commercial facilities",
    "Housekeeping, hygiene, technical maintenance and engineering coordination",
    "Consultancy, project management and operational improvement support"
  ];

  return (
    <section className="section-padding bg-transparent" id="company-overview">
      <div className="container-custom">
        {/* Main Slide Card Container with clean border & elevation */}
        <div className={`w-full bg-white/90 backdrop-blur-sm rounded-3xl sm:rounded-[36px] p-6 sm:p-10 lg:p-14 ${showSlideBorders ? 'border border-slate-200/80 shadow-xl' : ''}`}>
          
          {/* Top Blue Accent Bar from Slide */}
          <div className="w-full h-1.5 sm:h-2 bg-gradient-to-r from-[#0066CC] via-[#0052A3] to-[#0B1B3D] mb-6 sm:mb-8 rounded-full" />

          {/* Slide Heading & Subtitle */}
          <div className="mb-8 sm:mb-10 text-left flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-heading font-extrabold text-[#0B1B3D] tracking-tight leading-tight">
                Company overview
              </h2>
              <p className="text-sm sm:text-base lg:text-lg text-slate-500 font-normal mt-2 leading-relaxed">
                An integrated facility management partner for specialised and everyday operating environments.
              </p>
            </div>
            <img
              src="/assets/logo/nexaagen-logo-banner.jpg"
              alt="Nexaagen Integrated Facility Management"
              className="h-10 sm:h-12 w-auto object-contain rounded-xl shadow-md border border-purple-950/20 flex-shrink-0"
            />
          </div>

          {/* Grid Layout: 2 Columns */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-center">
            
            {/* Left Column: Bold statement + 4 Bullet Points */}
            <div className="lg:col-span-7 space-y-6">
              <h3 className="text-lg sm:text-xl lg:text-2xl font-heading font-bold text-[#0B1B3D] leading-snug">
                Nexaagen Integrated Facility Management Services Private Limited is proposed as a multi-sector facility management and engineering services company.
              </h3>

              {/* Clean Bullet Points matching slide */}
              <ul className="space-y-4 text-sm sm:text-base lg:text-[17px] text-slate-700 leading-relaxed font-normal">
                {bulletPoints.map((point, idx) => (
                  <li key={idx} className="flex items-start">
                    <span className="inline-block w-2.5 h-2.5 rounded-full bg-[#0B1B3D] mt-2 mr-3.5 flex-shrink-0" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Right Column: Navy Card "OUR FOCUS: People / Processes / Assets / Performance" */}
            <div className="lg:col-span-5 flex justify-center lg:justify-end">
              <div className="w-full max-w-[420px] bg-[#0B1B3D] rounded-[32px] sm:rounded-[44px] p-8 sm:p-12 lg:p-14 shadow-2xl text-white flex flex-col justify-center min-h-[360px] sm:min-h-[420px] relative overflow-hidden group">
                {/* Subtle sky-blue ambient glow */}
                <div className="absolute top-0 right-0 w-48 h-48 bg-[#00A3E0]/20 rounded-full blur-3xl pointer-events-none" />
                <div className="absolute -bottom-8 -left-8 w-40 h-40 bg-[#0066CC]/15 rounded-full blur-2xl pointer-events-none" />

                <div className="relative z-10">
                  <span className="text-xs sm:text-sm font-extrabold tracking-[0.25em] text-[#00A3E0] uppercase block mb-6 sm:mb-8">
                    OUR FOCUS
                  </span>
                  
                  <div className="text-3xl sm:text-4xl lg:text-5xl font-heading font-extrabold text-white tracking-tight leading-[1.25] space-y-2 sm:space-y-3">
                    <div className="transition-transform duration-300 group-hover:translate-x-1.5">People</div>
                    <div className="transition-transform duration-300 group-hover:translate-x-1.5">Processes</div>
                    <div className="transition-transform duration-300 group-hover:translate-x-1.5">Assets</div>
                    <div className="transition-transform duration-300 group-hover:translate-x-1.5">Performance</div>
                  </div>
                </div>
              </div>
            </div>

          </div>

          {/* Slide Footer Tagline & Slide Number 02 */}
          <div className="flex items-center justify-between text-xs sm:text-sm font-semibold tracking-wider text-slate-400 uppercase pt-6 mt-8 sm:mt-12 border-t border-slate-200/70">
            <span>NEXAAGEN | INTEGRATED FACILITY MANAGEMENT</span>
            <span className="text-brand-orange font-bold text-sm sm:text-base">02</span>
          </div>

        </div>
      </div>
    </section>
  );
}
