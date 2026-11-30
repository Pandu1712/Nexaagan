import React from 'react';

/**
 * PeopleSafetyServiceQualitySlide
 * Exact visual implementation of presentation Slide 15:
 * "People, safety & service quality - Consistent service depends on capable teams, safe work practices and active supervision."
 */
export default function PeopleSafetyServiceQualitySlide({ showSlideBorders = true }) {
  const pillars = [
    {
      title: "PEOPLE & TRAINING",
      stripeColor: "bg-[#0066CC]",
      points: [
        "Role-based deployment",
        "Site induction and orientation",
        "Task-specific training",
        "Supervisor oversight"
      ]
    },
    {
      title: "SAFETY & COMPLIANCE",
      stripeColor: "bg-[#F58220]",
      points: [
        "Risk awareness and safe work methods",
        "PPE as applicable",
        "Incident escalation",
        "Client-site rules and permits"
      ]
    },
    {
      title: "QUALITY & REPORTING",
      stripeColor: "bg-[#2E9B63]",
      points: [
        "Daily checklists and inspections",
        "Complaint tracking and closure",
        "Maintenance records",
        "Corrective-action follow-up"
      ]
    }
  ];

  return (
    <section className="section-padding bg-transparent" id="people-safety-service-quality-slide">
      <div className="container-custom">
        {/* Main Slide Card Container matching presentation frame */}
        <div className={`w-full bg-white/95 backdrop-blur-sm rounded-3xl sm:rounded-[36px] p-6 sm:p-10 lg:p-14 ${showSlideBorders ? 'border border-slate-200/80 shadow-xl' : ''}`}>
          
          {/* Top Purple Accent Bar from Slide */}
          <div className="w-full h-1.5 sm:h-2 bg-gradient-to-r from-[#5E50A1] via-[#7B68EE] to-[#483D8B] mb-6 sm:mb-8 rounded-full" />

          {/* Slide Heading & Subtitle */}
          <div className="mb-8 sm:mb-12 text-left">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-heading font-extrabold text-[#0B1B3D] tracking-tight leading-tight">
              People, safety &amp; service quality
            </h2>
            <p className="text-sm sm:text-base lg:text-lg text-slate-500 font-normal mt-2 leading-relaxed">
              Consistent service depends on capable teams, safe work practices and active supervision.
            </p>
          </div>

          {/* Grid Layout: 3 Distinct Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 items-stretch">
            {pillars.map((pillar, idx) => (
              <div
                key={idx}
                className="relative bg-white rounded-[28px] sm:rounded-[36px] p-7 sm:p-9 pl-9 sm:pl-11 border border-slate-200/80 shadow-md hover:shadow-xl transition-all duration-300 flex flex-col justify-start min-h-[300px] sm:min-h-[340px] group"
              >
                {/* Left Colored Accent Stripe */}
                <div className={`absolute left-0 top-6 bottom-6 w-2 sm:w-2.5 ${pillar.stripeColor} rounded-r-full group-hover:w-3 transition-all duration-300`} />

                {/* Card Title */}
                <h3 className="text-lg sm:text-xl font-heading font-extrabold uppercase tracking-wider text-[#0B1B3D] mb-6">
                  {pillar.title}
                </h3>

                {/* Card Points */}
                <div className="space-y-3 sm:space-y-3.5 text-sm sm:text-base text-slate-600 font-normal leading-relaxed">
                  {pillar.points.map((pt, pIdx) => (
                    <div key={pIdx}>
                      {pt}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* Slide Footer Tagline & Slide Number 15 */}
          <div className="flex items-center justify-between text-xs sm:text-sm font-semibold tracking-wider text-slate-400 uppercase pt-6 mt-8 sm:mt-12 border-t border-slate-200/70">
            <span>NEXAAGEN | INTEGRATED FACILITY MANAGEMENT</span>
            <span className="text-brand-orange font-bold text-sm sm:text-base">15</span>
          </div>

        </div>
      </div>
    </section>
  );
}
