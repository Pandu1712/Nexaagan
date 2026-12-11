import React from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Factory,
  HeartPulse,
  Plane,
  Building2,
  GraduationCap,
  ShoppingBag,
  Utensils,
  Server,
} from 'lucide-react';

import manufacturingImg from '../../assets/sectors/sector-manufacturing.jpg';
import healthcareImg from '../../assets/hero/hero-healthcare-active.jpg';
import aviationImg from '../../assets/news/aviation-global-services.jpg';
import commercialImg from '../../assets/sectors/sector-commercial.jpg';
import educationImg from '../../assets/sectors/sector-education.jpg';
import retailImg from '../../assets/hero/hero-retail-active.jpg';
import hospitalityImg from '../../assets/hero/hero-hotel-active.jpg';
import dataCentresImg from '../../assets/sectors/sector-data-centres.jpg';

const sectorCards = [
  { id: 'manufacturing', title: 'Manufacturing', image: manufacturingImg, icon: Factory },
  { id: 'healthcare', title: 'Healthcare', image: healthcareImg, icon: HeartPulse },
  { id: 'aviation', title: 'Aviation', image: aviationImg, icon: Plane },
  { id: 'commercial', title: 'Commercial', image: commercialImg, icon: Building2 },
  { id: 'education', title: 'Education', image: educationImg, icon: GraduationCap },
  { id: 'retail', title: 'Retail', image: retailImg, icon: ShoppingBag },
  { id: 'hospitality', title: 'Hospitality', image: hospitalityImg, icon: Utensils },
  { id: 'data-centres', title: 'Data Centres', image: dataCentresImg, icon: Server },
];

export default function HomeSectorsStrip() {
  return (
    <section
      className="w-full py-10 sm:py-12 bg-white overflow-hidden"
      aria-label="Industries We Support"
    >
      <div className="container-custom">
        {/* Header Row */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-6 sm:mb-8">
          <div className="space-y-1.5">
            <div className="flex items-center gap-2.5">
              <span className="h-px w-6 bg-[#D4AF37]" />
              <span className="text-[11px] font-bold uppercase tracking-widest text-[#3B0764]">
                OUR SECTORS
              </span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-heading font-bold text-[#1E1B4B] tracking-tight">
              Industries We Support
            </h2>
          </div>

          <Link
            to="/sectors"
            className="inline-flex items-center text-xs sm:text-sm font-bold text-[#3B0764] hover:text-brand-orange transition-colors self-start sm:self-auto"
          >
            <span>View All Sectors</span>
            <ArrowRight className="w-4 h-4 ml-1" />
          </Link>
        </div>

        {/* 8-Card Single Row Strip on Desktop */}
        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-3 sm:gap-3.5">
          {sectorCards.map((sector) => {
            const Icon = sector.icon;
            return (
              <Link
                key={sector.id}
                to={`/sectors/${sector.id}`}
                className="group relative rounded-2xl overflow-hidden aspect-[4/5] shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-1 bg-[#1E1B4B]"
              >
                <img
                  src={sector.image}
                  alt={sector.title}
                  loading="lazy"
                  className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0A1633]/90 via-[#0A1633]/25 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-3 flex flex-col items-center text-center gap-1.5">
                  <div className="w-7 h-7 rounded-lg bg-white/15 backdrop-blur-sm border border-white/25 text-white flex items-center justify-center group-hover:bg-[#D4AF37] group-hover:text-[#240046] transition-colors">
                    <Icon className="w-3.5 h-3.5" />
                  </div>
                  <span className="text-xs font-bold text-white leading-tight">
                    {sector.title}
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
