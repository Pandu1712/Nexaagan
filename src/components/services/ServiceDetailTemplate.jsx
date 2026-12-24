import React from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  CheckCircle2,
  ClipboardCheck,
  GraduationCap,
  ShieldCheck,
  Users,
  Briefcase,
  Settings,
} from 'lucide-react';
import {
  SERVICE_DETAIL_MODELS,
  SHARED_DELIVERY_METHODOLOGY,
} from '../../data/serviceDetailModelsData';

export default function ServiceDetailTemplate({ service }) {
  const model =
    SERVICE_DETAIL_MODELS[service.id] ||
    SERVICE_DETAIL_MODELS['integrated-facility-management'];

  const heroImage = service.heroImage;

  return (
    <div className="w-full flex flex-col flex-1 bg-white">
      {/* 1. HERO SECTION */}
      <section className="w-full bg-white pb-6 sm:pb-8 overflow-visible">
        <div className="relative w-full bg-[#3B0764] overflow-hidden min-h-0 lg:min-h-[340px] flex flex-col lg:flex-row lg:items-center">
          <div className="hidden lg:block absolute top-0 right-0 bottom-0 w-[54%] z-0">
            <img
              src={heroImage}
              alt={service.imageAlt}
              loading="eager"
              fetchpriority="high"
              className="w-full h-full object-cover"
              style={{ objectPosition: service.heroImagePosition || 'center 22%' }}
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#3B0764]/50 via-transparent to-transparent" />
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
              src={heroImage}
              alt={service.imageAlt}
              className="w-full h-full object-cover"
              style={{ objectPosition: service.heroImagePosition || 'center 22%' }}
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

          <div className="container-custom relative z-20 py-8 sm:py-10">
            <div className="max-w-[600px] space-y-3.5 sm:space-y-4">
              <div className="text-xs text-slate-300 font-medium flex flex-wrap items-center gap-1.5">
                <Link to="/" className="hover:text-white transition-colors">
                  Home
                </Link>
                <span>&gt;</span>
                <Link to="/services" className="hover:text-white transition-colors">
                  Our Services
                </Link>
                <span>&gt;</span>
                <span className="text-[#E5C158] font-semibold">
                  {service.shortTitle || service.title}
                </span>
              </div>

              {service.category && (
                <span className="inline-flex items-center px-3 py-1 rounded-full bg-white/10 border border-white/20 text-[#F3E2B8] text-[11px] font-bold uppercase tracking-wider">
                  {service.category}
                </span>
              )}

              <h1 className="text-2xl sm:text-3xl lg:text-[40px] font-heading font-extrabold text-white tracking-tight leading-tight">
                {service.title}
              </h1>

              <p className="text-slate-100/90 text-xs sm:text-sm lg:text-base leading-relaxed text-left">
                {service.tagline}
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
                  to="/services"
                  className="inline-flex items-center justify-center px-5 sm:px-6 py-2.5 sm:py-3 rounded-full border border-white/40 bg-white/10 hover:bg-white/20 text-white font-semibold text-xs sm:text-sm backdrop-blur-sm transition-all duration-200"
                >
                  All Services
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. SERVICE OVERVIEW + 3. SERVICE SCOPE */}
      <section className="w-full py-8 sm:py-10 bg-white">
        <div className="container-custom grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Overview */}
          <div className="lg:col-span-6 space-y-3 text-left">
            <div className="flex items-center gap-2">
              <span className="h-px w-6 bg-[#D4AF37]" />
              <span className="text-[11px] font-bold uppercase tracking-widest text-[#3B0764]">
                SERVICE OVERVIEW
              </span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-heading font-bold text-[#1E1B4B] tracking-tight text-left">
              Overview &amp; Operational Purpose
            </h2>
            <p className="text-xs sm:text-sm lg:text-base text-slate-600 leading-relaxed text-left">
              {service.overview}
            </p>
          </div>

          {/* Scope */}
          <div className="lg:col-span-6 bg-[#FAF8FC] rounded-2xl border border-slate-200/80 p-6 space-y-4">
            <div className="flex items-center gap-2">
              <ClipboardCheck className="w-4 h-4 text-[#3B0764]" />
              <h3 className="text-base sm:text-lg font-heading font-bold text-[#1E1B4B]">
                Service Scope
              </h3>
            </div>
            <ul className="space-y-2.5">
              {model.scope.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-700"
                >
                  <CheckCircle2 className="w-4 h-4 text-[#C99B3B] flex-shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* 4. RELATED WORKFORCE CATEGORIES + 5. QUALIFICATION & SKILL REQUIREMENTS */}
      <section className="w-full py-8 sm:py-10 bg-[#FAF8FC]">
        <div className="container-custom grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Related Workforce Categories */}
          <div className="lg:col-span-6 bg-white rounded-2xl border border-slate-200/80 p-6 shadow-sm space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-[#F3EAF3] text-[#3B0764] flex items-center justify-center">
                <Users className="w-4 h-4" />
              </div>
              <div>
                <div className="text-[10px] font-bold uppercase tracking-widest text-[#3B0764]">
                  MANPOWER DEPLOYED
                </div>
                <h2 className="text-lg sm:text-xl font-heading font-bold text-[#1E1B4B]">
                  Related Workforce Categories
                </h2>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {model.workforceCategories.map((role) => (
                <div
                  key={role}
                  className="flex items-center gap-2 p-3 rounded-xl bg-[#FAF8FC] border border-slate-200/70 text-xs sm:text-sm font-semibold text-[#1E1B4B]"
                >
                  <Briefcase className="w-4 h-4 text-[#C99B3B] flex-shrink-0" />
                  <span>{role}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Qualification & Skill Requirements */}
          <div className="lg:col-span-6 bg-white rounded-2xl border border-slate-200/80 p-6 shadow-sm space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-[#F3EAF3] text-[#3B0764] flex items-center justify-center">
                <ShieldCheck className="w-4 h-4" />
              </div>
              <div>
                <div className="text-[10px] font-bold uppercase tracking-widest text-[#3B0764]">
                  ELIGIBILITY &amp; STANDARDS
                </div>
                <h2 className="text-lg sm:text-xl font-heading font-bold text-[#1E1B4B]">
                  Qualification &amp; Skill Requirements
                </h2>
              </div>
            </div>

            <ul className="space-y-3">
              {model.qualifications.map((req) => (
                <li
                  key={req}
                  className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-700 leading-relaxed"
                >
                  <CheckCircle2 className="w-4 h-4 text-[#3B0764] flex-shrink-0 mt-0.5" />
                  <span>{req}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* 6. TALENT SOURCING & SCREENING + 7. TRAINING & READINESS PROCESS */}
      <section className="w-full py-8 sm:py-10 bg-white">
        <div className="container-custom grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-[#FAF5EB] rounded-2xl border border-[#E8DCC4] p-6 space-y-3 text-left">
            <div className="flex items-center gap-2">
              <GraduationCap className="w-5 h-5 text-[#3B0764]" />
              <h2 className="text-lg sm:text-xl font-heading font-bold text-[#1E1B4B]">
                Talent Sourcing &amp; Screening Approach
              </h2>
            </div>
            <p className="text-xs sm:text-sm text-slate-700 leading-relaxed text-left">
              {model.sourcingApproach}
            </p>
          </div>

          <div className="bg-[#F6F2FA] rounded-2xl border border-[#E5DAF0] p-6 space-y-3 text-left">
            <div className="flex items-center gap-2">
              <Settings className="w-5 h-5 text-[#3B0764]" />
              <h2 className="text-lg sm:text-xl font-heading font-bold text-[#1E1B4B]">
                Training &amp; Readiness Process
              </h2>
            </div>
            <p className="text-xs sm:text-sm text-slate-700 leading-relaxed text-left">
              {model.trainingProcess}
            </p>
          </div>
        </div>
      </section>

      {/* 8. SERVICE DELIVERY METHODOLOGY (6-STEP) */}
      <section className="w-full py-8 sm:py-10 bg-[#FAF8FC]">
        <div className="container-custom space-y-6">
          <div className="text-left space-y-1.5">
            <div className="flex items-center gap-2">
              <span className="h-px w-6 bg-[#D4AF37]" />
              <span className="text-[11px] font-bold uppercase tracking-widest text-[#3B0764]">
                DELIVERY FRAMEWORK
              </span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-heading font-bold text-[#1E1B4B] tracking-tight text-left">
              Service Delivery Methodology
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-3.5">
            {SHARED_DELIVERY_METHODOLOGY.map((step) => (
              <div
                key={step.step}
                className="bg-white rounded-2xl border border-slate-200/80 p-4 shadow-sm flex flex-col gap-2"
              >
                <span className="text-xs font-extrabold text-[#C99B3B]">
                  Step {step.step}
                </span>
                <h3 className="text-sm font-heading font-bold text-[#1E1B4B] leading-snug">
                  {step.title}
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed text-left">
                  {step.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 9. REQUEST A SERVICE CTA + FORM */}
      <section className="w-full py-6 sm:py-8 bg-white">
        <div className="container-custom">
          <div className="rounded-3xl bg-gradient-to-r from-[#2B0548] via-[#3B0764] to-[#531285] p-6 sm:p-9 flex flex-col md:flex-row md:items-center justify-between gap-5 shadow-xl">
            <div className="space-y-2 max-w-2xl">
              <h2 className="text-xl sm:text-2xl lg:text-3xl font-heading font-extrabold text-white text-left">
                Ready to Discuss {service.shortTitle || service.title}?
              </h2>
              <p className="text-xs sm:text-sm text-slate-200 leading-relaxed text-left">
                Share your site location, shift requirements, and headcount to receive a structured service and staffing proposal.
              </p>
            </div>
            <a
              href="#contact-form"
              className="inline-flex items-center justify-center px-6 py-3 rounded-full bg-gradient-to-r from-[#F3E2B8] to-[#D4AF37] hover:from-[#E5C158] hover:to-[#C59B27] text-[#240046] font-bold text-xs sm:text-sm shadow-lg transition-all whitespace-nowrap self-start md:self-auto"
            >
              <span>Request a Service</span>
              <ArrowRight className="w-4 h-4 ml-1.5" />
            </a>
          </div>
        </div>
      </section>

    </div>
  );
}
