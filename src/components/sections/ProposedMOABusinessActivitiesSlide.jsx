import React from 'react';
import { Link } from 'react-router-dom';

/**
 * ProposedMOABusinessActivitiesSlide
 * Exact visual implementation of presentation Slide 04:
 * "Proposed MOA business activities - Core business objects proposed for the company's Memorandum of Association."
 */
export default function ProposedMOABusinessActivitiesSlide({ showSlideBorders = true }) {
  const moaActivities = [
    {
      num: "01",
      title: "Integrated Facility Management Services",
      color: "bg-[#0066CC]",
      link: "/services/facilities-management"
    },
    {
      num: "02",
      title: "Pharmaceutical Facility Management",
      color: "bg-[#009E96]",
      link: "/sectors/healthcare"
    },
    {
      num: "03",
      title: "Hospital Facility Management",
      color: "bg-[#F58220]",
      link: "/sectors/healthcare"
    },
    {
      num: "04",
      title: "Hotel Facility Management",
      color: "bg-[#5E50A1]",
      link: "/sectors/hospitality"
    },
    {
      num: "05",
      title: "Industrial and Commercial Facility Management",
      color: "bg-[#2E9B63]",
      link: "/sectors/manufacturing"
    },
    {
      num: "06",
      title: "Housekeeping and Technical Maintenance",
      color: "bg-[#29B6F6]",
      link: "/services/cleaning"
    },
    {
      num: "07",
      title: "HVAC, Electrical and Mechanical Maintenance",
      color: "bg-[#0066CC]",
      link: "/services/hard-services"
    },
    {
      num: "08",
      title: "Engineering Services and Project Management",
      color: "bg-[#009E96]",
      link: "/services/hard-services"
    },
    {
      num: "09",
      title: "Cleaning, Sanitisation and Hygiene Services",
      color: "bg-[#F58220]",
      link: "/services/cleaning"
    },
    {
      num: "10",
      title: "Consultancy and Facility Operations Management",
      color: "bg-[#5E50A1]",
      link: "/services/facilities-management"
    }
  ];

  return (
    <section className="section-padding bg-transparent" id="moa-business-activities">
      <div className="container-custom">
        {/* Main Slide Container with clean borders & elevation */}
        <div className={`w-full bg-white/95 backdrop-blur-sm rounded-3xl sm:rounded-[36px] p-6 sm:p-10 lg:p-14 ${showSlideBorders ? 'border border-slate-200/80 shadow-xl' : ''}`}>
          
          {/* Top Orange Accent Bar from Slide */}
          <div className="w-full h-1.5 sm:h-2 bg-gradient-to-r from-[#F58220] via-[#FF5722] to-[#D8232A] mb-6 sm:mb-8 rounded-full" />

          {/* Slide Heading & Subtitle */}
          <div className="mb-8 sm:mb-12 text-left">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-heading font-extrabold text-[#0B1B3D] tracking-tight leading-tight">
              Proposed MOA business activities
            </h2>
            <p className="text-sm sm:text-base lg:text-lg text-slate-500 font-normal mt-2 leading-relaxed">
              Core business objects proposed for the company’s Memorandum of Association.
            </p>
          </div>

          {/* 10 Numbered Activities: 2 Columns × 5 Rows */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 lg:gap-x-16 gap-y-6 sm:gap-y-8">
            {moaActivities.map((act) => (
              <Link
                key={act.num}
                to={act.link}
                className="flex items-center space-x-4 sm:space-x-5 group p-2.5 sm:p-3 -m-2.5 sm:-m-3 rounded-2xl hover:bg-slate-50/80 transition-all duration-200"
              >
                {/* Number Badge with drop shadow */}
                <div
                  className={`w-12 h-12 sm:w-14 sm:h-14 rounded-2xl ${act.color} text-white font-heading font-extrabold text-sm sm:text-base flex items-center justify-center shadow-md shadow-black/15 group-hover:scale-105 group-hover:shadow-lg transition-all duration-300 flex-shrink-0`}
                >
                  {act.num}
                </div>

                {/* Activity Title */}
                <h3 className="text-sm sm:text-base lg:text-[17px] font-heading font-bold text-[#0B1B3D] tracking-tight leading-snug group-hover:text-brand-orange transition-colors">
                  {act.title}
                </h3>
              </Link>
            ))}
          </div>

          {/* Slide Footer Tagline & Slide Number 04 */}
          <div className="flex items-center justify-between text-xs sm:text-sm font-semibold tracking-wider text-slate-400 uppercase pt-6 mt-8 sm:mt-12 border-t border-slate-200/70">
            <span>NEXAAGEN | INTEGRATED FACILITY MANAGEMENT</span>
            <span className="text-brand-orange font-bold text-sm sm:text-base">04</span>
          </div>

        </div>
      </div>
    </section>
  );
}
