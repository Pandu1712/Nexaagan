import React from 'react';
import { Link } from 'react-router-dom';
import { BrandWordmark } from '../common/BrandWordmark';
import { ArrowRight } from 'lucide-react';
import { servicesData } from '../../data/servicesData';

export default function HomeServicesShowcase() {
  return (
    <section
      className="w-full py-6 sm:py-8 bg-white overflow-hidden"
      aria-label="Our Services"
    >
      <div className="container-custom">
        <div className="bg-[#FAF5EB] rounded-3xl border border-[#E8DCC4]/80 p-6 sm:p-8 lg:p-10 shadow-[0_8px_30px_-10px_rgba(36,0,70,0.08)]">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Left Intro Column */}
            <div className="lg:col-span-4 space-y-4">
              <div className="flex items-center gap-2.5">
                <span className="h-px w-6 bg-[#D4AF37]" />
                <span className="text-[11px] font-bold uppercase tracking-widest text-[#3B0764]">
                  OUR SERVICES
                </span>
              </div>

              <h2 className="text-2xl sm:text-3xl font-heading font-extrabold text-[#3B0764] tracking-tight leading-tight">
                End-to-End Workforce &amp; Facility Support Services
              </h2>

              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed text-left">
                Explore <BrandWordmark /> services across India, from daily housekeeping to building maintenance and project management.
              </p>

              <div className="pt-1">
                <Link
                  to="/services"
                  className="inline-flex items-center justify-center px-5 py-2.5 rounded-full border border-[#D4AF37] bg-white hover:bg-[#3B0764] text-[#3B0764] hover:text-white font-bold text-xs sm:text-sm shadow-sm transition-all duration-200"
                >
                  <span>View All Services</span>
                  <ArrowRight className="w-4 h-4 ml-1.5" />
                </Link>
              </div>
            </div>

            {/* Service directory */}
            <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {servicesData.map((svc) => {
                return (
                  <Link
                    key={svc.id}
                    to={'/services/' + svc.id}
                    className="flex items-center gap-3 p-3.5 rounded-2xl bg-white/90 hover:bg-white border border-slate-200/70 hover:border-[#D4AF37] shadow-sm hover:shadow-md transition-all duration-200 group"
                  >
                    <img src={svc.heroImage} alt="" loading="lazy" className="h-14 w-16 shrink-0 rounded-xl object-cover" />
                    <span className="text-xs sm:text-[13px] font-bold text-[#1E1B4B] group-hover:text-[#3B0764] leading-snug">
                      {svc.title}
                    </span>
                  </Link>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
