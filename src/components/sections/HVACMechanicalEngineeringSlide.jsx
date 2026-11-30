import React from 'react';

/**
 * HVACMechanicalEngineeringSlide
 * Exact visual implementation of presentation Slide 11:
 * "HVAC, electrical, mechanical & engineering services - Maintaining building systems and coordinating engineering works through planned execution."
 */
export default function HVACMechanicalEngineeringSlide({ showSlideBorders = true }) {
  const servicePoints = [
    "HVAC operation, inspection, filter maintenance and service coordination",
    "Electrical panels, lighting, power distribution and backup-system upkeep",
    "Mechanical systems, pumps, motors and associated equipment maintenance",
    "Plumbing, drainage and water-system maintenance",
    "Preventive and corrective maintenance planning",
    "Engineering assessments, refurbishment coordination and facility improvement projects",
    "Project planning, contractor coordination, progress monitoring and handover support"
  ];

  const methodologySteps = [
    { label: "PLAN", color: "text-[#0066CC]" },
    { label: "EXECUTE", color: "text-[#00A896]" },
    { label: "VERIFY", color: "text-[#F58220]" },
    { label: "IMPROVE", color: "text-[#5E50A1]" }
  ];

  return (
    <section className="section-padding bg-transparent" id="hvac-mechanical-engineering-slide">
      <div className="container-custom">
        {/* Main Slide Card Container matching presentation frame */}
        <div className={`w-full bg-white/95 backdrop-blur-sm rounded-3xl sm:rounded-[36px] p-6 sm:p-10 lg:p-14 ${showSlideBorders ? 'border border-slate-200/80 shadow-xl' : ''}`}>
          
          {/* Top Teal / Cyan Accent Bar from Slide */}
          <div className="w-full h-1.5 sm:h-2 bg-gradient-to-r from-[#00A896] via-[#00B4D8] to-[#009E96] mb-6 sm:mb-8 rounded-full" />

          {/* Slide Heading & Subtitle */}
          <div className="mb-8 sm:mb-12 text-left">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-heading font-extrabold text-[#0B1B3D] tracking-tight leading-tight">
              HVAC, electrical, mechanical &amp; engineering services
            </h2>
            <p className="text-sm sm:text-base lg:text-lg text-slate-500 font-normal mt-2 leading-relaxed">
              Maintaining building systems and coordinating engineering works through planned execution.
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

            {/* Right Column: Soft Ice-Blue Card with PLAN / EXECUTE / VERIFY / IMPROVE */}
            <div className="lg:col-span-5 flex justify-center lg:justify-end">
              <div className="w-full max-w-[420px] bg-[#EAF2F8] rounded-[32px] sm:rounded-[44px] p-8 sm:p-12 shadow-md border border-blue-100/60 flex flex-col justify-center items-center text-center min-h-[360px] sm:min-h-[420px] relative overflow-hidden group hover:shadow-lg transition-all duration-300">
                {/* Subtle light ambient glow */}
                <div className="absolute top-0 right-0 w-48 h-48 bg-white/60 rounded-full blur-2xl pointer-events-none" />
                <div className="absolute -bottom-8 -left-8 w-40 h-40 bg-teal-100/30 rounded-full blur-2xl pointer-events-none" />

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

          {/* Slide Footer Tagline & Slide Number 11 */}
          <div className="flex items-center justify-between text-xs sm:text-sm font-semibold tracking-wider text-slate-400 uppercase pt-6 mt-8 sm:mt-12 border-t border-slate-200/70">
            <span>NEXAAGEN | INTEGRATED FACILITY MANAGEMENT</span>
            <span className="text-brand-orange font-bold text-sm sm:text-base">11</span>
          </div>

        </div>
      </div>
    </section>
  );
}
