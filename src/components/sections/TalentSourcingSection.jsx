import React from 'react';
import {
  Stethoscope,
  Pill,
  Wrench,
  Settings,
  Cpu,
  Sparkles,
  Bell,
  UserCheck,
  GraduationCap,
  CheckCircle2,
  ArrowRight,
} from 'lucide-react';

const sourcingChannels = [
  {
    source: 'Nursing Colleges',
    staff: 'Nurses, Nursing Assistants',
    note: 'Clinical protocols, ward support & NABH infection control training.',
    icon: Stethoscope,
  },
  {
    source: 'Pharmacy Colleges',
    staff: 'Pharmacy Assistants, Pharma Support',
    note: 'cGMP cleanroom discipline, dispensing & sterile lab protocols.',
    icon: Pill,
  },
  {
    source: 'ITI Colleges',
    staff: 'Electricians, Mechanical Technicians',
    note: 'Hands-on switchgear, HVAC, chiller & preventive MEP maintenance.',
    icon: Wrench,
  },
  {
    source: 'Polytechnic Colleges',
    staff: 'Technical Operators, Maintenance Staff',
    note: 'Plant utility operations, equipment diagnostics & shift reliability.',
    icon: Settings,
  },
  {
    source: 'Engineering Colleges',
    staff: 'Engineers, Technical Support',
    note: 'Critical infrastructure, BMS monitoring & project execution.',
    icon: Cpu,
  },
  {
    source: 'Skill Development Centres',
    staff: 'Housekeeping, Facility Support',
    note: 'Mechanised cleaning, hygiene SOPs & workplace upkeep.',
    icon: Sparkles,
  },
  {
    source: 'Hospitality Institutes',
    staff: 'Front Office, Hotel Housekeeping',
    note: '5-star guest etiquette, bell desk, concierge & room care.',
    icon: Bell,
  },
  {
    source: 'Direct Recruitment',
    staff: 'Experienced and specialized professionals',
    note: 'Vetted supervisors, site managers & niche domain specialists.',
    icon: UserCheck,
  },
];

const trainingModules = [
  'Consent-Based Candidate Recruitment',
  'Basic-to-Advanced Role Training',
  'Safety, Hygiene & SOP Compliance',
  'Practical Assessment & Certification',
];

export default function TalentSourcingSection() {
  return (
    <section
      id="talent-sourcing"
      className="w-full py-10 sm:py-12 bg-[#FAF8FC] overflow-hidden"
      aria-label="Talent Sourcing and Training"
    >
      <div className="container-custom space-y-7 sm:space-y-9">
        {/* Centered Header */}
        <div className="text-center max-w-3xl mx-auto space-y-2.5">
          <div className="flex items-center justify-center gap-3">
            <span className="h-px w-8 bg-[#D4AF37]" />
            <span className="text-[11px] font-bold uppercase tracking-widest text-[#3B0764] inline-flex items-center gap-1.5">
              <GraduationCap className="w-3.5 h-3.5 text-[#C99B3B]" />
              <span>TALENT SOURCING &amp; TRAINING</span>
            </span>
            <span className="h-px w-8 bg-[#D4AF37]" />
          </div>

          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-heading font-bold text-[#1E1B4B] tracking-tight text-center">
            Our Institution Network &amp; Training Ecosystem
          </h2>

          <p className="text-slate-600 text-xs sm:text-sm lg:text-base leading-relaxed text-center">
            Through Our Institution Network, we identify eligible candidates across academic, technical, and skill centres — recruiting with full candidate consent and training every professional from basic to advanced levels before deployment.
          </p>
        </div>

        {/* 8-Card Sourcing Matrix */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
          {sourcingChannels.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.source}
                className="bg-white rounded-2xl border border-slate-200/80 shadow-[0_6px_22px_-8px_rgba(30,27,75,0.08)] hover:shadow-[0_14px_28px_-8px_rgba(59,7,100,0.14)] hover:border-[#D4AF37]/80 p-5 flex flex-col justify-between gap-3 transition-all duration-300 hover:-translate-y-1"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <div className="w-10 h-10 rounded-xl bg-[#F3EAF3] text-[#3B0764] flex items-center justify-center flex-shrink-0">
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-[#FAF5EB] text-[#854D0E] border border-[#E8DCC4]">
                      Talent Source
                    </span>
                  </div>

                  <div>
                    <h3 className="text-base font-heading font-bold text-[#1E1B4B] leading-snug">
                      {item.source}
                    </h3>
                    <div className="mt-1 text-xs font-bold text-[#3B0764]">
                      {item.staff}
                    </div>
                  </div>

                  <p className="text-xs text-slate-600 leading-relaxed text-left">
                    {item.note}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Basic-to-Advanced Training Readiness Bar */}
        <div className="bg-white rounded-2xl border border-[#E8DCC4] p-5 sm:p-6 shadow-sm flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="space-y-2">
            <div className="text-xs font-extrabold uppercase tracking-wider text-[#3B0764]">
              Basic-to-Advanced Training Before Deployment
            </div>
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
              {trainingModules.map((mod) => (
                <span
                  key={mod}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-700"
                >
                  <CheckCircle2 className="w-4 h-4 text-[#C99B3B] flex-shrink-0" />
                  <span>{mod}</span>
                </span>
              ))}
            </div>
          </div>

          <a
            href="#contact-form"
            className="inline-flex items-center justify-center px-5 py-2.5 rounded-full bg-gradient-to-r from-[#F3E2B8] to-[#D4AF37] hover:from-[#E5C158] hover:to-[#C59B27] text-[#240046] font-bold text-xs sm:text-sm shadow-md transition-all whitespace-nowrap self-start lg:self-auto"
          >
            <span>Request Trained Staff</span>
            <ArrowRight className="w-4 h-4 ml-1.5" />
          </a>
        </div>
      </div>
    </section>
  );
}
