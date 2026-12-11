import React from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Wrench,
  Building2,
  Droplets,
  Bell,
  ShieldCheck,
  HeartHandshake,
  Layers,
  Sparkles,
  ClipboardCheck,
  FileText,
  Settings,
  Users,
  Search,
  BarChart3,
  RefreshCw,
  Download,
  Factory,
  HeartPulse,
  Plane,
  GraduationCap,
  ShoppingBag,
  Utensils,
  Server,
} from 'lucide-react';
import { servicesData } from '../data/servicesData';
import ContactForm from '../components/sections/ContactForm';

import servicesHeroImg from '../assets/hero/hero-retail-active.jpg';
import ifmImg from '../assets/housekeeping/housekeeping-commercial-cleaner.jpg';
import pharmaImg from '../assets/hero/hero-pharma-active.jpg';
import hospitalImg from '../assets/hero/hero-healthcare-active.jpg';
import hotelImg from '../assets/hero/hero-hotel-active.jpg';
import industrialImg from '../assets/sectors/sector-manufacturing.jpg';
import housekeepingImg from '../assets/housekeeping/housekeeping-janitorial-machine.jpg';
import hvacImg from '../assets/sectors/sector-data-centres.jpg';
import engineeringImg from '../assets/qhse/qhse-safety-audit.jpg';
import cleaningImg from '../assets/housekeeping/housekeeping-hotel-room.jpg';
import consultancyImg from '../assets/sectors/commercial-receptionist.jpg';

import manufacturingImg from '../assets/sectors/sector-manufacturing.jpg';
import healthcareImg from '../assets/hero/hero-healthcare-active.jpg';
import aviationImg from '../assets/news/aviation-global-services.jpg';
import commercialImg from '../assets/sectors/sector-commercial.jpg';
import educationImg from '../assets/sectors/sector-education.jpg';
import retailImg from '../assets/hero/hero-retail-active.jpg';
import hospitalityImg from '../assets/hero/hero-hotel-active.jpg';
import dataCentresImg from '../assets/sectors/sector-data-centres.jpg';

const SERVICE_CARD_MEDIA = {
  'integrated-facility-management': { icon: Building2, image: ifmImg },
  'pharmaceutical-facility-management': { icon: ShieldCheck, image: pharmaImg },
  'hospital-facility-management': { icon: HeartHandshake, image: hospitalImg },
  'hotel-facility-management': { icon: Bell, image: hotelImg },
  'industrial-commercial-facility-management': { icon: Layers, image: industrialImg },
  'housekeeping-technical-maintenance': { icon: Sparkles, image: housekeepingImg },
  'hvac-electrical-mechanical-maintenance': { icon: Wrench, image: hvacImg },
  'engineering-services-project-management': { icon: ClipboardCheck, image: engineeringImg },
  'cleaning-sanitisation-hygiene': { icon: Droplets, image: cleaningImg },
  'consultancy-facility-operations': { icon: FileText, image: consultancyImg },
};

const trustPillars = [
  {
    icon: Settings,
    title: 'Single-Window Support',
    subtitle: 'Multiple facility needs, one partner',
  },
  {
    icon: Building2,
    title: 'Trained & Compliant Teams',
    subtitle: 'Skilled, verified and job-ready workforce',
  },
  {
    icon: ShieldCheck,
    title: 'Sector-Specific Solutions',
    subtitle: 'Tailored for your industry',
  },
  {
    icon: Users,
    title: 'Reliable & Scalable',
    subtitle: 'From single sites to multi-location operations',
  },
];

const deliverySteps = [
  { title: 'Understand Requirements', icon: ClipboardCheck },
  { title: 'Site Assessment & Planning', icon: Search },
  { title: 'Resource Deployment', icon: Users },
  { title: 'Service Execution', icon: Settings },
  { title: 'Monitoring & Reporting', icon: BarChart3 },
  { title: 'Continuous Improvement', icon: RefreshCw },
];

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

export default function Services() {
  return (
    <div className="w-full flex flex-col flex-1 bg-white">
      {/* 1. SPLIT CURVED HERO + OVERLAPPING 4-PILLAR TRUST BAR */}
      <section className="w-full bg-white pb-6 sm:pb-8 overflow-visible">
        <div className="relative w-full bg-gradient-to-br from-[#2B0548] via-[#3B0764] to-[#531285] overflow-hidden min-h-[320px] sm:min-h-[360px] flex items-center">
          {/* Right-Side Active Team Photo with Curved Gold Edge */}
          <div className="hidden lg:block absolute top-0 right-0 bottom-0 w-[56%] z-0">
            <img
              src={servicesHeroImg}
              alt="NEXAAGEN Workforce and Facility Management Teams"
              className="w-full h-full object-cover object-[center_22%]"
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

          {/* Mobile/Tablet Subtle Background */}
          <div className="lg:hidden absolute inset-0 z-0 opacity-25">
            <img
              src={servicesHeroImg}
              alt="NEXAAGEN Services"
              className="w-full h-full object-cover object-center"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#240046] via-[#3B0764]/90 to-[#3B0764]/75" />
          </div>

          {/* Foreground Content */}
          <div className="container-custom relative z-20 py-8 sm:py-10 pb-14 sm:pb-16">
            <div className="max-w-[580px] space-y-3.5 sm:space-y-4">
              <div className="text-xs text-slate-300 font-medium flex items-center gap-1.5">
                <Link to="/" className="hover:text-white transition-colors">
                  Home
                </Link>
                <span>&gt;</span>
                <span className="text-[#E5C158] font-semibold">Our Services</span>
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-[44px] font-heading font-extrabold text-white tracking-tight leading-tight">
                Our <span className="text-[#E5C158]">Services</span>
              </h1>

              <p className="text-slate-100/90 text-xs sm:text-sm lg:text-base leading-relaxed text-left">
                A comprehensive range of integrated facility management and support services that keep your workplaces safe, efficient and industry-ready.
              </p>

              <div className="pt-1 flex flex-wrap items-center gap-3">
                <a
                  href="#contact-form"
                  className="inline-flex items-center justify-center px-5 sm:px-6 py-2.5 sm:py-3 rounded-full bg-gradient-to-r from-[#F3E2B8] to-[#D4AF37] hover:from-[#E5C158] hover:to-[#C59B27] text-[#240046] font-bold text-xs sm:text-sm shadow-lg transition-all duration-200"
                >
                  <span>Request a Service</span>
                  <ArrowRight className="w-4 h-4 ml-1.5" />
                </a>

                <Link
                  to="/a-z-of-spaces-and-places"
                  className="inline-flex items-center justify-center px-5 sm:px-6 py-2.5 sm:py-3 rounded-full border border-white/40 bg-white/10 hover:bg-white/20 text-white font-semibold text-xs sm:text-sm backdrop-blur-sm transition-all duration-200"
                >
                  <Download className="w-4 h-4 mr-1.5" />
                  <span>A-Z of Places We Service</span>
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Overlapping 4-Pillar Trust Bar */}
        <div className="container-custom relative z-30 -mt-8 sm:-mt-9">
          <div className="bg-white rounded-2xl shadow-[0_12px_36px_-8px_rgba(36,0,70,0.14)] border border-slate-100 px-4 sm:px-6 py-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-0 lg:divide-x lg:divide-slate-200/80">
              {trustPillars.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.title}
                    className="flex items-center gap-3 lg:px-5 first:lg:pl-1 last:lg:pr-1"
                  >
                    <div className="w-10 h-10 rounded-xl bg-[#F3EAF3] text-[#3B0764] flex items-center justify-center flex-shrink-0">
                      <Icon className="w-5 h-5" />
                    </div>
                    <div className="min-w-0">
                      <div className="text-sm font-bold text-[#1E1B4B] leading-tight">
                        {item.title}
                      </div>
                      <div className="text-xs text-slate-500 mt-0.5 leading-snug">
                        {item.subtitle}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 2. OUR SERVICE PORTFOLIO (4-COLUMN PHOTO CARDS GRID) */}
      <section className="w-full py-8 sm:py-10 bg-white">
        <div className="container-custom space-y-7">
          <div className="text-left max-w-3xl space-y-1.5">
            <div className="flex items-center gap-2.5">
              <span className="h-px w-6 bg-[#D4AF37]" />
              <span className="text-[11px] font-bold uppercase tracking-widest text-[#3B0764]">
                OUR SERVICE PORTFOLIO
              </span>
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-heading font-extrabold text-[#1E1B4B] tracking-tight text-left">
              Integrated Facility &amp; Support Services
            </h2>
            <p className="text-xs sm:text-sm lg:text-base text-slate-600 text-left">
              End-to-end services to manage people, places and critical operations efficiently.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {servicesData.map((svc) => {
              const media = SERVICE_CARD_MEDIA[svc.id] || {
                icon: Building2,
                image: ifmImg,
              };
              const Icon = media.icon;
              return (
                <Link
                  key={svc.id}
                  to={`/services/${svc.id}`}
                  className="group bg-white rounded-2xl border border-slate-200/80 shadow-[0_6px_22px_-8px_rgba(30,27,75,0.1)] hover:shadow-[0_14px_30px_-8px_rgba(59,7,100,0.16)] overflow-hidden flex flex-col justify-between transition-all duration-300 hover:-translate-y-1"
                >
                  <div>
                    <div className="relative aspect-[16/10] w-full overflow-hidden bg-slate-100">
                      <img
                        src={media.image}
                        alt={svc.title}
                        loading="lazy"
                        className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                      />
                    </div>

                    <div className="px-5 pb-4 pt-0 relative">
                      <div className="w-11 h-11 rounded-xl bg-white border border-slate-200 shadow-md flex items-center justify-center text-[#3B0764] -mt-5 relative z-10 mb-3 group-hover:bg-[#3B0764] group-hover:text-white transition-colors">
                        <Icon className="w-5 h-5" />
                      </div>

                      <h3 className="text-base font-heading font-bold text-[#1E1B4B] group-hover:text-[#3B0764] leading-snug">
                        {svc.title}
                      </h3>

                      <p className="mt-1.5 text-xs text-slate-600 leading-relaxed text-left line-clamp-3">
                        {svc.tagline || svc.overview}
                      </p>
                    </div>
                  </div>

                  <div className="px-5 pb-4 pt-1">
                    <span className="inline-flex items-center text-xs font-bold text-[#3B0764] group-hover:text-brand-orange transition-colors">
                      <span>Explore Service</span>
                      <ArrowRight className="w-3.5 h-3.5 ml-1 group-hover:translate-x-0.5 transition-transform" />
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. OUR APPROACH — HOW WE DELIVER OUR SERVICES (6-STEP STRIP) */}
      <section className="w-full py-6 sm:py-8 bg-white">
        <div className="container-custom">
          <div className="bg-[#F6F2FA] rounded-3xl border border-[#E5DAF0] p-6 sm:p-8 lg:p-9">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
              <div className="lg:col-span-3 space-y-2 text-left">
                <div className="flex items-center gap-2">
                  <span className="h-px w-5 bg-[#D4AF37]" />
                  <span className="text-[11px] font-bold uppercase tracking-widest text-[#3B0764]">
                    OUR APPROACH
                  </span>
                </div>
                <h2 className="text-xl sm:text-2xl font-heading font-extrabold text-[#1E1B4B] leading-tight text-left">
                  How We Deliver Our Services
                </h2>
                <p className="text-xs text-slate-600 leading-relaxed text-left">
                  A structured and transparent approach to meet your facility and workforce requirements.
                </p>
              </div>

              <div className="lg:col-span-9 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5">
                {deliverySteps.map((st, idx) => {
                  const Icon = st.icon;
                  return (
                    <div key={st.title} className="flex items-center gap-1.5">
                      <div className="flex-1 bg-white rounded-2xl border border-slate-200/80 shadow-sm p-3.5 flex flex-col items-center text-center gap-2 min-h-[104px] justify-center">
                        <div className="w-9 h-9 rounded-xl bg-[#F3EAF3] text-[#3B0764] flex items-center justify-center">
                          <Icon className="w-4 h-4" />
                        </div>
                        <div className="text-[11px] font-bold text-[#1E1B4B] leading-snug">
                          {st.title}
                        </div>
                      </div>
                      {idx < deliverySteps.length - 1 && (
                        <ArrowRight className="hidden lg:block w-3.5 h-3.5 text-[#D4AF37] flex-shrink-0" />
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. SERVICES ACROSS KEY SECTORS */}
      <section className="w-full py-8 sm:py-10 bg-white">
        <div className="container-custom space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
            <div className="text-left space-y-1">
              <div className="flex items-center gap-2">
                <span className="h-px w-6 bg-[#D4AF37]" />
                <span className="text-[11px] font-bold uppercase tracking-widest text-[#3B0764]">
                  WHERE WE WORK
                </span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-heading font-bold text-[#1E1B4B] tracking-tight text-left">
                Services Across Key Sectors
              </h2>
            </div>

            <Link
              to="/sectors"
              className="inline-flex items-center text-xs sm:text-sm font-bold text-[#3B0764] hover:text-brand-orange self-start sm:self-auto"
            >
              <span>Explore All Sectors</span>
              <ArrowRight className="w-4 h-4 ml-1" />
            </Link>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-3 sm:gap-3.5">
            {sectorCards.map((sec) => {
              const Icon = sec.icon;
              return (
                <Link
                  key={sec.id}
                  to={`/sectors/${sec.id}`}
                  className="group relative rounded-2xl overflow-hidden aspect-[4/5] shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-1 bg-[#1E1B4B]"
                >
                  <img
                    src={sec.image}
                    alt={sec.title}
                    loading="lazy"
                    className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0A1633]/90 via-[#0A1633]/25 to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 p-3 flex flex-col items-center text-center gap-1.5">
                    <div className="w-7 h-7 rounded-lg bg-white/15 backdrop-blur-sm border border-white/25 text-white flex items-center justify-center group-hover:bg-[#D4AF37] group-hover:text-[#240046] transition-colors">
                      <Icon className="w-3.5 h-3.5" />
                    </div>
                    <span className="text-xs font-bold text-white leading-tight">
                      {sec.title}
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. SPLIT CURVED CTA BANNER */}
      <section className="w-full py-6 sm:py-8 bg-white">
        <div className="container-custom">
          <div className="relative rounded-3xl overflow-hidden bg-gradient-to-r from-[#2B0548] via-[#3B0764] to-[#531285] shadow-xl min-h-[210px] sm:min-h-[240px] flex items-center">
            <div className="hidden md:block absolute top-0 left-0 bottom-0 w-[40%] z-0">
              <img
                src={consultancyImg}
                alt="NEXAAGEN Advisory and Operations Team"
                loading="lazy"
                className="w-full h-full object-cover object-center"
              />
              <svg
                viewBox="0 0 140 300"
                preserveAspectRatio="none"
                className="absolute inset-y-0 -right-1 h-full w-24 z-10 pointer-events-none"
              >
                <path
                  d="M140,0 L45,0 C110,95 110,205 20,300 L140,300 Z"
                  fill="#3B0764"
                />
                <path
                  d="M45,0 C110,95 110,205 20,300"
                  fill="none"
                  stroke="#D4AF37"
                  strokeWidth="6"
                />
              </svg>
            </div>

            <div className="relative z-20 w-full md:pl-[42%] p-6 sm:p-10 flex flex-col justify-center">
              <div className="max-w-xl space-y-3">
                <h2 className="text-2xl sm:text-3xl font-heading font-extrabold text-white tracking-tight leading-tight text-left">
                  Need a Facility or Workforce Solution?
                </h2>
                <p className="text-slate-200 text-xs sm:text-sm leading-relaxed text-left">
                  Tell us your requirement. Our team will design the right service model for your organisation.
                </p>
                <div className="pt-1">
                  <a
                    href="#contact-form"
                    className="inline-flex items-center justify-center px-6 py-3 rounded-full bg-gradient-to-r from-[#F3E2B8] to-[#D4AF37] hover:from-[#E5C158] hover:to-[#C59B27] text-[#240046] font-bold text-xs sm:text-sm shadow-lg transition-all duration-200"
                  >
                    <span>Request a Service</span>
                    <ArrowRight className="w-4 h-4 ml-1.5" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. CONTACT / SERVICE REQUEST FORM */}
      <ContactForm
        title="Request a Facility or Workforce Service"
        subtitle="Select your sector and required service to receive a tailored deployment and commercial proposal."
      />
    </div>
  );
}
