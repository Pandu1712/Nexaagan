import React from 'react';
import {
  Building2,
  ClipboardCheck,
  BarChart3,
  Users,
  Headphones,
  ShieldCheck,
} from 'lucide-react';

import sourcingImg from '../../assets/workforce/workforce-education.jpg';
import screeningImg from '../../assets/workforce/workforce-aviation.jpg';
import trainingImg from '../../assets/workforce/workforce-healthcare.jpg';
import planningImg from '../../assets/news/world-fm-day-2026.jpg';
import coordinationImg from '../../assets/workforce/workforce-commercial.jpg';
import supportImg from '../../assets/workforce/workforce-retail.jpg';

const trustPillars = [
  {
    title: 'Institution-Based Talent Sourcing',
    text: 'Candidates sourced directly from partner colleges and skill institutes.',
    icon: Building2,
    image: sourcingImg,
    alt: 'Nexaagen recruits on a partner institution campus',
  },
  {
    title: 'Structured Screening Process',
    text: 'Verified identity, documents and role-fit before anyone is deployed.',
    icon: ClipboardCheck,
    image: screeningImg,
    alt: 'ID-verified Nexaagen staff in uniform at an airport terminal',
  },
  {
    title: 'Industry-Oriented Training',
    text: 'Sector-specific skills, safety and service etiquette from day one.',
    icon: BarChart3,
    image: trainingImg,
    alt: 'Trained Nexaagen healthcare support team in a hospital',
  },
  {
    title: 'Requirement-Based Workforce Planning',
    text: 'Headcount, shifts and skill mix planned around your site needs.',
    icon: Users,
    image: planningImg,
    alt: 'Workforce planning review in front of an operations dashboard',
  },
  {
    title: 'Dedicated Client Coordination',
    text: 'A single point of contact who knows your site and your people.',
    icon: Headphones,
    image: coordinationImg,
    alt: 'Nexaagen client coordination team in a corporate lobby',
  },
  {
    title: 'Ongoing Workforce Support',
    text: 'Replacements, refresher training and performance follow-up.',
    icon: ShieldCheck,
    image: supportImg,
    alt: 'Nexaagen on-site support team at a shopping mall',
  },
];

export default function WhyNexaagenSection() {
  return (
    <section
      className="w-full py-14 sm:py-20 bg-gradient-to-b from-white via-[#FAF7FC] to-white overflow-hidden"
      aria-label="Why NEXAAGEN"
    >
      <div className="container-custom">
        {/* Header */}
        <div className="grid lg:grid-cols-[1fr_minmax(0,460px)] gap-4 lg:gap-12 items-end mb-10 sm:mb-12">
          <div className="space-y-3">
            <div className="flex items-center gap-2.5">
              <span className="h-px w-8 bg-[#D4AF37]" />
              <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#3B0764]">
                Why Nexaagen
              </span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-heading font-bold text-[#1E1B4B] tracking-tight leading-tight">
              Your Trusted <span className="text-[#A8771F]">Workforce Partner</span>
            </h2>
          </div>
          <p className="!text-left text-sm sm:text-base text-slate-600 leading-relaxed">
            From the campus to your site, every person we deploy is sourced, screened, trained and
            supported through one accountable process.
          </p>
        </div>

        {/* 6 cards: photo on top, details below */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-7">
          {trustPillars.map((pillar, index) => {
            const Icon = pillar.icon;
            return (
              <article
                key={pillar.title}
                className="group flex flex-col bg-white rounded-2xl border border-slate-200/80 shadow-[0_6px_24px_-12px_rgba(30,27,75,0.18)] hover:shadow-[0_22px_44px_-18px_rgba(59,7,100,0.35)] hover:border-[#D4AF37]/60 transition-all duration-300 hover:-translate-y-1"
              >
                <div className="relative">
                  <div className="aspect-[16/9] rounded-t-2xl overflow-hidden">
                    <img
                      src={pillar.image}
                      alt={pillar.alt}
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-cover object-[center_30%] transition-transform duration-700 group-hover:scale-105"
                    />
                  </div>
                  <span className="absolute top-3 right-3 text-[11px] font-bold tracking-wider text-white bg-[#1A0B2E]/55 backdrop-blur-sm rounded-full px-2.5 py-1">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <div className="absolute -bottom-6 left-6 w-12 h-12 rounded-xl bg-gradient-to-br from-[#3B0764] to-[#5B1A9A] text-[#F3E2B8] flex items-center justify-center ring-4 ring-white shadow-lg transition-colors duration-300 group-hover:from-[#E5C158] group-hover:to-[#C59B27] group-hover:text-[#240046]">
                    <Icon className="w-5 h-5" />
                  </div>
                </div>

                <div className="flex-1 flex flex-col px-6 pt-10 pb-6">
                  <h3 className="text-lg font-bold text-[#1E1B4B] leading-snug">{pillar.title}</h3>
                  <p className="!text-left mt-2 text-sm text-slate-600 leading-relaxed">{pillar.text}</p>
                  <span className="mt-auto pt-5 block">
                    <span className="block h-0.5 w-10 rounded-full bg-[#D4AF37]/60 transition-all duration-300 group-hover:w-20 group-hover:bg-[#D4AF37]" />
                  </span>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
