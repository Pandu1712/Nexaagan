import React from 'react';

/**
 * ServiceDeliveryFrameworkSlide
 * Exact visual implementation of presentation Slide 14:
 * "Service delivery framework - A structured operating cycle from site assessment through ongoing performance review."
 */
export default function ServiceDeliveryFrameworkSlide({ showSlideBorders = true }) {
  const frameworkSteps = [
    {
      step: "01",
      badgeColor: "bg-[#0066CC]",
      title: "ASSESS",
      description: "Site survey & scope"
    },
    {
      step: "02",
      badgeColor: "bg-[#00A896]",
      title: "PLAN",
      description: "Resources & SOPs"
    },
    {
      step: "03",
      badgeColor: "bg-[#F58220]",
      title: "MOBILISE",
      description: "Team & readiness"
    },
    {
      step: "04",
      badgeColor: "bg-[#5E50A1]",
      title: "DELIVER",
      description: "Daily operations"
    },
    {
      step: "05",
      badgeColor: "bg-[#2E9B63]",
      title: "REVIEW",
      description: "KPIs & improvement"
    }
  ];

  return (
    <section className="section-padding bg-transparent" id="service-delivery-framework-slide">
      <div className="container-custom">
        {/* Main Slide Card Container matching presentation frame */}
        <div className={`w-full bg-white/95 backdrop-blur-sm rounded-3xl sm:rounded-[36px] p-6 sm:p-10 lg:p-14 ${showSlideBorders ? 'border border-slate-200/80 shadow-xl' : ''}`}>
          
          {/* Top Teal Accent Bar from Slide */}
          <div className="w-full h-1.5 sm:h-2 bg-gradient-to-r from-[#00A896] via-[#00B4D8] to-[#009E96] mb-6 sm:mb-8 rounded-full" />

          {/* Slide Heading & Subtitle */}
          <div className="mb-8 sm:mb-12 text-left">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-heading font-extrabold text-[#0B1B3D] tracking-tight leading-tight">
              Service delivery framework
            </h2>
            <p className="text-sm sm:text-base lg:text-lg text-slate-500 font-normal mt-2 leading-relaxed">
              A structured operating cycle from site assessment through ongoing performance review.
            </p>
          </div>

          {/* 5 Framework Step Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8 sm:gap-6 lg:gap-5 items-stretch mt-12 sm:mt-16">
            {frameworkSteps.map((item, idx) => (
              <div
                key={idx}
                className="relative bg-white rounded-[28px] sm:rounded-[36px] pt-12 sm:pt-14 pb-8 sm:pb-10 px-4 sm:px-6 border border-slate-200/80 shadow-md hover:shadow-xl transition-all duration-300 flex flex-col items-center text-center justify-between min-h-[250px] sm:min-h-[280px] group"
              >
                {/* Top Floating Number Badge */}
                <div className={`absolute -top-7 sm:-top-8 left-1/2 -translate-x-1/2 w-14 h-14 sm:w-16 sm:h-16 ${item.badgeColor} rounded-2xl flex items-center justify-center text-white font-heading font-extrabold text-lg sm:text-xl shadow-lg border-2 border-white group-hover:scale-110 transition-transform duration-300`}>
                  {item.step}
                </div>

                {/* Step Title */}
                <div className="mt-4 sm:mt-6 w-full">
                  <h3 className="text-lg sm:text-xl font-heading font-extrabold text-[#0B1B3D] tracking-wide mb-2 sm:mb-3">
                    {item.title}
                  </h3>
                </div>

                {/* Step Description */}
                <div className="mb-2 sm:mb-4 w-full">
                  <p className="text-xs sm:text-sm text-slate-500 font-medium leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Notice Line below the cards */}
          <div className="mt-10 sm:mt-14 text-center px-4">
            <p className="text-sm sm:text-base font-heading font-bold text-[#0B1B3D] tracking-normal">
              Service levels, staffing, deliverables and reporting frequency will be finalised in the client-specific scope of work.
            </p>
          </div>

          {/* Slide Footer Tagline & Slide Number 14 */}
          <div className="flex items-center justify-between text-xs sm:text-sm font-semibold tracking-wider text-slate-400 uppercase pt-6 mt-8 sm:mt-12 border-t border-slate-200/70">
            <span>NEXAAGEN | INTEGRATED FACILITY MANAGEMENT</span>
            <span className="text-brand-orange font-bold text-sm sm:text-base">14</span>
          </div>

        </div>
      </div>
    </section>
  );
}
