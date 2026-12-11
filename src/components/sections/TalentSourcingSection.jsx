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
  ShieldCheck,
  ArrowRight,
  ClipboardCheck,
  Presentation,
  Award,
  Briefcase,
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

const trainingProcessSteps = [
  {
    step: '01',
    title: 'Candidate Selection',
    desc: 'Qualification, experience & eligibility verification.',
    icon: UserCheck,
  },
  {
    step: '02',
    title: 'Skill Assessment',
    desc: 'Technical knowledge & practical skills evaluation.',
    icon: ClipboardCheck,
  },
  {
    step: '03',
    title: 'Industry Training',
    desc: 'Role-based practical & operational training.',
    icon: Presentation,
  },
  {
    step: '04',
    title: 'Safety Training',
    desc: 'Workplace safety & compliance awareness.',
    icon: ShieldCheck,
  },
  {
    step: '05',
    title: 'Final Assessment',
    desc: 'Role competency & readiness evaluation.',
    icon: Award,
  },
  {
    step: '06',
    title: 'Deployment',
    desc: 'Deployment after client approval & Purchase Order confirmation.',
    icon: Briefcase,
  },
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

        {/* 6-Step Structured Training & Readiness Process */}
        <div className="bg-white rounded-3xl border border-[#E8DCC4] p-6 sm:p-8 shadow-sm space-y-6">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div className="space-y-1">
              <div className="text-xs font-extrabold uppercase tracking-wider text-[#3B0764]">
                Structured Training &amp; Readiness Process
              </div>
              <h3 className="text-lg sm:text-xl font-heading font-bold text-[#1E1B4B]">
                6-Step Preparation Before Client-Site Deployment
              </h3>
            </div>

            <a
              href="#contact-form"
              className="inline-flex items-center justify-center px-5 py-2.5 rounded-full bg-gradient-to-r from-[#F3E2B8] to-[#D4AF37] hover:from-[#E5C158] hover:to-[#C59B27] text-[#240046] font-bold text-xs sm:text-sm shadow-md transition-all whitespace-nowrap self-start lg:self-auto"
            >
              <span>Request Trained Staff</span>
              <ArrowRight className="w-4 h-4 ml-1.5" />
            </a>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-3.5">
            {trainingProcessSteps.map((st) => {
              const StepIcon = st.icon;
              return (
                <div
                  key={st.step}
                  className="rounded-2xl bg-[#FAF8FC] border border-slate-200/80 p-4 flex flex-col gap-2"
                >
                  <div className="flex items-center justify-between">
                    <div className="w-8 h-8 rounded-lg bg-[#3B0764] text-white flex items-center justify-center">
                      <StepIcon className="w-4 h-4" />
                    </div>
                    <span className="text-xs font-extrabold text-[#C99B3B]">
                      {st.step}
                    </span>
                  </div>
                  <div className="text-xs sm:text-[13px] font-bold text-[#1E1B4B] leading-snug">
                    {st.title}
                  </div>
                  <p className="text-[11px] text-slate-600 leading-relaxed text-left">
                    {st.desc}
                  </p>
                </div>
              );
            })}
          </div>

          {/* Healthcare Licensing & Compliance Note */}
          <div className="rounded-2xl bg-[#FAF5EB] border border-[#E8DCC4] px-4 py-3 flex items-start gap-3">
            <ShieldCheck className="w-4 h-4 text-[#3B0764] flex-shrink-0 mt-0.5" />
            <p className="text-xs text-slate-700 leading-relaxed text-left">
              <span className="font-bold text-[#3B0764]">Healthcare &amp; Regulated Roles Compliance:</span>{' '}
              For nursing and clinical roles, recognized qualifications, applicable registration, and clinical competency verification are mandatory. Training alone never replaces professional licensing.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
