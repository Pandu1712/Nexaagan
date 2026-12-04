import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { sectorServicesData } from '../../data/sectorServicesData';

export default function SectorServicesGrid() {
  return (
    <section className="w-full py-5 sm:py-7 bg-[#FBF7EC] overflow-hidden">
      <div className="container-custom">
        {/* Service Section Highlight Container (Soft Champagne Gold) */}
        <div className="w-full bg-[#F5E7C6]/85 rounded-3xl sm:rounded-[36px] lg:rounded-[44px] p-5 sm:p-8 lg:p-10 border border-[#E2C98A] shadow-sm">

          {/* Section Header */}
          <div className="max-w-3xl">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-heading font-bold text-brand-navy tracking-tight leading-tight">
              Sector specific services – where your mission becomes our mission
            </h2>
            <p className="text-slate-500 text-xs sm:text-sm lg:text-base mt-2 font-normal leading-relaxed">
              Find out more about our people, technology and ESG initiatives for your sector.
            </p>
          </div>

          {/* 3-Column Sector Cards Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 mt-5 sm:mt-6">
            {sectorServicesData.map((item) => (
              <Link
                key={item.id}
                to={item.link}
                className="group flex flex-col focus:outline-none bg-[#F4F2EE] rounded-2xl p-3.5 border border-[#E5E1D8] hover:shadow-md transition-all"
              >
                {/* Sector Image with Smooth Rounded Corners and Hover Zoom */}
                <div className="relative aspect-[16/10] rounded-2xl overflow-hidden mb-3.5 sm:mb-4 bg-slate-200 shadow-sm group-hover:shadow-md transition-shadow">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
                    loading="lazy"
                  />
                </div>

                {/* Title Row: Bold Heading + Circular Red-Orange Arrow Button */}
                <div className="flex items-center justify-between gap-3 mb-1.5">
                  <h3 className="font-heading font-bold text-slate-900 group-hover:text-brand-orange text-lg sm:text-[19px] transition-colors leading-snug">
                    {item.title}
                  </h3>
                  <div className="w-6 h-6 sm:w-7 sm:h-7 rounded-full bg-gradient-to-r from-[#FF5722] to-[#D8232A] text-white flex items-center justify-center flex-shrink-0 group-hover:scale-110 shadow-sm transition-transform duration-300">
                    <ArrowRight className="w-3.5 h-3.5" />
                  </div>
                </div>

                {/* Short Description */}
                <p className="text-slate-500 text-xs sm:text-sm leading-relaxed">
                  {item.description}
                </p>
              </Link>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}

