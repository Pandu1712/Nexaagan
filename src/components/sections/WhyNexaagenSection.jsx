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
      className="w-full py-10 sm:py-12 bg-white overflow-hidden"
      aria-label="Why NEXAAGEN"
    >
      <div className="container-custom">
        {/* Header */}
        <div className="space-y-1.5 mb-6 sm:mb-8">
          <div className="flex items-center gap-2.5">
            <span className="h-px w-6 bg-[#D4AF37]" />
            <span className="text-[11px] font-bold uppercase tracking-widest text-[#3B0764]">
              WHY NEXAAGEN
            </span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-heading font-bold text-[#1E1B4B] tracking-tight">
            Your Trusted Workforce Partner
          </h2>
        </div>

        {/* 6 photo cards */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3.5 sm:gap-4">
          {trustPillars.map((pillar) => {
            const Icon = pillar.icon;
            return (
              <div
                key={pillar.title}
                className="group relative rounded-2xl overflow-hidden aspect-[3/4] sm:aspect-[4/5] lg:aspect-[3/4.4] border border-slate-200/80 shadow-[0_8px_24px_-10px_rgba(30,27,75,0.25)] hover:shadow-[0_18px_36px_-10px_rgba(59,7,100,0.35)] hover:border-[#D4AF37]/80 transition-all duration-300 hover:-translate-y-1"
              >
                <img
                  src={pillar.image}
                  alt={pillar.alt}
                  loading="lazy"
                  decoding="async"
                  className="absolute inset-0 w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
                />
                <span className="absolute inset-0 bg-gradient-to-t from-[#1A0B2E] via-[#1A0B2E]/70 via-40% to-transparent to-70%" />

                <div className="absolute top-3 left-3 w-10 h-10 rounded-xl bg-white/90 backdrop-blur-sm text-[#3B0764] flex items-center justify-center shadow-md transition-colors duration-300 group-hover:bg-[#E5C158] group-hover:text-[#1A0033]">
                  <Icon className="w-5 h-5" />
                </div>

                <div className="absolute bottom-0 inset-x-0 p-3.5 sm:p-4 text-left [text-shadow:0_1px_8px_rgba(0,0,0,0.5)]">
                  <span className="block h-0.5 w-8 bg-[#E5C158] rounded-full mb-2" />
                  <h3 className="text-[13px] sm:text-sm font-bold text-white leading-snug">
                    {pillar.title}
                  </h3>
                  <p className="!text-left mt-1 text-[11px] sm:text-xs text-white/75 leading-snug">
                    {pillar.text}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
