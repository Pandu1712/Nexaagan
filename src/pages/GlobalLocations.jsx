import React, { useState, useMemo } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { 
  MapPin, 
  Phone, 
  Globe, 
  ExternalLink, 
  Search, 
  Copy, 
  Check, 
  ArrowRight, 
  Building2, 
  Mail,
  Navigation,
  Globe2,
  Sparkles
} from 'lucide-react';
import Breadcrumbs from '../components/layout/Breadcrumbs';
import locationsHeroImg from '../assets/sectors/sector-commercial.jpg';

export default function GlobalLocations() {
  const location = useLocation();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedRegion, setSelectedRegion] = useState('All');
  const [copiedId, setCopiedId] = useState(null);

  // Dynamic breadcrumb
  const isFromAbout = location.pathname.startsWith('/about') || true;
  const breadcrumbItems = isFromAbout
    ? [
        { label: 'About Us', link: '/about' },
        { label: 'Global Locations' }
      ]
    : [
        { label: 'Home', link: '/' },
        { label: 'Global Locations' }
      ];

  const regions = ['All', 'Asia Pacific', 'Middle East', 'UK & Europe'];

  // Registered Indian Location
  const globalLocations = [
    {
      id: 'india',
      country: 'India',
      flag: '🇮🇳',
      region: 'Asia Pacific',
      address: '#411, Flat No:201, Shree Nivasam, Mathrusri Nagar, Near Miyapur Metro Station, Miyapur, Hyderabad, 500 049, India',
      phone: '+91 99 88 33 1575',
      displayUrl: 'nexaagen.com/in/',
      webLink: '/india-office-locations',
      hasSubBranches: true,
      subBranchesCount: 14,
      subBranchesLink: '/india-office-locations'
    }
  ];

  // Filtered locations
  const filteredLocations = useMemo(() => {
    return globalLocations.filter((item) => {
      const matchesSearch = 
        item.country.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.address.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.phone.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.displayUrl.toLowerCase().includes(searchQuery.toLowerCase());
      
      const matchesRegion = selectedRegion === 'All' || item.region === selectedRegion;

      return matchesSearch && matchesRegion;
    });
  }, [searchQuery, selectedRegion]);

  const handleCopy = (id, text) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <div className="w-full flex flex-col flex-1 bg-transparent text-slate-900 font-sans overflow-hidden">
      {/* Dynamic Breadcrumbs */}
      <Breadcrumbs items={breadcrumbItems} />

      {/* ========================================================================= */}
      {/* SECTION 1: HERO - LOCATIONS                                               */}
      {/* ========================================================================= */}
      <section className="py-2 sm:py-3 container-custom">
        <div className="relative rounded-2xl sm:rounded-3xl overflow-hidden min-h-[240px] sm:min-h-[280px] flex items-center p-4 sm:p-6 shadow-lg bg-[#3B0764]">
          <div className="absolute inset-0 z-0">
            <img
              src={locationsHeroImg}
              alt="NEXAAGEN Office Locations across India"
              className="w-full h-full object-cover object-center"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#240046]/80 via-[#3B0764]/45 to-transparent" />
          </div>

          <div className="relative z-10 bg-white/95 backdrop-blur-md rounded-2xl p-5 sm:p-6 max-w-lg shadow-xl space-y-2.5 text-left">
            <span className="inline-flex items-center px-3 py-0.5 rounded-full text-[11px] font-bold uppercase tracking-wider bg-[#F5E7C6] text-[#3B0764]">
              India Network
            </span>
            <h1 className="text-xl sm:text-2xl lg:text-3xl font-heading font-extrabold text-[#3B0764] tracking-tight leading-tight">
              India Office Locations
            </h1>
            <p className="text-xs sm:text-sm text-[#4C2A69] leading-relaxed font-normal">
              We deliver integrated facilities management and technical engineering from our Hyderabad headquarters and regional hubs across India.
            </p>
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* SECTION 2: SEARCH & FILTER CONTROLS                                       */}
      {/* ========================================================================= */}
      <section className="py-2 sm:py-3 container-custom">
        <div className="flex flex-col md:flex-row items-center justify-between gap-3 pb-3 sm:pb-4 border-b border-slate-100">
          {/* Region Tabs */}
          <div className="flex items-center flex-wrap gap-2 w-full md:w-auto">
            {regions.map((region) => (
              <button
                key={region}
                type="button"
                onClick={() => setSelectedRegion(region)}
                className={`px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-semibold transition-all duration-200 cursor-pointer ${
                  selectedRegion === region
                    ? 'bg-[#FF5722] text-white shadow-md shadow-orange-500/20'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200/80 hover:text-slate-900'
                }`}
              >
                {region}
                {region === 'All' && ` (${globalLocations.length})`}
              </button>
            ))}
          </div>

          {/* Search Input */}
          <div className="relative w-full md:w-72">
            <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search country or city..."
              className="w-full pl-9 pr-4 py-1.5 bg-slate-50 border border-slate-200/80 rounded-full text-xs sm:text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#FF5722] focus:bg-white transition-all"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-slate-400 hover:text-slate-600"
              >
                ✕
              </button>
            )}
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* SECTION 3: 13 GLOBAL LOCATION CARDS (Screenshots 2, 3, 4)                  */}
      {/* ========================================================================= */}
      <section className="py-3 sm:py-5 container-custom">
        {filteredLocations.length === 0 ? (
          <div className="text-center py-10 space-y-3">
            <Globe2 className="w-10 h-10 text-slate-300 mx-auto" />
            <h3 className="text-base font-heading font-bold text-slate-800">
              No global locations found
            </h3>
            <p className="text-xs sm:text-sm text-slate-500 max-w-md mx-auto">
              We couldn't find any location matching "{searchQuery}". Try searching for another country, city, or clearing filters.
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                setSelectedRegion('All');
              }}
              className="px-5 py-2 rounded-full bg-[#FF5722] text-white text-xs font-bold uppercase tracking-wider hover:bg-[#D8232A] transition-colors"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
            {filteredLocations.map((item) => (
              <div
                key={item.id}
                className="bg-[#FFF9F6] border border-orange-100/80 rounded-3xl p-5 sm:p-6 shadow-[0_2px_12px_rgba(255,87,34,0.03)] hover:shadow-lg hover:border-orange-200 transition-all duration-300 flex flex-col justify-between group relative"
              >
                {/* Card Top: Flag + Country Name + External Link */}
                <div className="space-y-5">
                  <div className="flex items-center justify-between pb-3 border-b border-orange-100/60">
                    <div className="flex items-center space-x-2.5">
                      <span className="text-2xl" role="img" aria-label={item.country}>
                        {item.flag}
                      </span>
                      <h3 className="text-base sm:text-lg font-heading font-bold text-brand-navy">
                        {item.country}
                      </h3>
                    </div>

                    <Link
                      to={item.webLink}
                      className="text-[#FF5722] hover:text-[#D8232A] transition-colors p-1 rounded-lg hover:bg-orange-100/50"
                      title={`Visit ${item.country} page`}
                    >
                      <ExternalLink className="w-4 h-4" />
                    </Link>
                  </div>

                  {/* Location Address */}
                  <div className="space-y-1.5">
                    <div className="flex items-center space-x-1.5 text-xs font-semibold text-[#FF5722]">
                      <MapPin className="w-3.5 h-3.5" />
                      <span>Location</span>
                    </div>
                    <p className="text-xs sm:text-[13px] text-slate-600 leading-relaxed pl-5">
                      {item.address}
                    </p>
                  </div>

                  {/* Contact Number */}
                  {item.phone && (
                    <div className="space-y-1.5 pt-1">
                      <div className="flex items-center space-x-1.5 text-xs font-semibold text-[#FF5722]">
                        <Phone className="w-3.5 h-3.5" />
                        <span>Contact</span>
                      </div>
                      <div className="pl-5">
                        <a
                          href={`tel:${item.phone.replace(/\s+/g, '')}`}
                          className="text-xs sm:text-[13px] text-slate-700 hover:text-[#FF5722] font-medium transition-colors"
                        >
                          Tel: {item.phone}
                        </a>
                      </div>
                    </div>
                  )}

                  {/* URL */}
                  {item.displayUrl && (
                    <div className="space-y-1.5 pt-1">
                      <div className="flex items-center space-x-1.5 text-xs font-semibold text-[#FF5722]">
                        <Globe className="w-3.5 h-3.5" />
                        <span>URL</span>
                      </div>
                      <div className="pl-5">
                        <Link
                          to={item.webLink}
                          className="text-xs sm:text-[13px] text-slate-600 hover:text-[#FF5722] transition-colors"
                        >
                          {item.displayUrl}
                        </Link>
                      </div>
                    </div>
                  )}
                </div>

                {/* Card Action Footer */}
                <div className="pt-5 mt-5 border-t border-orange-100/60 flex items-center justify-between">
                  {item.hasSubBranches ? (
                    <Link
                      to={item.subBranchesLink}
                      className="inline-flex items-center space-x-1 text-xs font-bold text-[#FF5722] hover:text-[#D8232A] transition-colors group/sub"
                    >
                      <span>Explore all {item.subBranchesCount} India branches</span>
                      <ArrowRight className="w-3.5 h-3.5 group-hover/sub:translate-x-0.5 transition-transform" />
                    </Link>
                  ) : (
                    <button
                      type="button"
                      onClick={() => handleCopy(item.id, `${item.country}\n${item.address}\nTel: ${item.phone}`)}
                      className="inline-flex items-center space-x-1 text-xs font-medium text-slate-500 hover:text-slate-800 transition-colors cursor-pointer"
                    >
                      {copiedId === item.id ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-emerald-600" />
                          <span className="text-emerald-600 font-semibold">Details Copied!</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" />
                          <span>Copy Info</span>
                        </>
                      )}
                    </button>
                  )}

                  <Link
                    to="/contact"
                    className="inline-flex items-center space-x-1 text-xs font-bold text-[#FF5722] hover:underline"
                  >
                    <span>Connect</span>
                    <ArrowRight className="w-3 h-3" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* ========================================================================= */}
      {/* SECTION 4: INDIA SPECIFIC BANNER                                          */}
      {/* ========================================================================= */}
      <section className="py-3 sm:py-4 container-custom">
        <div className="bg-gradient-to-r from-orange-50 to-amber-50 rounded-3xl p-6 sm:p-8 border border-orange-200/70 flex flex-col md:flex-row items-center justify-between gap-4 sm:gap-6 shadow-sm">
          <div className="space-y-1.5 text-center md:text-left">
            <span className="text-xs font-bold uppercase tracking-wider text-[#FF5722]">
              Nationwide India Presence
            </span>
            <h3 className="text-lg sm:text-2xl font-heading font-bold text-slate-900">
              Looking for our India Office Locations?
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 max-w-2xl leading-relaxed">
              We operate across 14 full-service hubs in Maharashtra, Gujarat, Karnataka, Tamil Nadu, Kerala, Goa, Telangana, Madhya Pradesh, West Bengal, Delhi NCR, and Punjab.
            </p>
          </div>

          <Link
            to="/india-office-locations"
            className="flex-shrink-0 inline-flex items-center space-x-2 px-6 py-2.5 rounded-full font-heading font-bold text-xs uppercase tracking-wider text-white bg-gradient-to-r from-[#FF5722] to-[#D8232A] hover:shadow-lg hover:shadow-orange-500/25 transition-all duration-300"
          >
            <span>View 14 India Locations</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* SECTION 5: CONNECT WITH YOUR NEXAAGEN TEAM BANNER (Navy)                  */}
      {/* ========================================================================= */}
      <section className="py-3 sm:py-5 container-custom">
        <div className="relative rounded-[28px] sm:rounded-[36px] overflow-hidden bg-[#0A192F] text-white p-6 sm:p-8 lg:p-10 text-center shadow-xl">
          {/* Subtle dotted matrix globe aesthetic */}
          <div 
            className="absolute inset-0 opacity-15 pointer-events-none"
            style={{
              backgroundImage: 'radial-gradient(#FFFFFF 1.2px, transparent 1.2px)',
              backgroundSize: '24px 24px'
            }}
          />

          <div className="relative z-10 max-w-3xl mx-auto space-y-4">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-heading font-bold text-white tracking-tight leading-tight">
              Connect with your NEXAAGEN team
            </h2>

            <p className="text-xs sm:text-sm lg:text-base text-slate-200 leading-relaxed font-normal max-w-2xl mx-auto text-justify-center">
              We're ready to deliver the best experiences, productivity, practices, resilience and outcomes and we look forward to connecting with you and your team worldwide.
            </p>

            <div className="pt-1">
              <Link
                to="/contact"
                className="inline-flex items-center px-8 py-2.5 rounded-full font-heading font-bold text-xs uppercase tracking-wider text-white bg-gradient-to-r from-[#FF5722] to-[#D8232A] hover:shadow-lg hover:shadow-orange-500/25 transition-all duration-300 group"
              >
                <span>Contact Us</span>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

