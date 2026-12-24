import React from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Download,
  GraduationCap,
  Presentation,
  Users,
  ShieldCheck,
  Building2,
  UserCheck,
  ClipboardCheck,
  Briefcase,
  Sparkles,
  CheckCircle2,
} from 'lucide-react';
import housekeepingCleanerImg from '../../assets/hero/hero-retail-active.jpg';
import {
  SECTOR_PAGE_MODELS,

} from '../../data/sectorPageModelData';

import { sectorCards } from '../../data/sectorsData';
import { BrandWordmark, renderWithBrandWordmark } from '../common/BrandWordmark';

const PILLAR_ICONS = [GraduationCap, Presentation, Users, ShieldCheck];

const SIX_STEP_FLOW = [
  {
    step: '1.',
    title: 'Requirement from Organization',
    desc: 'Understand roles, count, skills and deployment needs.',
    icon: Building2,
  },
  {
    step: '2.',
    title: 'Our Institution Network',
    desc: 'Identify eligible candidates across our network and recruit with candidate consent.',
    icon: GraduationCap,
  },
  {
    step: '3.',
    title: 'Screening & Selection',
    desc: 'Verify qualifications, skills and suitability for the roles.',
    icon: UserCheck,
  },
  {
    step: '4.',
    title: 'Training & Skill Development',
    desc: 'Role-specific practical, operational and soft skills training.',
    icon: Presentation,
  },
  {
    step: '5.',
    title: 'Client Approval & PO',
    desc: 'Share profiles, commercials and deploy after Purchase Order.',
    icon: ClipboardCheck,
  },
  {
    step: '6.',
    title: 'Deployment & Support',
    desc: 'Onboard at client location and provide ongoing coordination.',
    icon: Users,
  },
];

const AT_A_GLANCE_STEPS = [
  {
    title: 'Organizations',
    subtitle: '(Workforce Need)',
    icon: Building2,
  },
  {
    title: 'Our Institution Network',
    subtitle: '(Talent Source)',
    icon: GraduationCap,
  },
  {
    title: 'Nexaagen',
    subtitle: '(Training & Preparation)',
    icon: Presentation,
  },
  {
    title: 'Deployed Workforce',
    subtitle: '(at Client Site)',
    icon: Briefcase,
  },
];

const SECTOR_CLEANING_SCOPE = {
  hospitals: [
    'OT, ICU, OPD & general ward infection-control housekeeping',
    'Colour-coded sanitisation & high-touchpoint disinfection',
    'Hospital washroom, corridor & waiting-area hygiene upkeep',
    'Bio-medical waste segregation & scheduled deep cleaning',
  ],
  'hotel-industry': [
    'Guest-room housekeeping, turndown service & linen care',
    'Lobby, lounge, banquet & corridor spotless upkeep',
    'Restroom, spa, poolside & back-of-house sanitisation',
    'Scheduled carpet, upholstery & marble-floor polishing',
  ],
  manufacturing: [
    '5S shop-floor, production-bay & warehouse housekeeping',
    'Ride-on scrubber floor care & oil/dust control cleaning',
    'Cleanroom & controlled-zone gowning-area sanitisation',
    'Canteen, locker-room, restroom & perimeter upkeep',
  ],
  'data-centres': [
    'White-space HEPA vacuuming & sub-floor plenum cleaning',
    'Anti-static raised-floor & server-rack exterior care',
    'Controlled-access corridor, NOC & facility housekeeping',
    'Dust-free mechanical room & utility zone maintenance',
  ],
  aviation: [
    '24/7 terminal concourse, gate & baggage-hall housekeeping',
    'High-footfall restroom sanitisation & continuous monitoring',
    'VIP lounge, food-court & glass-balustrade cleaning',
    'Aircraft turnaround cabin & airside support cleaning',
  ],
  commercial: [
    'Daily workstation, boardroom & reception housekeeping',
    'Executive pantry, cafeteria & washroom hygiene upkeep',
    'High-traffic atrium floor care & interior glass cleaning',
    'Scheduled deep cleaning & weekend sanitisation drives',
  ],
  education: [
    'Classroom, lecture-hall, library & corridor housekeeping',
    'Student restroom sanitisation & drinking-water area hygiene',
    'Hostel room, common-area & dining-hall cleaning support',
    'Laboratory upkeep & campus-wide periodic deep cleaning',
  ],
  pharma: [
    'Production support areas and changing rooms',
    'Dedicated cleaning equipment for each designated area',
    'Scheduled laboratory and utility corridor cleaning',
    'Cleaning records and shift handovers',
  ],
  'residential-gated-communities': [
    'Lift interiors, entrance lobbies and staircases',
    'Clubhouses, shared washrooms and recreation spaces',
    'Parking areas, walkways and building entrances',
    'Waste collection points and bin storage areas',
  ],
};

export default function SectorWorkforceTemplate({ sector }) {
  const normalizedKey =
    sector.id === 'commercial-real-estate'
      ? 'commercial'
      : sector.id === 'manufacturing-industry'
      ? 'manufacturing'
      : sector.id;

  const model =
    SECTOR_PAGE_MODELS[normalizedKey] || SECTOR_PAGE_MODELS.commercial;

  const otherSectors = sectorCards.filter(
    (s) => s.id !== normalizedKey
  );
  const sectorsRef = React.useRef(null);

  function scrollSectors(direction) {
    const row = sectorsRef.current;
    const [first, second] = row.children;
    if (!second) return;

    const step = second.offsetLeft - first.offsetLeft;
    const end = row.scrollWidth - row.clientWidth;
    let left = row.scrollLeft + direction * step;
    if (direction < 0 && row.scrollLeft <= 1) left = end;
    if (direction > 0 && row.scrollLeft >= end - 1) left = 0;
    row.scrollTo({ left });
  }

  return (
    <div className="w-full flex flex-col flex-1 bg-white">
      {/* 1. SPLIT CURVED HERO + OVERLAPPING 4-PILLAR TRUST BAR */}
      <section className="w-full bg-white pb-6 sm:pb-8 overflow-visible">
        <div className="relative w-full bg-[#3B0764] overflow-hidden min-h-0 lg:min-h-[360px] flex flex-col lg:flex-row lg:items-center">
          {/* Right-Side Sector Photo with Curved Gold Edge */}
          <div className="hidden lg:block absolute top-0 right-0 bottom-0 w-[56%] z-0">
            <img
              src={model.heroImage}
              alt={model.heroTitle}
              loading="eager"
              decoding="sync"
              className="w-full h-full object-cover"
              style={{ objectPosition: model.heroImagePosition || 'center 22%' }}
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#3B0764]/45 via-transparent to-transparent" />
            <svg
              viewBox="0 0 180 500"
              preserveAspectRatio="none"
              className="absolute inset-y-0 -left-1 h-full w-32 xl:w-44 z-10 pointer-events-none"
            >
              <path
                d="M0,0 L110,0 C35,165 35,335 160,500 L0,500 Z"
                fill="#3B0764"
              />
              <path
                d="M110,0 C35,165 35,335 160,500"
                fill="none"
                stroke="#D4AF37"
                strokeWidth="6"
              />
            </svg>
          </div>

          {/* Mobile/Tablet Clear Photo + Curved Gold Edge */}
          <div className="lg:hidden relative w-full h-48 sm:h-60 overflow-hidden">
            <img
              loading="eager"
              decoding="async"
              src={model.heroImage}
              alt={model.heroTitle}
              className="w-full h-full object-cover"
              style={{ objectPosition: model.heroImagePosition || 'center 22%' }}
            />
            <svg
              viewBox="0 0 500 60"
              preserveAspectRatio="none"
              className="absolute -bottom-0.5 inset-x-0 w-full h-8 sm:h-10 z-10 pointer-events-none"
            >
              <path
                d="M0,25 C160,65 340,-5 500,35 L500,60 L0,60 Z"
                fill="#3B0764"
              />
              <path
                d="M0,25 C160,65 340,-5 500,35"
                fill="none"
                stroke="#D4AF37"
                strokeWidth="4"
              />
            </svg>
          </div>

          {/* Foreground Content */}
          <div className="container-custom relative z-20 py-8 sm:py-10 pb-14 sm:pb-16">
            <div className="max-w-[580px] space-y-3.5 sm:space-y-4">
              <div className="text-xs text-slate-300 font-medium flex items-center gap-1.5">
                <Link to="/" className="hover:text-white transition-colors">
                  Home
                </Link>
                <span>&gt;</span>
                <Link to="/sectors" className="hover:text-white transition-colors">
                  Our Sectors
                </Link>
                <span>&gt;</span>
                <span className="text-[#E5C158] font-semibold">
                  {sector.shortTitle || sector.title}
                </span>
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-[42px] font-heading font-extrabold text-white tracking-tight leading-tight">
                {model.heroTitle}
              </h1>

              <p className="text-slate-100/90 text-xs sm:text-sm lg:text-base leading-relaxed text-left">
                {model.heroSubtitle}
              </p>

              <div className="pt-1 flex flex-wrap items-center gap-3">
                <a
                  href="#contact-form"
                  className="inline-flex items-center justify-center px-5 sm:px-6 py-2.5 sm:py-3 rounded-full bg-gradient-to-r from-[#F3E2B8] to-[#D4AF37] hover:from-[#E5C158] hover:to-[#C59B27] text-[#240046] font-bold text-xs sm:text-sm shadow-lg transition-all duration-200"
                >
                  <span>Request Workforce</span>
                  <ArrowRight className="w-4 h-4 ml-1.5" />
                </a>

                <Link
                  to="/policies"
                  className="inline-flex items-center justify-center px-5 sm:px-6 py-2.5 sm:py-3 rounded-full border border-white/40 bg-white/10 hover:bg-white/20 text-white font-semibold text-xs sm:text-sm backdrop-blur-sm transition-all duration-200"
                >
                  <Download className="w-4 h-4 mr-1.5" />
                  <span>Policies &amp; Credentials</span>
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Overlapping 4-Pillar Trust Bar */}
        <div className="container-custom relative z-30 -mt-8 sm:-mt-9">
          <div className="bg-white rounded-2xl shadow-[0_12px_36px_-8px_rgba(36,0,70,0.14)] border border-slate-100 px-4 sm:px-6 py-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-0 lg:divide-x lg:divide-slate-200/80">
              {model.trustPillars.map((label, idx) => {
                const Icon = PILLAR_ICONS[idx % PILLAR_ICONS.length];
                return (
                  <div
                    key={label}
                    className="flex items-center gap-3 lg:px-5 first:lg:pl-1 last:lg:pr-1"
                  >
                    <div className="w-10 h-10 rounded-xl bg-[#F3EAF3] text-[#3B0764] flex items-center justify-center flex-shrink-0">
                      <Icon className="w-5 h-5" />
                    </div>
                    <div className="text-xs sm:text-sm font-bold text-[#1E1B4B] leading-snug">
                      {label}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 2. OUR SERVICES IN <SECTOR> (4 VISUAL PHOTO CARDS) */}
      <section className="w-full py-8 sm:py-10 bg-white">
        <div className="container-custom space-y-6">
          <div className="space-y-1">
            <h2 className="text-2xl sm:text-3xl font-heading font-extrabold text-[#1E1B4B] tracking-tight">
              {model.servicesHeading}
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 text-left">
              {model.servicesSubheading}
            </p>
          </div>

          <div
            className={`grid grid-cols-1 sm:grid-cols-2 ${
              model.servicesCards.length >= 5 ? 'lg:grid-cols-3' : 'lg:grid-cols-4'
            } gap-5`}
          >
            {model.servicesCards.map((card) => (
              <Link
                key={card.title}
                to={card.to}
                className="group bg-white rounded-2xl border border-slate-200/80 shadow-[0_6px_22px_-8px_rgba(30,27,75,0.1)] hover:shadow-[0_14px_30px_-8px_rgba(59,7,100,0.16)] overflow-hidden flex flex-col justify-between transition-all duration-300 hover:-translate-y-1"
              >
                <div>
                  <div className="aspect-[16/10] w-full overflow-hidden bg-slate-100">
                    <img
                      src={card.image}
                      alt={card.title}
                      loading="lazy"
                      className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <div className="p-4 sm:p-5 space-y-1.5">
                    <h3 className="text-base font-heading font-bold text-[#1E1B4B] group-hover:text-[#3B0764]">
                      {card.title}
                    </h3>
                    <p className="text-xs text-slate-600 leading-relaxed text-left">
                      {card.desc}
                    </p>
                  </div>
                </div>
                <div className="px-4 sm:px-5 pb-4 flex justify-end">
                  <span className="w-7 h-7 rounded-full bg-[#F5E7C6] group-hover:bg-[#3B0764] text-[#3B0764] group-hover:text-white flex items-center justify-center transition-colors">
                    <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 2A. BRANDED WORKFORCE UNIFORM SHOWCASE (LOGO-BASED ROYAL PURPLE & GOLD) */}
      {model.uniformShowcase && (
        <section className="w-full py-8 sm:py-10 bg-gradient-to-br from-[#240046] via-[#3B0764] to-[#2B0548] text-white">
          <div className="container-custom grid grid-cols-1 lg:grid-cols-12 gap-7 items-center">
            <div className="lg:col-span-6">
              <div className="relative rounded-2xl overflow-hidden shadow-2xl border-2 border-[#D4AF37]/60 aspect-[16/9] bg-[#1A0330]">
                <img
                  src={model.uniformShowcase.image}
                  alt={model.uniformShowcase.title}
                  loading="lazy"
                  className="w-full h-full object-cover object-center"
                />
                <div className="absolute top-3 left-3 inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#240046]/90 border border-[#D4AF37]/70 text-[#F3E2B8] text-[11px] font-bold uppercase tracking-wider backdrop-blur-sm">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#D4AF37]" />
                  <span><BrandWordmark /> Branded Uniform</span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6 space-y-4 text-left">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-[#D4AF37]/40 text-[#E5C158] text-[11px] font-bold uppercase tracking-wider">
                <ShieldCheck className="w-3.5 h-3.5 text-[#D4AF37]" />
                <span>Signature Purple &amp; Gold Dress Code</span>
              </div>

              <h2 className="text-2xl sm:text-3xl font-heading font-extrabold text-white tracking-tight">
                {model.uniformShowcase.title}
              </h2>

              <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">
                {model.uniformShowcase.subtitle}
              </p>

              <div className="space-y-2.5 pt-1">
                {model.uniformShowcase.roles.map((item) => (
                  <div
                    key={item.role}
                    className="p-3.5 rounded-xl bg-white/10 border border-white/15 backdrop-blur-sm"
                  >
                    <div className="text-xs sm:text-sm font-bold text-[#F3E2B8]">
                      {item.role}
                    </div>
                    <div className="text-xs text-slate-200 mt-0.5 leading-relaxed">
                      {item.attire}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* 2B. CLEANING & HOUSEKEEPING SERVICES AVAILABILITY (ALL SECTORS) */}
      <section className="w-full py-8 sm:py-10 bg-[#FAF5EB] border-y border-[#E8DCC4]/60">
        <div className="container-custom grid grid-cols-1 lg:grid-cols-12 gap-7 items-center">
          <div className="lg:col-span-7 space-y-4 text-left">
            <div className="flex items-center gap-2.5 flex-wrap">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white border border-[#E8DCC4] text-[#3B0764] text-[11px] font-bold uppercase tracking-wider">
                <Sparkles className="w-3.5 h-3.5 text-[#C99B3B]" />
                <span>CLEANING &amp; HOUSEKEEPING AVAILABLE</span>
              </span>
              <span className="text-xs font-semibold text-[#854D0E]">
                Day, Rotational &amp; 24/7 Shift Coverage
              </span>
            </div>

            <h2 className="text-2xl sm:text-3xl font-heading font-extrabold text-[#1E1B4B] tracking-tight text-left">
              Housekeeping &amp; Cleaning Services for {sector.shortTitle || sector.title}
            </h2>

            <p className="text-xs sm:text-sm text-slate-700 leading-relaxed text-left">
              Alongside specialised sector staff, Nexaagen provides trained housekeeping attendants, mechanised cleaning crews, and deep-sanitisation teams tailored for {sector.title.toLowerCase()} environments.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {(SECTOR_CLEANING_SCOPE[normalizedKey] || SECTOR_CLEANING_SCOPE.commercial).map(
                (item) => (
                  <div
                    key={item}
                    className="flex items-start gap-2.5 p-3 rounded-xl bg-white border border-[#E8DCC4]/80 text-xs text-slate-700 shadow-sm"
                  >
                    <CheckCircle2 className="w-4 h-4 text-[#C99B3B] flex-shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </div>
                )
              )}
            </div>

            <div className="pt-1 flex flex-wrap items-center gap-3">
              <a
                href="#contact-form"
                className="inline-flex items-center justify-center px-5 py-2.5 rounded-full bg-[#3B0764] hover:bg-[#240046] text-white font-bold text-xs sm:text-sm shadow-sm transition-colors"
              >
                <span>Request Housekeeping Team</span>
                <ArrowRight className="w-4 h-4 ml-1.5" />
              </a>
              <Link
                to="/services/cleaning-sanitisation-hygiene"
                className="inline-flex items-center text-xs sm:text-sm font-bold text-[#3B0764] hover:text-brand-orange transition-colors"
              >
                <span>Explore Cleaning &amp; Hygiene Services</span>
                <ArrowRight className="w-3.5 h-3.5 ml-1" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-2xl overflow-hidden shadow-lg border border-[#E8DCC4] aspect-[16/10] bg-white">
              <img
                src={model.housekeepingImage || housekeepingCleanerImg}
                alt={`Housekeeping and Cleaning Services for ${sector.title}`}
                loading="lazy"
                className="w-full h-full object-cover object-center"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 3. HOW WE SOURCE & DEPLOY <SECTOR> STAFF (6-STEP PO FLOW) */}
      <section className="w-full py-8 sm:py-10 bg-[#FAF8FC]">
        <div className="container-custom space-y-6">
          <div className="space-y-1">
            <h2 className="text-2xl sm:text-3xl font-heading font-extrabold text-[#1E1B4B] tracking-tight">
              {model.howHeading}
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 text-left">
              From campus to workplace &mdash; a structured and quality-driven approach.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-4 lg:gap-2.5 items-stretch">
            {SIX_STEP_FLOW.map((item, idx) => {
              const Icon = item.icon;
              return (
                <div key={item.step} className="flex items-stretch">
                  <div className="flex-1 bg-white rounded-2xl border border-slate-200/80 shadow-sm p-4 flex flex-col gap-2">
                    <div className="w-9 h-9 rounded-xl bg-[#F3EAF3] text-[#3B0764] flex items-center justify-center">
                      <Icon className="w-4 h-4" />
                    </div>
                    <h3 className="text-xs sm:text-[13px] font-heading font-bold text-[#1E1B4B] leading-snug">
                      {item.step} {item.title}
                    </h3>
                    <p className="text-[11px] text-slate-600 leading-relaxed text-left">
                      {item.desc}
                    </p>
                  </div>
                  {idx < SIX_STEP_FLOW.length - 1 && (
                    <div className="hidden lg:flex items-center justify-center pl-1.5 -mr-1 text-[#D4AF37] flex-shrink-0">
                      <ArrowRight className="w-3.5 h-3.5" />
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. STAFF SOURCING CHANNELS (WHERE WE SOURCE TALENT) */}
      <section className="w-full py-8 sm:py-10 bg-white">
        <div className="container-custom space-y-5">
          <div>
            <h2 className="text-xl sm:text-2xl font-heading font-extrabold text-[#1E1B4B] tracking-tight">
              Our Institution Network
            </h2>
            <p className="text-xs sm:text-sm font-semibold text-slate-500 text-left">
              (Where We Identify &amp; Recruit Eligible Talent with Candidate Consent)
            </p>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
            {model.sourcingChannels.map((ch) => (
              <div
                key={ch.title}
                className="bg-white rounded-2xl border border-slate-200/80 shadow-sm overflow-hidden"
              >
                <div className="aspect-[16/10] w-full overflow-hidden bg-slate-100">
                  <img
                    src={ch.image}
                    alt={ch.title}
                    loading="lazy"
                    className="w-full h-full object-cover object-center"
                  />
                </div>
                <div className="p-3.5 text-center text-xs sm:text-sm font-bold text-[#1E1B4B]">
                  {ch.title}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. TRAINING & SKILL DEVELOPMENT (3 CARDS) */}
      <section className="w-full py-8 sm:py-10 bg-[#F6F2FA]">
        <div className="container-custom space-y-5">
          <h2 className="text-xl sm:text-2xl font-heading font-extrabold text-[#1E1B4B] tracking-tight">
            Training &amp; Skill Development
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
            {model.trainingCards.map((tr) => (
              <div
                key={tr.title}
                className="bg-white rounded-2xl border border-slate-200/80 shadow-sm overflow-hidden"
              >
                <div className="aspect-[16/9] w-full overflow-hidden bg-slate-100">
                  <img
                    src={tr.image}
                    alt={tr.title}
                    loading="lazy"
                    className="w-full h-full object-cover object-center"
                  />
                </div>
                <div className="p-4 text-center text-xs sm:text-sm font-bold text-[#1E1B4B]">
                  {tr.title}
                </div>
              </div>
            ))}
          </div>

          {normalizedKey === 'hospitals' && (
            <div className="rounded-2xl bg-white border border-[#D4AF37]/60 px-5 py-3.5 flex items-start gap-3 shadow-sm">
              <ShieldCheck className="w-5 h-5 text-[#3B0764] flex-shrink-0 mt-0.5" />
              <p className="text-xs sm:text-sm text-slate-700 leading-relaxed text-left">
                <span className="font-bold text-[#3B0764]">Mandatory Nursing &amp; Clinical Licensing Compliance:</span>{' '}
                For hospital nurses and clinical personnel, recognized qualifications, applicable registration, and clinical competency verification are strictly mandatory. Training alone cannot replace professional licensing.
              </p>
            </div>
          )}
        </div>
      </section>

      {/* 6. END-TO-END FLOW AT A GLANCE */}
      <section className="w-full py-6 sm:py-8 bg-white">
        <div className="container-custom">
          <div className="bg-[#FAF5EB] rounded-3xl border border-[#E8DCC4]/80 p-6 sm:p-8">
            <h2 className="text-lg sm:text-xl font-heading font-extrabold text-[#1E1B4B] mb-6">
              End-to-End Flow &ndash; At a Glance
            </h2>

            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 items-center">
              {AT_A_GLANCE_STEPS.map((st, idx) => {
                const Icon = st.icon;
                return (
                  <div key={st.title} className="flex items-center gap-3">
                    <div className="flex-1 flex flex-col items-center text-center space-y-1.5">
                      <div className="w-12 h-12 rounded-2xl bg-white border border-[#E8DCC4] text-[#3B0764] flex items-center justify-center shadow-sm">
                        <Icon className="w-5 h-5" />
                      </div>
                      <div className="text-xs sm:text-sm font-bold text-[#1E1B4B]">
                        {renderWithBrandWordmark(st.title)}
                      </div>
                      <div className="text-[11px] text-slate-600">
                        {st.subtitle}
                      </div>
                    </div>
                    {idx < AT_A_GLANCE_STEPS.length - 1 && (
                      <ArrowRight className="hidden lg:block w-5 h-5 text-[#D4AF37] flex-shrink-0" />
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 7. OTHER SECTORS WE SERVE */}
      <section className="w-full py-8 sm:py-10 bg-white">
        <div className="container-custom space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className="w-full sm:w-auto sm:mr-auto whitespace-nowrap text-xl sm:text-2xl font-heading font-extrabold text-[#1E1B4B] tracking-tight">
              Other Sectors We Serve
            </h2>
            <Link
              to="/sectors"
              className="text-xs sm:text-sm font-bold text-[#3B0764] hover:text-brand-orange inline-flex items-center"
            >
              <span>View All Sectors</span>
              <ArrowRight className="w-4 h-4 ml-1" />
            </Link>
            <div className="flex gap-2">
              <button
                type="button"
                aria-label="Previous sector"
                onClick={() => scrollSectors(-1)}
                className="grid h-10 w-10 place-items-center rounded-full bg-[#3B0764] text-white hover:bg-[#240046]"
              >
                <ChevronLeft size={18} />
              </button>
              <button
                type="button"
                aria-label="Next sector"
                onClick={() => scrollSectors(1)}
                className="grid h-10 w-10 place-items-center rounded-full bg-[#3B0764] text-white hover:bg-[#240046]"
              >
                <ChevronRight size={18} />
              </button>
            </div>
          </div>

          <div
            key={normalizedKey}
            ref={sectorsRef}
            className="grid grid-flow-col auto-cols-[calc((100%_-_1rem)/2)] sm:auto-cols-[calc((100%_-_2rem)/3)] lg:auto-cols-[calc((100%_-_5rem)/6)] gap-4 overflow-x-auto no-scrollbar snap-x snap-mandatory motion-safe:scroll-smooth py-2"
          >
            {otherSectors.map((os) => (
              <Link
                key={os.id}
                to={`/sectors/${os.id}`}
                className="group relative snap-start rounded-2xl overflow-hidden aspect-[4/4.5] shadow-sm hover:shadow-lg transition-all duration-300 hover:-translate-y-1 bg-[#1E1B4B]"
              >
                <img
                  src={os.image}
                  alt={os.title}
                  loading="lazy"
                  className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#240046]/90 via-[#240046]/20 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-3 text-center">
                  <span className="text-xs font-bold text-white">
                    {os.title}
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

    </div>
  );
}
