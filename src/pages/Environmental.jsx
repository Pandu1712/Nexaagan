import ESGMetrics from '../components/sections/ESGMetrics';
import React from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Leaf,
  Globe2,
  Zap,
  ClipboardCheck,
  Recycle,
  Droplets,
  Sun,
  Building2,
  MapPin,
  TrendingDown,
} from 'lucide-react';
import Breadcrumbs from '../components/layout/Breadcrumbs';
import esgSolarImg from '../assets/esg/esg-solar-installation.jpg';
import { img } from '../data/imageLibrary';
import gardenImg from '../assets/sectors/education-garden-sustainable.jpg';
import { companyData } from '../data/companyData';

const netZeroScopes = [
  {
    scope: 'Scope 1',
    text: 'Direct emissions from equipment and vehicles we control, including generator fuel and refrigerant leaks.',
  },
  {
    scope: 'Scope 2',
    text: 'Indirect emissions from purchased electricity, heating, steam and cooling.',
  },
  {
    scope: 'Scope 3',
    text: 'Value-chain emissions across consumables, waste streams, and vendor logistics.',
  },
];

const milestones = [
  'Baseline phase — define the sites and activities we control, collect utility and fuel records, and assess material supplier emissions.',
  'By 2030 — set interim reduction targets against the verified base year. Prioritise efficient cooling, LED lighting, refrigerant leak prevention and lower-emission service vehicles.',
  '2030–2035 — expand rooftop solar and renewable power procurement where feasible. Work with suppliers to reduce packaging, transport emissions and waste.',
  '2035–2040 — aim for net zero across all three scopes through deep emissions cuts. Plan durable carbon removal for residual emissions only.',
];

const resourceSteps = [
  'Reducing chemical load with biodegradable, concentrated, and deionised cleaning solutions.',
  'Segregating dry, wet, e-waste, and bio-medical streams to divert waste from landfills.',
  'Optimising HVAC schedules, chiller setpoints, and water fixtures for client sites.',
  'Eliminating single-use plastics across housekeeping and facility consumables.',
];

const outcomes = [
  {
    icon: ClipboardCheck,
    title: 'Solar-Powered Site Operations',
    text: 'Deploying rooftop solar and energy telemetry to lower grid dependence across managed industrial and commercial campuses.',
  },
  {
    icon: Sun,
    title: 'Waste diversion reviews',
    text: 'Structured waste-stream tracking and recycling partnerships helping regulated facilities cut landfill disposal.',
  },
  {
    icon: Recycle,
    title: 'Green Chemical Standardisation',
    text: 'Replacing harsh solvents with eco-certified, low-VOC formulations at pharmaceutical plants, hospitals and hotels.',
  },
  {
    icon: Building2,
    title: 'HVAC & Water Efficiency',
    text: 'Preventive MEP tuning and water-saving retrofits with savings measured in kWh and kilolitres.',
  },
];

export default function Environmental() {
  return (
    <div className="w-full flex flex-col flex-1 bg-transparent text-[#2E1047] font-sans overflow-hidden">
      <Breadcrumbs
        items={[
          { label: 'ESG', link: '/esg' },
          { label: 'Environmental' },
        ]}
      />

      {/* SECTION 1: HERO SECTION */}
      <section className="py-2 sm:py-3 container-custom">
        <div className="relative rounded-2xl sm:rounded-3xl overflow-hidden min-h-[220px] sm:min-h-[260px] flex items-center p-4 sm:p-6 shadow-lg bg-[#3B0764]">
          <div className="absolute inset-0 z-0">
            <img
              loading="lazy"
              decoding="async"
              src={img.envForestAerial}
              alt="NEXAAGEN Environmental ESG & Sustainable Facility Operations"
              className="w-full h-full object-cover object-center"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#240046]/80 via-[#3B0764]/45 to-transparent" />
          </div>

          <div className="relative z-10 bg-white/95 backdrop-blur-md rounded-2xl p-4 sm:p-6 max-w-lg shadow-xl space-y-2.5">
            <div className="inline-flex items-center space-x-2 px-3 py-0.5 rounded-full bg-[#F5E7C6] text-[#3B0764] text-[11px] font-bold tracking-wide">
              <Leaf className="w-3.5 h-3.5 text-[#3B0764]" />
              <span>Sustainability &amp; Climate Action</span>
            </div>

            <h1 className="text-xl sm:text-2xl lg:text-3xl font-heading font-extrabold text-[#3B0764] tracking-tight leading-tight">
              Environmental (ESG)
            </h1>

            <p className="text-xs sm:text-sm text-[#4C2A69] leading-relaxed font-normal">
              Across India, our {companyData.colleagueCount} colleagues prioritise energy efficiency, waste reduction and safer chemistry in every facility we manage.
            </p>

            <div className="pt-1 flex flex-wrap gap-2.5">
              <a
                href="#net-zero-2040"
                className="inline-flex items-center px-4 sm:px-5 py-2 rounded-full font-heading font-bold text-xs uppercase tracking-wider text-[#240046] bg-gradient-to-r from-[#F3E2B8] to-[#D4AF37] hover:from-[#E5C158] hover:to-[#B8860B] shadow-md transition-all group"
              >
                <span>Net Zero 2035–2040</span>
                <ArrowRight className="w-3.5 h-3.5 ml-1.5 group-hover:translate-x-1 transition-transform" />
              </a>
              <a
                href="#natural-resources"
                className="inline-flex items-center px-4 sm:px-5 py-2 rounded-full font-heading font-bold text-xs uppercase tracking-wider text-[#3B0764] bg-[#F3EAF3] hover:bg-[#E7D8E7] transition-all"
              >
                <span>Protecting Resources</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2: NET ZERO TARGET */}
      <section id="net-zero-2040" className="py-4 sm:py-6 container-custom">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
          <div className="lg:col-span-7 flex flex-col justify-center space-y-4">
            <div className="inline-flex items-center space-x-2 text-xs font-bold uppercase tracking-wider text-[#B8860B]">
              <TrendingDown className="w-4 h-4" />
              <span>Full-Scope Decarbonisation</span>
            </div>

            <h2 className="text-2xl sm:text-3xl font-heading font-bold text-[#3B0764] tracking-tight leading-tight">
              Net Zero 2035–2040 Roadmap
            </h2>

            <p className="text-sm sm:text-base text-[#4C2A69] leading-relaxed font-normal">
              Our ambition is to reach net zero between 2035 and 2040. We plan to measure emissions from our operations in India and our value chain, separating our inventory from savings at client sites.
            </p>

            <ul className="space-y-2.5">
              {netZeroScopes.map((item) => (
                <li key={item.scope} className="flex items-start space-x-3 text-[#4C2A69] leading-relaxed">
                  <span className="w-2 h-2 rounded-full bg-[#D4AF37] mt-2 flex-shrink-0" />
                  <span className="text-xs sm:text-sm">
                    <strong className="text-[#3B0764] font-bold">{item.scope}:</strong> {item.text}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-5">
            <div className="card-fx relative rounded-3xl overflow-hidden shadow-xl h-full min-h-[240px] sm:min-h-[270px] group">
              <img
                loading="lazy"
                decoding="async"
                src={img.evCharging}
                alt="NEXAAGEN Sustainable Fleet Operations"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#240046]/80 via-transparent to-transparent" />
              <div className="absolute bottom-4 left-4 right-4 p-3.5 rounded-2xl bg-white/95 backdrop-blur-md shadow-lg space-y-1">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-black tracking-wider uppercase text-[#3B0764]">
                    NEXAAGEN FLEET
                  </span>
                  <span className="px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-[#F5E7C6] text-[#3B0764]">
                    Low Emissions
                  </span>
                </div>
                <p className="text-xs font-semibold text-[#3B0764]">
                  Transitioning urban service fleets toward clean mobility across India
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3: KEY MILESTONES & SCIENCE-BASED TARGETS */}
      <section className="py-4 sm:py-6 container-custom">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
          <div className="lg:col-span-5 order-2 lg:order-1">
            <div className="card-fx relative rounded-3xl overflow-hidden shadow-xl h-full min-h-[240px] sm:min-h-[270px] group">
              <img
                loading="lazy"
                decoding="async"
                src={esgSolarImg}
                alt="NEXAAGEN Renewable Solar Energy Infrastructure"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#240046]/70 via-transparent to-transparent" />
              <div className="absolute bottom-4 left-4 right-4 p-3.5 rounded-2xl bg-white/95 backdrop-blur-md text-xs text-[#3B0764] font-semibold shadow-md">
                Clean energy expansion and carbon reduction
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 order-1 lg:order-2 flex flex-col justify-center space-y-4">
            <h3 className="text-xl sm:text-2xl font-heading font-bold text-[#3B0764]">
              Proposed decarbonisation milestones
            </h3>

            <ul className="space-y-2.5">
              {milestones.map((m, idx) => (
                <li key={idx} className="flex items-start space-x-3 text-[#4C2A69] leading-relaxed">
                  <span className="w-2 h-2 rounded-full bg-[#D4AF37] mt-2 flex-shrink-0" />
                  <span className="text-xs sm:text-sm">{m}</span>
                </li>
              ))}
            </ul>

            <p className="text-xs sm:text-sm text-[#4C2A69] bg-[#F3EAF3] rounded-2xl p-4 leading-relaxed">
              The <a className="font-semibold underline" href="https://unfccc.int/process-and-meetings/the-paris-agreement">Paris Agreement</a> aims to keep warming well below 2°C and pursue 1.5°C above pre-industrial levels. We use the 1.5°C ambition to guide our reduction plans.
              <br /><br />
              We aim to follow the <a className="font-semibold underline" href="https://sciencebasedtargets.org/corporate-net-zero">Science Based Targets initiative (SBTi)</a> by measuring all three scopes, setting near-term and long-term targets and tracking progress annually. SBTi validation is a separate review. NEXAAGEN does not claim validated targets.
            </p>
          </div>
        </div>
      </section>

      <ESGMetrics />

      {/* SECTION 4: PROTECTING NATURAL RESOURCES */}
      <section id="natural-resources" className="py-4 sm:py-6 container-custom">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
          <div className="lg:col-span-7 flex flex-col justify-center space-y-4">
            <div className="inline-flex items-center space-x-2 text-xs font-bold uppercase tracking-wider text-[#B8860B]">
              <Droplets className="w-4 h-4" />
              <span>Conservation &amp; Circularity</span>
            </div>

            <h2 className="text-2xl sm:text-3xl font-heading font-bold text-[#3B0764] tracking-tight leading-tight">
              Protecting natural resources
            </h2>

            <ul className="space-y-2.5">
              {resourceSteps.map((step, idx) => (
                <li key={idx} className="flex items-start space-x-3 text-[#4C2A69] leading-relaxed">
                  <span className="w-2 h-2 rounded-full bg-[#D4AF37] mt-2 flex-shrink-0" />
                  <span className="text-xs sm:text-sm">{step}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-5">
            <div className="card-fx relative rounded-3xl overflow-hidden shadow-xl h-full min-h-[230px] sm:min-h-[260px] group">
              <img
                loading="lazy"
                decoding="async"
                src={gardenImg}
                alt="Sustainable campus grounds and biodiversity care"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#240046]/70 via-transparent to-transparent" />
              <div className="absolute bottom-4 left-4 right-4 p-3.5 rounded-2xl bg-white/95 backdrop-blur-md text-xs text-[#3B0764] font-semibold shadow-md">
                Preserving water, soil, and campus greenery through responsible procurement.
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 5: USING OUR INFLUENCE FOR GOOD */}
      <section className="py-4 sm:py-6 container-custom">
        <div className="rounded-3xl bg-[#F3EAF3] p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          <div className="lg:col-span-5 space-y-2">
            <h2 className="text-2xl sm:text-3xl font-heading font-bold text-[#3B0764] tracking-tight leading-tight">
              Using our influence for good
            </h2>
            <p className="text-xs sm:text-sm text-[#4C2A69] leading-relaxed">
              We help our clients reach their own Net Zero goals by embedding smart telemetry and practical sustainability into daily site operations.
            </p>
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="card-fx rounded-2xl bg-[#FDF8EC] p-4 sm:p-5 flex items-start space-x-3 shadow-sm">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#F3E2B8] to-[#D4AF37] text-[#240046] flex items-center justify-center flex-shrink-0">
                <Globe2 className="w-4 h-4" />
              </div>
              <p className="text-xs sm:text-sm text-[#4C2A69] leading-relaxed">
                Partnering with site heads to design practical waste, water, and energy-saving initiatives.
              </p>
            </div>

            <div className="card-fx rounded-2xl bg-[#FDF8EC] p-4 sm:p-5 flex items-start space-x-3 shadow-sm">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#F3E2B8] to-[#D4AF37] text-[#240046] flex items-center justify-center flex-shrink-0">
                <Zap className="w-4 h-4" />
              </div>
              <p className="text-xs sm:text-sm text-[#4C2A69] leading-relaxed">
                Using IoT monitoring and preventive maintenance to cut HVAC energy waste and resource draw.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 6: ENVIRONMENTAL ACTION & OUTCOMES */}
      <section className="py-4 sm:py-6 container-custom">
        <div className="space-y-5">
          <div className="space-y-1.5">
            <span className="inline-flex items-center space-x-2 text-xs font-bold uppercase tracking-wider text-[#B8860B]">
              <ClipboardCheck className="w-4 h-4" />
              <span>Operational Outcomes</span>
            </span>
            <h2 className="text-2xl sm:text-3xl font-heading font-bold text-[#3B0764] tracking-tight leading-tight">
              Planned environmental initiatives
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {outcomes.map((item, idx) => {
              const Icon = item.icon;
              return (
                <div
                  key={idx}
                  className="card-fx space-y-2.5 p-5 sm:p-6 rounded-2xl bg-[#F3EAF3] hover:bg-[#FAF5FC] shadow-sm hover:-translate-y-1 group"
                >
                  <div className="w-10 h-10 rounded-xl bg-[#3B0764] text-[#F5E7C6] group-hover:bg-gradient-to-br group-hover:from-[#E5C158] group-hover:to-[#C59B27] group-hover:text-[#240046] flex items-center justify-center transition-colors">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="text-lg font-heading font-bold text-[#3B0764]">
                    {item.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#4C2A69] leading-relaxed">
                    {item.text}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 7: INDIA LOCATIONS BANNER */}
      <section className="py-3 sm:py-4 container-custom">
        <div className="relative rounded-3xl overflow-hidden bg-[#3B0764] text-[#FDF8EC] p-6 sm:p-8 lg:px-10 shadow-xl flex flex-col lg:flex-row lg:items-center justify-between gap-5">
          <div className="relative z-10 max-w-2xl space-y-2 text-left">
            <h2 className="text-xl sm:text-2xl lg:text-3xl font-heading font-bold text-[#FDF8EC] tracking-tight leading-tight">
              Explore our India operations
            </h2>
            <p className="text-[#F3EAF3] text-xs sm:text-sm leading-relaxed">
              Discover how our Hyderabad headquarters delivers sustainable facility operations.
            </p>
          </div>

          <div className="relative z-10 flex-shrink-0">
            <Link
              to="/india-office-locations"
              className="inline-flex items-center justify-center px-6 py-2.5 rounded-full font-heading font-bold text-xs sm:text-sm text-[#240046] bg-gradient-to-r from-[#F3E2B8] to-[#D4AF37] hover:from-[#E5C158] hover:to-[#B8860B] shadow-md transition-all"
            >
              <MapPin className="w-4 h-4 mr-2" />
              <span>Our India Locations</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
