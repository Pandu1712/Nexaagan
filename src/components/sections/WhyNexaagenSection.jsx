import React from 'react';
import {
  Building2,
  ClipboardCheck,
  BarChart3,
  Users,
  Headphones,
  ShieldCheck,
} from 'lucide-react';

const trustPillars = [
  { title: 'Institution-Based Talent Sourcing', icon: Building2 },
  { title: 'Structured Screening Process', icon: ClipboardCheck },
  { title: 'Industry-Oriented Training', icon: BarChart3 },
  { title: 'Requirement-Based Workforce Planning', icon: Users },
  { title: 'Dedicated Client Coordination', icon: Headphones },
  { title: 'Ongoing Workforce Support', icon: ShieldCheck },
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

        {/* 6 Clean Cards in One Row */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3.5 sm:gap-4">
          {trustPillars.map((pillar) => {
            const Icon = pillar.icon;
            return (
              <div
                key={pillar.title}
                className="bg-white rounded-2xl border border-slate-200/80 shadow-[0_4px_18px_-6px_rgba(30,27,75,0.08)] hover:shadow-[0_12px_26px_-6px_rgba(59,7,100,0.14)] hover:border-[#D4AF37]/70 p-4 sm:p-5 flex flex-col items-center text-center justify-center gap-3 transition-all duration-200 hover:-translate-y-1"
              >
                <div className="w-11 h-11 rounded-xl bg-[#F4F7FB] text-[#1E3A8A] flex items-center justify-center">
                  <Icon className="w-5 h-5" />
                </div>
                <div className="text-xs sm:text-[13px] font-bold text-[#1E1B4B] leading-snug">
                  {pillar.title}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
