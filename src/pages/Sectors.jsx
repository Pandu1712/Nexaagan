import { indiaMetrics } from '../data/visionMetricsData';
import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Building2, CheckCircle2, ShieldCheck, Search, X } from 'lucide-react';
import { sectorsData } from '../data/sectorsData';
import Breadcrumbs from '../components/layout/Breadcrumbs';
import PageHero from '../components/layout/PageHero';
import SectionTitle from '../components/common/SectionTitle';
import MarketShiftSection from '../components/sections/MarketShiftSection';
import sectorCommercialImg from '../assets/hero/hero-slide-1.jpg';

export default function Sectors() {
  const [searchQuery, setSearchQuery] = useState('');

  const filteredSectors = useMemo(() => {
    if (!searchQuery.trim()) return sectorsData;
    const q = searchQuery.toLowerCase().trim();
    return sectorsData.filter((sec) => {
      const matchText = [
        sec.title,
        sec.shortTitle,
        sec.tagline,
        sec.overview,
        sec.id,
        ...(sec.keyBenefits || []),
        ...(sec.solutions ? sec.solutions.map(s => `${s.title} ${s.description}`) : [])
      ].join(' ').toLowerCase();
      return matchText.includes(q);
    });
  }, [searchQuery]);

  return (
    <div className="w-full flex flex-col flex-1">
      <Breadcrumbs items={[{ label: 'Our Sectors' }]} />

      {/* Signature Enterprise Hero with Premium Photography & Floating Card */}
      <PageHero
        badge="Specialized Industry Practices"
        badgeLinkText={`Explore ${sectorsData.length} sectors`}
        badgeLinkUrl="#sectors-grid"
        title="Tailored Facilities Management Across Mission-Critical Sectors"
        description="Our priority sectors are Pharma, Hospitals and Hotel Industry. Explore facility management and workforce support for each industry."
        image={sectorCommercialImg}
        imageAlt="Commercial facilities in India"
        stats={indiaMetrics}
        primaryCta={{
          text: "Consult Sector Specialists",
          url: "#contact-form",
          isAnchor: true
        }}
      />

      {/* Sectors Showcase Grid */}
      <section id="sectors-grid" className="section-padding bg-transparent">
        <div className="container-custom">
          <SectionTitle
            badge="Industries in India"
            title="Explore Our Core Sector Capabilities"
            subtitle="Select a sector below to explore tailored engineering solutions, specialized hygiene protocols, ESG roadmaps, and verified case studies."
            align="left"
          />

          {filteredSectors.length === 0 ? (
            <div className="text-center py-12 px-4 bg-slate-50 rounded-3xl border border-slate-100 mb-8">
              <p className="text-brand-navy font-semibold text-base mb-1">
                No sectors found matching "{searchQuery}"
              </p>
              <p className="text-xs text-slate-500 mb-4">
                Try searching for "Aviation", "Data Centres", "Hotel Industry", "Manufacturing", or "Healthcare".
              </p>
              <button
                onClick={() => setSearchQuery('')}
                className="text-xs bg-brand-orange text-white px-4 py-2 rounded-xl font-bold hover:bg-brand-orange-light transition-all shadow-sm"
              >
                Reset filter to view all {sectorsData.length} sectors
              </button>
            </div>
          ) : (
            <div className="space-y-6 sm:space-y-8">
              {filteredSectors.map((sector, idx) => {
                const isEven = idx % 2 === 0;
                return (
                  <div
                    key={sector.id}
                    className={`grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 lg:gap-10 items-center p-5 sm:p-8 lg:p-10 rounded-3xl bg-slate-50 border border-slate-100 hover:border-slate-200 hover:bg-slate-50/80 transition-all duration-300 ${isEven ? '' : 'lg:flex-row-reverse'
                      }`}
                  >
                    {/* Image Column */}
                    <div className={`lg:col-span-5 ${isEven ? 'order-1' : 'order-1 lg:order-2'}`}>
                      <div className="relative rounded-2xl overflow-hidden shadow-xl aspect-[16/11] group">
                        <img
                          src={sector.heroImage}
                          alt={sector.title}
                          className="w-full h-full object-cover card-img-zoom"
                          loading="lazy"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-brand-navy/60 via-transparent to-transparent" />
                        <div className="absolute top-4 left-4 bg-brand-orange text-white text-xs font-bold px-3 py-1 rounded-full">
                          {sector.shortTitle || sector.title}
                        </div>
                      </div>
                    </div>

                    {/* Content Column */}
                    <div className={`lg:col-span-7 space-y-5 ${isEven ? 'order-2' : 'order-2 lg:order-1'}`}>
                      <h3 className="text-xl sm:text-2xl font-heading font-bold text-brand-navy">
                        {sector.title}
                      </h3>
                      <p className="text-slate-600 text-base leading-relaxed">
                        {sector.overview}
                      </p>


                      <div className="pt-2 flex flex-wrap gap-4">
                        <Link
                          to={`/sectors/${sector.id}`}
                          className="btn-gradient text-sm py-3 px-6"
                        >
                          <span>View Sector Detail & Solutions</span>
                          <ArrowRight className="w-4 h-4 ml-2" />
                        </Link>
                        <a
                          href="#contact-form"
                          className="btn-outline text-sm py-3 px-6"
                        >
                          Request Consultation
                        </a>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </section>

      {/* India IFM Market Outlook */}
      <MarketShiftSection />

    </div>
  );
}

