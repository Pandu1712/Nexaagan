import { img } from '../data/imageLibrary';
import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { 
  ArrowRight, 
  ArrowUpRight, 
  Search, 
  ShieldCheck, 
  ClipboardCheck,
  CheckCircle2, 
  TrendingUp, 
  Clock, 
  Building2, 
  Globe2, 
  ChevronDown, 
  X,
  ExternalLink
} from 'lucide-react';
import Breadcrumbs from '../components/layout/Breadcrumbs';

// Generic placeholder "logo" for sample entries — deliberately not styled after any real brand.
function SamplePlaceholderLogo({ item, large = false }) {
  const initials = item.name
    .replace(/^Sample\s+/i, '')
    .split(/\s+/)
    .slice(0, 2)
    .map((w) => w[0])
    .join('')
    .toUpperCase();
  return (
    <div className="flex flex-col items-center justify-center text-center gap-1.5 w-full">
      <span className="inline-block px-1.5 py-0.5 rounded border border-dashed border-amber-500 bg-amber-50 text-amber-700 text-[8px] font-black uppercase tracking-wider">
        Sample Placeholder
      </span>
      <div
        className={`${large ? 'w-14 h-14 text-lg' : 'w-10 h-10 text-sm'} rounded-xl text-white font-heading font-black flex items-center justify-center`}
        style={{ backgroundColor: item.accentColor }}
      >
        {initials}
      </div>
      <span className={`${large ? 'text-sm' : 'text-[10px] sm:text-[11px]'} font-heading font-bold text-slate-800 leading-tight line-clamp-2`}>
        {item.name}
      </span>
      <span className="text-[8px] font-semibold uppercase tracking-wider text-slate-400 leading-tight">
        {item.sector}
      </span>
    </div>
  );
}

export default function Accreditations() {
  const [selectedType, setSelectedType] = useState('Showing All');
  const [selectedService, setSelectedService] = useState('Showing All');
  const [selectedSector, setSelectedSector] = useState('Showing All');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeModalItem, setActiveModalItem] = useState(null);

  const typeOptions = ['Showing All', 'Accreditation', 'Certification', 'Membership', 'Industry Partner'];
  const serviceOptions = ['Showing All', 'Cleaning', 'Security', 'Facilities Management', 'Hard Services & HVAC', 'Catering', 'Pest Control'];
  const sectorOptions = ['Showing All', 'Aviation', 'Hospitals', 'Commercial & Corporate', 'Education', 'Manufacturing & Industry', 'Retail', 'Hospitality', 'Data Centres'];

  // SAMPLE PLACEHOLDERS ONLY — fictional, sector-wise names used for layout/design.
  // None of these are real companies or real certifications. Replace with verified
  // accreditation data before going live.
  const sampleSectorGroups = [
    {
      sector: 'Aviation',
      accentColor: '#1565C0',
      entries: [
        ['Sample Airside Services Co.', 'Accreditation', 'Security', 'Airport Security'],
        ['Sample Terminal Care Ltd.', 'Certification', 'Cleaning', 'Terminal Hygiene'],
        ['Sample Runway Facilities Pvt.', 'Membership', 'Facilities Management', 'Airfield Operations'],
        ['Sample Cargo Handling Group', 'Industry Partner', 'Facilities Management', 'Cargo & Logistics'],
        ['Sample Aviation Safety Board', 'Accreditation', 'Hard Services & HVAC', 'Aviation Safety']
      ]
    },
    {
      sector: 'Hospitals',
      accentColor: '#880E4F',
      entries: [
        ['Sample Clinical Hygiene Co.', 'Certification', 'Cleaning', 'Infection Control'],
        ['Sample Healthcare Estates Ltd.', 'Accreditation', 'Facilities Management', 'Healthcare Estates'],
        ['Sample Patient Catering Pvt.', 'Membership', 'Catering', 'Patient Nutrition'],
        ['Sample Hospital Pest Care', 'Certification', 'Pest Control', 'Public Health'],
        ['Sample Medical Engineering Group', 'Industry Partner', 'Hard Services & HVAC', 'Medical Gas & HVAC']
      ]
    },
    {
      sector: 'Commercial & Corporate',
      accentColor: '#3B0764',
      entries: [
        ['Sample Workplace Partners Co.', 'Accreditation', 'Facilities Management', 'Integrated FM'],
        ['Sample Office Cleaning Ltd.', 'Certification', 'Cleaning', 'Office Hygiene'],
        ['Sample Corporate Security Pvt.', 'Accreditation', 'Security', 'Manned Guarding'],
        ['Sample Building Systems Group', 'Industry Partner', 'Hard Services & HVAC', 'Building Management'],
        ['Sample Business Catering Co.', 'Membership', 'Catering', 'Workplace Dining']
      ]
    },
    {
      sector: 'Education',
      accentColor: '#2E7D32',
      entries: [
        ['Sample Campus Services Co.', 'Accreditation', 'Facilities Management', 'Campus Operations'],
        ['Sample School Hygiene Ltd.', 'Certification', 'Cleaning', 'Classroom Hygiene'],
        ['Sample Student Dining Pvt.', 'Membership', 'Catering', 'School Meals'],
        ['Sample Campus Safety Group', 'Accreditation', 'Security', 'Safeguarding'],
        ['Sample Training Institute', 'Industry Partner', 'Facilities Management', 'Skills & Training']
      ]
    },
    {
      sector: 'Manufacturing & Industry',
      accentColor: '#D84315',
      entries: [
        ['Sample Plant Maintenance Co.', 'Certification', 'Hard Services & HVAC', 'Plant Engineering'],
        ['Sample Industrial Cleaning Ltd.', 'Accreditation', 'Cleaning', 'Industrial Cleaning'],
        ['Sample Factory Safety Pvt.', 'Certification', 'Facilities Management', 'Occupational Safety'],
        ['Sample Site Security Group', 'Membership', 'Security', 'Perimeter Security'],
        ['Sample Supply Chain Assurance', 'Industry Partner', 'Facilities Management', 'Supplier Compliance']
      ]
    },
    {
      sector: 'Retail',
      accentColor: '#AD1457',
      entries: [
        ['Sample Store Services Co.', 'Accreditation', 'Facilities Management', 'Store Operations'],
        ['Sample Mall Cleaning Ltd.', 'Certification', 'Cleaning', 'Retail Hygiene'],
        ['Sample Loss Prevention Pvt.', 'Accreditation', 'Security', 'Loss Prevention'],
        ['Sample Retail Pest Care', 'Membership', 'Pest Control', 'Food Retail Safety'],
        ['Sample Shopfit Engineering Group', 'Industry Partner', 'Hard Services & HVAC', 'Store Maintenance']
      ]
    },
    {
      sector: 'Hospitality',
      accentColor: '#C59B27',
      entries: [
        ['Sample Hotel Housekeeping Co.', 'Certification', 'Cleaning', 'Housekeeping'],
        ['Sample Guest Services Ltd.', 'Accreditation', 'Facilities Management', 'Front of House'],
        ['Sample Banquet Catering Pvt.', 'Membership', 'Catering', 'Food & Beverage'],
        ['Sample Resort Security Group', 'Accreditation', 'Security', 'Guest Safety'],
        ['Sample Kitchen Hygiene Partners', 'Industry Partner', 'Pest Control', 'Kitchen Hygiene']
      ]
    },
    {
      sector: 'Data Centres',
      accentColor: '#00838F',
      entries: [
        ['Sample Critical Facilities Co.', 'Accreditation', 'Facilities Management', 'Critical Environments'],
        ['Sample Cleanroom Services Ltd.', 'Certification', 'Cleaning', 'Technical Cleaning'],
        ['Sample Cooling Systems Pvt.', 'Industry Partner', 'Hard Services & HVAC', 'Cooling & HVAC'],
        ['Sample Data Hall Security Group', 'Accreditation', 'Security', 'Access Control'],
        ['Sample Uptime Assurance Body', 'Membership', 'Hard Services & HVAC', 'Resilience & Uptime']
      ]
    }
  ];

  const allAccreditations = sampleSectorGroups.flatMap((group) =>
    group.entries.map(([name, type, service, category], index) => ({
      id: `sample-${group.sector.toLowerCase().replace(/[^a-z0-9]+/g, '-')}-${index + 1}`,
      name,
      isSample: true,
      category,
      type,
      service,
      sector: group.sector,
      accentColor: group.accentColor,
      description: `Sample placeholder entry (${group.sector} — ${category}) shown for design purposes only. This is not a real company and does not represent an actual accreditation or certification held by NEXAAGEN.`
    }))
  );

  const newsArticles = [
    {
      id: 'aviation-services-sixty-years',
      title: 'Aviation Services Across India',
      image: img.airportApron,
      author: 'NEXAAGEN Team',
      date: '24 Aug, 2026',
      link: '/news'
    },
    {
      id: 'data-centre-commissioning-60-days',
      title: "The 60 Days That Decide a Data Centre's Life: Why Pre-...",
      image: img.serverRacks,
      author: 'NEXAAGEN Team',
      date: '16 Jul, 2026',
      link: '/news'
    },
    {
      id: 'india-airport-terminal-fm',
      title: "Inside India's Airport Transformation: Why FM is...",
      image: '/assets/library/photo-1530521954074-e64f6810b32d.jpg',
      author: 'NEXAAGEN Team',
      date: '09 Jul, 2026',
      link: '/news'
    },
    {
      id: 'post-construction-cleaning-critical',
      title: 'Why Post-Construction Cleaning Is Critical for Data...',
      excerpt: 'Post-construction cleaning is a critical milestone before sensitive hardware arrives...',
      image: img.serverAisle,
      author: 'NEXAAGEN Team',
      date: '06 Jul, 2026',
      link: '/news'
    }
  ];

  const filteredAccreditations = useMemo(() => {
    return allAccreditations.filter((item) => {
      const matchType = selectedType === 'Showing All' || item.type === selectedType;
      const matchService = selectedService === 'Showing All' || item.service === selectedService;
      const matchSector = selectedSector === 'Showing All' || item.sector === selectedSector;
      const matchSearch = searchQuery.trim() === '' || 
        item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.category.toLowerCase().includes(searchQuery.toLowerCase());

      return matchType && matchService && matchSector && matchSearch;
    });
  }, [selectedType, selectedService, selectedSector, searchQuery]);

  return (
    <div className="w-full flex flex-col flex-1 bg-transparent text-slate-900 font-sans overflow-hidden">
      {/* BREADCRUMBS */}
      <Breadcrumbs
        items={[
          { label: 'About Us', link: '/about' },
          { label: 'Accreditations and Certification' }
        ]}
      />

      {/* SECTION 1: HERO BANNER */}
      <section className="py-2 sm:py-3 container-custom">
        <div className="relative rounded-2xl sm:rounded-3xl overflow-hidden min-h-[260px] sm:min-h-[300px] flex items-center p-4 sm:p-6 shadow-lg bg-[#3B0764]">
          {/* Background Image */}
          <div className="absolute inset-0 z-0">
            <img
              loading="lazy"
              decoding="async"
              src={img.accreditationAudit}
              alt="NEXAAGEN Accreditations and Certification Audits"
              className="w-full h-full object-cover object-center"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#240046]/80 via-[#3B0764]/45 to-transparent" />
          </div>

          {/* Left-Side Floating Card */}
          <div className="relative z-10 bg-white/95 backdrop-blur-md rounded-2xl p-5 sm:p-6 max-w-lg shadow-xl space-y-2.5 text-left">
            <span className="inline-flex items-center px-3 py-0.5 rounded-full text-[11px] font-bold uppercase tracking-wider bg-[#F5E7C6] text-[#3B0764]">
              Quality &amp; Compliance
            </span>

            <h1 className="text-xl sm:text-2xl lg:text-3xl font-heading font-extrabold text-[#3B0764] tracking-tight leading-tight">
              Accreditations and Certification
            </h1>

            <p className="text-xs sm:text-sm text-[#4C2A69] leading-relaxed font-normal">
              Striving to be the best is at the heart of everything we do. Our services are continually assessed against industry standards to ensure verified, audit-ready quality.
            </p>
          </div>
        </div>
      </section>

      {/* SECTION 2: FILTER & SEARCH BAR (Reference Images 1 & 2) */}
      <section className="py-2 sm:py-3 container-custom">
        <div className="bg-[#FAF9F6] p-3.5 sm:p-4 rounded-2xl border border-slate-200/70 shadow-xs">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 items-end">
            {/* Type Selector */}
            <div className="space-y-1.5">
              <label className="text-xs font-bold uppercase tracking-wider text-slate-500">
                Type
              </label>
              <div className="relative">
                <select
                  value={selectedType}
                  onChange={(e) => setSelectedType(e.target.value)}
                  className="w-full appearance-none bg-white border border-slate-300 rounded-xl px-4 py-2 text-sm font-medium text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#C59B27] cursor-pointer pr-10 shadow-xs"
                >
                  {typeOptions.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
                <ChevronDown className="w-4 h-4 text-slate-400 absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              </div>
            </div>

            {/* Service Selector */}
            <div className="space-y-1.5">
              <label className="text-xs font-bold uppercase tracking-wider text-slate-500">
                Service
              </label>
              <div className="relative">
                <select
                  value={selectedService}
                  onChange={(e) => setSelectedService(e.target.value)}
                  className="w-full appearance-none bg-white border border-slate-300 rounded-xl px-4 py-2 text-sm font-medium text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#C59B27] cursor-pointer pr-10 shadow-xs"
                >
                  {serviceOptions.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
                <ChevronDown className="w-4 h-4 text-slate-400 absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              </div>
            </div>

            {/* Sector Selector */}
            <div className="space-y-1.5">
              <label className="text-xs font-bold uppercase tracking-wider text-slate-500">
                Sector
              </label>
              <div className="relative">
                <select
                  value={selectedSector}
                  onChange={(e) => setSelectedSector(e.target.value)}
                  className="w-full appearance-none bg-white border border-slate-300 rounded-xl px-4 py-2 text-sm font-medium text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#C59B27] cursor-pointer pr-10 shadow-xs"
                >
                  {sectorOptions.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
                <ChevronDown className="w-4 h-4 text-slate-400 absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              </div>
            </div>

            {/* Search Input with Search Button */}
            <div className="space-y-1.5">
              <label className="text-xs font-bold uppercase tracking-wider text-slate-500">
                Search
              </label>
              <div className="flex items-center space-x-2">
                <div className="relative flex-1">
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search accreditations..."
                    className="w-full bg-white border border-slate-300 rounded-xl px-3.5 py-2 text-sm font-medium text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[#C59B27] shadow-xs"
                  />
                  {searchQuery && (
                    <button
                      type="button"
                      onClick={() => setSearchQuery('')}
                      className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  )}
                </div>

                <button
                  type="button"
                  className="px-5 py-2 rounded-xl font-heading font-bold text-xs uppercase tracking-wider text-[#240046] bg-gradient-to-r from-[#E5C158] to-[#C59B27] hover:shadow-md transition-all cursor-pointer flex-shrink-0"
                >
                  Search
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3: ACCREDITATION LOGOS DIRECTORY (Reference Images 2, 3, 4, 5, 6) */}
      <section className="py-3 sm:py-5 container-custom">
        <div className="space-y-6">
          <div className="flex items-start gap-2.5 rounded-xl border border-dashed border-amber-400 bg-amber-50 px-4 py-3 text-xs text-amber-800 leading-relaxed">
            <ShieldCheck className="w-4 h-4 mt-0.5 flex-shrink-0" />
            <p>
              <strong className="uppercase tracking-wider">Sample placeholders:</strong> All names below are fictional,
              sector-wise sample entries for design purposes only. They are not real companies and do not
              represent actual accreditations or certifications.
            </p>
          </div>

          <div className="flex items-center justify-between text-xs font-semibold text-slate-500 px-1">
            <span>Showing {filteredAccreditations.length} sample placeholder entries</span>
            {(selectedType !== 'Showing All' || selectedService !== 'Showing All' || selectedSector !== 'Showing All' || searchQuery) && (
              <button
                type="button"
                onClick={() => {
                  setSelectedType('Showing All');
                  setSelectedService('Showing All');
                  setSelectedSector('Showing All');
                  setSearchQuery('');
                }}
                className="text-brand-orange hover:underline font-bold"
              >
                Clear all filters
              </button>
            )}
          </div>

          {/* 5-Column Grid on Desktop matching Reference Screenshots 2, 3, 4, 5, 6 */}
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 sm:gap-5">
            {filteredAccreditations.map((item) => (
              <div
                key={item.id}
                onClick={() => setActiveModalItem(item)}
                className="group bg-white rounded-2xl p-4 sm:p-5 border border-slate-200/80 shadow-xs hover:shadow-xl hover:border-slate-300 transition-all duration-300 flex flex-col items-center justify-center text-center aspect-[4/3] cursor-pointer relative overflow-hidden"
              >
                <div className="w-full h-full flex items-center justify-center group-hover:scale-105 transition-transform duration-300">
                  <SamplePlaceholderLogo item={item} />
                </div>

                <div className="absolute inset-0 bg-slate-900/5 opacity-0 group-hover:opacity-100 transition-opacity rounded-2xl flex items-center justify-center">
                  <span className="text-[10px] font-bold text-slate-700 bg-white/90 px-2 py-1 rounded shadow-xs">
                    View Details
                  </span>
                </div>
              </div>
            ))}
          </div>

          {filteredAccreditations.length === 0 && (
            <div className="text-center py-8 sm:py-10 bg-slate-50 rounded-2xl border border-slate-200">
              <ShieldCheck className="w-10 h-10 text-slate-400 mx-auto mb-2" />
              <h3 className="text-lg font-heading font-bold text-slate-800">No accreditations found</h3>
              <p className="text-sm text-slate-500 max-w-md mx-auto mt-1">
                Try adjusting your search criteria or resetting your filters.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSelectedType('Showing All');
                  setSelectedService('Showing All');
                  setSelectedSector('Showing All');
                  setSearchQuery('');
                }}
                className="mt-4 px-6 py-2.5 rounded-full text-xs font-bold uppercase tracking-wider text-[#240046] bg-gradient-to-r from-[#E5C158] to-[#C59B27]"
              >
                Reset Filters
              </button>
            </div>
          )}
        </div>
      </section>



      {/* ACCREDITATION DETAIL MODAL */}
      {activeModalItem && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="bg-white rounded-3xl max-w-lg w-full p-6 sm:p-8 shadow-2xl border border-slate-100 space-y-5">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 rounded-xl bg-amber-100/80 text-brand-orange flex items-center justify-center font-bold">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-lg font-heading font-bold text-slate-900">
                    {activeModalItem.name}
                  </h3>
                  <p className="text-xs text-slate-500">{activeModalItem.category}</p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setActiveModalItem(null)}
                className="w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 flex items-center justify-center text-slate-500 transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="py-4 flex justify-center bg-slate-50 rounded-2xl border border-slate-100">
              <SamplePlaceholderLogo item={activeModalItem} large />
            </div>

            <p className="text-xs font-semibold text-amber-800 bg-amber-50 border border-dashed border-amber-400 rounded-xl px-3 py-2">
              SAMPLE PLACEHOLDER — not an actual certified company.
            </p>

            <p className="text-sm text-slate-600 leading-relaxed">
              {activeModalItem.description}
            </p>

            <div className="grid grid-cols-2 gap-2 text-xs text-slate-600 pt-2 border-t border-slate-100">
              <div><strong>Type:</strong> {activeModalItem.type}</div>
              <div><strong>Service:</strong> {activeModalItem.service}</div>
              <div className="col-span-2"><strong>Primary Sector:</strong> {activeModalItem.sector}</div>
            </div>

            <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
              <Link
                to="/contact"
                onClick={() => setActiveModalItem(null)}
                className="inline-flex items-center text-xs font-bold text-brand-orange hover:text-brand-orange"
              >
                <span>Ask about our accreditations</span>
                <ArrowRight className="w-3.5 h-3.5 ml-1" />
              </Link>
              <button
                type="button"
                onClick={() => setActiveModalItem(null)}
                className="px-5 py-2 rounded-full text-xs font-bold uppercase tracking-wider bg-slate-100 hover:bg-slate-200 text-slate-700 transition-colors cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

