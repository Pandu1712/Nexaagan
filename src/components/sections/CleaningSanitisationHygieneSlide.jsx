import React from 'react';

/**
 * CleaningSanitisationHygieneSlide
 * Exact visual implementation of presentation Slide 12:
 * "Cleaning, sanitisation & hygiene services - Structured cleaning programmes designed around facility type, traffic and client standards."
 */
export default function CleaningSanitisationHygieneSlide({ showSlideBorders = true }) {
  const cards = [
    {
      title: "ROUTINE CLEANING",
      color: "bg-[#0066CC]",
      description: "Floors, surfaces, workstations and common areas"
    },
    {
      title: "DEEP CLEANING",
      color: "bg-[#00A896]",
      description: "Periodic intensive cleaning of selected spaces"
    },
    {
      title: "WASHROOM HYGIENE",
      color: "bg-[#F58220]",
      description: "Cleaning, replenishment and hygiene inspections"
    },
    {
      title: "SANITISATION",
      color: "bg-[#2E9B63]",
      description: "Scheduled sanitisation and disinfection support"
    },
    {
      title: "WASTE COORDINATION",
      color: "bg-[#5E50A1]",
      description: "Collection-point upkeep and segregation support"
    },
    {
      title: "SPECIALISED CLEANING",
      color: "bg-[#00A3E0]",
      description: "Glass, façade, floor-care and other agreed tasks"
    }
  ];

  return (
    <section className="section-padding bg-transparent" id="cleaning-sanitisation-hygiene-slide">
      <div className="container-custom">
        {/* Main Slide Card Container matching presentation frame */}
        <div className={`w-full bg-white/95 backdrop-blur-sm rounded-3xl sm:rounded-[36px] p-6 sm:p-10 lg:p-14 ${showSlideBorders ? 'border border-slate-200/80 shadow-xl' : ''}`}>
          
          {/* Top Blue Accent Bar from Slide */}
          <div className="w-full h-1.5 sm:h-2 bg-gradient-to-r from-[#0066CC] via-[#0052A3] to-[#0B1B3D] mb-6 sm:mb-8 rounded-full" />

          {/* Slide Heading & Subtitle */}
          <div className="mb-8 sm:mb-12 text-left">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-heading font-extrabold text-[#0B1B3D] tracking-tight leading-tight">
              Cleaning, sanitisation &amp; hygiene services
            </h2>
            <p className="text-sm sm:text-base lg:text-lg text-slate-500 font-normal mt-2 leading-relaxed">
              Structured cleaning programmes designed around facility type, traffic and client standards.
            </p>
          </div>

          {/* 6 Cards: 2 Rows × 3 Columns Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 items-stretch">
            {cards.map((card, idx) => (
              <div
                key={idx}
                className="relative bg-white rounded-[28px] sm:rounded-[36px] p-6 sm:p-8 pl-8 sm:pl-10 border border-slate-200/80 shadow-md hover:shadow-xl transition-all duration-300 flex flex-col justify-start min-h-[170px] sm:min-h-[190px] group"
              >
                {/* Left Colored Accent Stripe */}
                <div className={`absolute left-0 top-6 bottom-6 w-2 sm:w-2.5 ${card.color} rounded-r-full group-hover:w-3 transition-all duration-300`} />

                {/* Card Title */}
                <h3 className="text-base sm:text-lg font-heading font-extrabold uppercase tracking-wider text-[#0B1B3D] mb-3">
                  {card.title}
                </h3>

                {/* Card Description */}
                <p className="text-sm sm:text-base text-slate-600 font-normal leading-relaxed">
                  {card.description}
                </p>
              </div>
            ))}
          </div>

          {/* Slide Footer Tagline & Slide Number 12 */}
          <div className="flex items-center justify-between text-xs sm:text-sm font-semibold tracking-wider text-slate-400 uppercase pt-6 mt-8 sm:mt-12 border-t border-slate-200/70">
            <span>NEXAAGEN | INTEGRATED FACILITY MANAGEMENT</span>
            <span className="text-brand-orange font-bold text-sm sm:text-base">12</span>
          </div>

        </div>
      </div>
    </section>
  );
}
