import React from 'react';

/**
 * IndustrialCommercialFacilityManagementSlide
 * Exact visual implementation of presentation Slide 09:
 * "Industrial & commercial facility management - Operational support for workplaces, factories, warehouses, business parks and retail assets."
 */
export default function IndustrialCommercialFacilityManagementSlide({ showSlideBorders = true }) {
  const offerings = [
    "Factory and warehouse housekeeping and upkeep",
    "Office, business-park, retail and showroom operations",
    "Utility and building maintenance coordination",
    "Preventive maintenance schedules and asset registers",
    "Contractor coordination and site-work monitoring",
    "Helpdesk, vendor coordination and service reports"
  ];

  const priorities = [
    "Facility upkeep",
    "System reliability",
    "Hygiene discipline",
    "Service continuity",
    "Documented reporting"
  ];

  return (
    <section className="section-padding bg-transparent" id="industrial-commercial-facility-management-slide">
      <div className="container-custom">
        {/* Main Slide Card Container matching presentation frame */}
        <div className={`w-full bg-white/95 backdrop-blur-sm rounded-3xl sm:rounded-[36px] p-6 sm:p-10 lg:p-14 ${showSlideBorders ? 'border border-slate-200/80 shadow-xl' : ''}`}>
          
          {/* Top Green Accent Bar from Slide */}
          <div className="w-full h-1.5 sm:h-2 bg-gradient-to-r from-[#2E9B63] via-[#28A745] to-[#1E7E34] mb-6 sm:mb-8 rounded-full" />

          {/* Slide Heading & Subtitle */}
          <div className="mb-8 sm:mb-12 text-left">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-heading font-extrabold text-[#0B1B3D] tracking-tight leading-tight">
              Industrial &amp; commercial facility management
            </h2>
            <p className="text-sm sm:text-base lg:text-lg text-slate-500 font-normal mt-2 leading-relaxed">
              Operational support for workplaces, factories, warehouses, business parks and retail assets.
            </p>
          </div>

          {/* Grid Layout: 2 Columns */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-center">
            
            {/* Left Column: 6 Bullet Points */}
            <div className="lg:col-span-7 space-y-5">
              <ul className="space-y-4 sm:space-y-5 text-sm sm:text-base lg:text-[17px] text-slate-700 leading-relaxed font-normal">
                {offerings.map((point, idx) => (
                  <li key={idx} className="flex items-start">
                    <span className="inline-block w-2.5 h-2.5 rounded-full bg-[#0B1B3D] mt-2 mr-3.5 flex-shrink-0" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Right Column: Navy Card "SERVICE PRIORITIES" */}
            <div className="lg:col-span-5 flex justify-center lg:justify-end">
              <div className="w-full max-w-[420px] bg-[#0B1B3D] rounded-[32px] sm:rounded-[44px] p-8 sm:p-12 shadow-2xl text-white flex flex-col justify-center min-h-[360px] sm:min-h-[400px] relative overflow-hidden group">
                {/* Subtle sky-blue ambient glow */}
                <div className="absolute top-0 right-0 w-48 h-48 bg-[#00A3E0]/20 rounded-full blur-3xl pointer-events-none" />
                <div className="absolute -bottom-8 -left-8 w-40 h-40 bg-[#2E9B63]/20 rounded-full blur-2xl pointer-events-none" />

                <div className="relative z-10">
                  <span className="text-xs sm:text-sm font-extrabold tracking-[0.25em] text-[#00A3E0] uppercase block mb-6 sm:mb-8">
                    SERVICE PRIORITIES
                  </span>
                  
                  <ul className="space-y-4 sm:space-y-5 text-base sm:text-lg lg:text-xl font-heading font-bold text-white tracking-tight">
                    {priorities.map((item, pIdx) => (
                      <li key={pIdx} className="flex items-center space-x-3 transition-transform duration-300 group-hover:translate-x-1.5">
                        <span className="inline-block w-2 h-2 rounded-full bg-white flex-shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

          </div>

          {/* Slide Footer Tagline & Slide Number 09 */}
          <div className="flex items-center justify-between text-xs sm:text-sm font-semibold tracking-wider text-slate-400 uppercase pt-6 mt-8 sm:mt-12 border-t border-slate-200/70">
            <span>NEXAAGEN | INTEGRATED FACILITY MANAGEMENT</span>
            <span className="text-brand-orange font-bold text-sm sm:text-base">09</span>
          </div>

        </div>
      </div>
    </section>
  );
}
