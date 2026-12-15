import React from 'react';
import {
  Building2,
  ClipboardCheck,
  GraduationCap,
  CalendarRange,
  Headphones,
  LifeBuoy,
  ArrowRight,
} from 'lucide-react';

import campusImg from '../../assets/workforce/workforce-education.jpg';
import onSiteImg from '../../assets/hero/hero-slide-5.jpg';

const trustPillars = [
  {
    title: 'Institution-Based Talent Sourcing',
    text: 'Candidates sourced directly from partner colleges and skill institutes.',
    icon: Building2,
  },
  {
    title: 'Structured Screening Process',
    text: 'Verified identity, documents and role-fit before anyone is deployed.',
    icon: ClipboardCheck,
  },
  {
    title: 'Industry-Oriented Training',
    text: 'Sector-specific skills, safety and service etiquette from day one.',
    icon: GraduationCap,
  },
  {
    title: 'Requirement-Based Workforce Planning',
    text: 'Headcount, shifts and skill mix planned around your site needs.',
    icon: CalendarRange,
  },
  {
    title: 'Dedicated Client Coordination',
    text: 'A single point of contact who knows your site and your people.',
    icon: Headphones,
  },
  {
    title: 'Ongoing Workforce Support',
    text: 'Replacements, refresher training and performance follow-up.',
    icon: LifeBuoy,
  },
];

export default function WhyNexaagenSection() {
  return (
    <section className="w-full py-14 sm:py-20 bg-white overflow-hidden" aria-label="Why NEXAAGEN">
      <div className="container-custom">
        <div className="grid lg:grid-cols-[0.9fr_1.1fr] gap-10 lg:gap-14 items-center">
          {/* Left: campus-to-site visual */}
          <div className="relative pb-10 sm:pb-14 pr-6 sm:pr-14">
            <div className="relative z-10 rounded-3xl overflow-hidden aspect-[4/5] sm:aspect-square lg:aspect-[1/1.05] shadow-[0_30px_60px_-30px_rgba(30,27,75,0.45)]">
              <img
                src={campusImg}
                alt="Nexaagen recruits on a partner institution campus"
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover object-[center_35%]"
              />
              <span className="absolute inset-0 bg-gradient-to-b from-[#1A0B2E]/70 via-transparent to-transparent" />
              <div className="absolute left-5 top-5 sm:left-7 sm:top-7">
                <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#E5C158]">Step one</span>
                <p className="!text-left mt-1 text-lg sm:text-xl font-heading font-bold text-white">From the campus&hellip;</p>
              </div>
            </div>

            {/* Inset: on-site deployment */}
            <div className="absolute z-20 right-0 bottom-0 w-[52%] rounded-2xl overflow-hidden border-4 border-white shadow-[0_24px_50px_-20px_rgba(30,27,75,0.55)]">
              <div className="relative aspect-[4/3]">
                <img
                  src={onSiteImg}
                  alt="Trained technicians working on an industrial site"
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover"
                />
                <span className="absolute inset-0 bg-gradient-to-t from-[#1A0B2E]/85 via-transparent to-transparent" />
                <p className="!text-left absolute left-4 bottom-3 text-sm sm:text-base font-heading font-bold text-white">
                  &hellip;to your site.
                </p>
              </div>
            </div>

            {/* Gold accent */}
            <span aria-hidden="true" className="absolute -top-4 -left-4 w-24 h-24 rounded-3xl border-2 border-[#D4AF37]/50 z-0" />
          </div>

          {/* Right: header + 6 pillars */}
          <div>
            <div className="flex items-center gap-2.5">
              <span className="h-px w-8 bg-[#D4AF37]" />
              <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#3B0764]">Why Nexaagen</span>
            </div>
            <h2 className="mt-3 text-3xl sm:text-4xl font-heading font-bold text-[#1E1B4B] tracking-tight leading-tight">
              Your Trusted <span className="text-[#A8771F]">Workforce Partner</span>
            </h2>
            <p className="!text-left mt-4 max-w-xl text-sm sm:text-base text-slate-600 leading-relaxed">
              Every person we deploy is sourced, screened, trained and supported through one accountable process.
            </p>

            <ul className="mt-8 grid sm:grid-cols-2 gap-x-8 gap-y-6">
              {trustPillars.map((pillar, i) => {
                const Icon = pillar.icon;
                return (
                  <li key={pillar.title} className="group flex gap-4">
                    <div className="relative flex-shrink-0">
                      <div className="w-12 h-12 rounded-xl bg-[#F3EAF3] text-[#3B0764] flex items-center justify-center transition-colors duration-300 group-hover:bg-gradient-to-br group-hover:from-[#3B0764] group-hover:to-[#5B1A9A] group-hover:text-[#F3E2B8]">
                        <Icon className="w-5 h-5" />
                      </div>
                      <span className="absolute -top-2 -right-2 w-5 h-5 rounded-full bg-[#E5C158] text-[#240046] text-[10px] font-extrabold flex items-center justify-center ring-2 ring-white">
                        {i + 1}
                      </span>
                    </div>
                    <div className="min-w-0 border-b border-slate-100 pb-5 flex-1">
                      <h3 className="text-base font-bold text-[#1E1B4B] leading-snug">{pillar.title}</h3>
                      <p className="!text-left mt-1 text-sm text-slate-600 leading-relaxed">{pillar.text}</p>
                    </div>
                  </li>
                );
              })}
            </ul>

            <a
              href="#contact-form"
              className="group mt-8 inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-[#3B0764] hover:bg-[#240046] text-white font-semibold text-sm transition-colors"
            >
              Talk to our workforce team
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
