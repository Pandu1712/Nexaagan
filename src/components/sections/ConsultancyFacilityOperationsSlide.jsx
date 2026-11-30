import React from 'react';

/**
 * ConsultancyFacilityOperationsSlide
 * Exact visual implementation of presentation Slide 13:
 * "Consultancy & facility operations management - Helping clients define service scope, improve processes and manage facility performance."
 */
export default function ConsultancyFacilityOperationsSlide({ showSlideBorders = true }) {
  const servicePoints = [
    "Facility assessments and operational gap reviews",
    "Service-scope definition, manpower planning and deployment models",
    "Preparation and review of SOPs, checklists and maintenance calendars",
    "Vendor evaluation, coordination and service-performance reviews",
    "Budget planning support, consumable tracking and cost-control initiatives",
    "KPI design, reporting formats, escalation matrices and review meetings",
    "Project management support for facility setup, upgrades and transitions"
  ];

  const methodologySteps = [
    { label: "ASSESS", color: "text-[#00A3E0]" },
    { label: "PLAN", color: "text-[#2E7BB4]" },
    { label: "MANAGE", color: "text-[#00A896]" },
    { label: "OPTIMISE", color: "text-[#F58220]" }
  ];

  return (
    <section className="section-padding bg-transparent" id="consultancy-facility-operations-slide">
      <div className="container-custom">
        {/* Main Slide Card Container matching presentation frame */}
        <div className={`w-full bg-white/95 backdrop-blur-sm rounded-3xl sm:rounded-[36px] p-6 sm:p-10 lg:p-14 ${showSlideBorders ? 'border border-slate-200/80 shadow-xl' : ''}`}>
          
          {/* Top Orange Accent Bar from Slide */}
          <div className="w-full h-1.5 sm:h-2 bg-gradient-to-r from-[#F58220] via-[#FF8C00] to-[#E65100] mb-6 sm:mb-8 rounded-full" />

          {/* Slide Heading & Subtitle */}
          <div className="mb-8 sm:mb-12 text-left">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-heading font-extrabold text-[#0B1B3D] tracking-tight leading-tight">
              Consultancy &amp; facility operations management
            </h2>
            <p className="text-sm sm:text-base lg:text-lg text-slate-500 font-normal mt-2 leading-relaxed">
              Helping clients define service scope, improve processes and manage facility performance.
            </p>
          </div>

          {/* Grid Layout: 2 Columns */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-center">
            
            {/* Left Column: 7 Bullet Points */}
            <div className="lg:col-span-7 space-y-4 sm:space-y-5">
              <ul className="space-y-3.5 sm:space-y-4.5 text-sm sm:text-base lg:text-[17px] text-slate-700 leading-relaxed font-normal">
                {servicePoints.map((point, idx) => (
                  <li key={idx} className="flex items-start">
                    <span className="inline-block w-2.5 h-2.5 rounded-full bg-[#0B1B3D] mt-2 mr-3.5 flex-shrink-0" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Right Column: Dark Navy Card with ASSESS / PLAN / MANAGE / OPTIMISE */}
            <div className="lg:col-span-5 flex justify-center lg:justify-end">
              <div className="w-full max-w-[420px] bg-[#0B1B3D] rounded-[32px] sm:rounded-[44px] p-8 sm:p-12 shadow-2xl text-white flex flex-col justify-center items-center text-center min-h-[360px] sm:min-h-[420px] relative overflow-hidden group hover:shadow-cyan-950/40 transition-all duration-300">
                {/* Subtle ambient lighting */}
                <div className="absolute top-0 right-0 w-48 h-48 bg-[#00A3E0]/15 rounded-full blur-3xl pointer-events-none" />
                <div className="absolute -bottom-8 -left-8 w-40 h-40 bg-[#F58220]/15 rounded-full blur-2xl pointer-events-none" />

                <div className="relative z-10 w-full flex flex-col justify-center items-center space-y-7 sm:space-y-9 py-2">
                  {methodologySteps.map((step, sIdx) => (
                    <div 
                      key={sIdx}
                      className="transition-transform duration-300 hover:scale-105 cursor-default"
                    >
                      <span className={`block font-heading font-extrabold text-2xl sm:text-3xl lg:text-4xl tracking-wider ${step.color}`}>
                        {step.label}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

          </div>

          {/* Slide Footer Tagline & Slide Number 13 */}
          <div className="flex items-center justify-between text-xs sm:text-sm font-semibold tracking-wider text-slate-400 uppercase pt-6 mt-8 sm:mt-12 border-t border-slate-200/70">
            <span>NEXAAGEN | INTEGRATED FACILITY MANAGEMENT</span>
            <span className="text-brand-orange font-bold text-sm sm:text-base">13</span>
          </div>

        </div>
      </div>
    </section>
  );
}
