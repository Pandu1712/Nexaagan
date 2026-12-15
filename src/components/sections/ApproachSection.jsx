import React from 'react';
import {
  Building2,
  UserCheck,
  Presentation,
  Users,
  ArrowRight,
} from 'lucide-react';

const approachSteps = [
  {
    step: '01',
    title: 'Talent Identification',
    description:
      'Identify eligible candidates through Our Institution Network and recruit with full candidate consent.',
    icon: Building2,
    badgeBg: 'bg-gradient-to-br from-[#F3E2B8] to-[#C59B27]',
    iconBg: 'bg-[#F3EAF3] text-[#3B0764]',
  },
  {
    step: '02',
    title: 'Screening & Selection',
    description:
      'Evaluate candidate qualifications, specializations, skills and suitability for requirements.',
    icon: UserCheck,
    badgeBg: 'bg-gradient-to-br from-[#F3E2B8] to-[#C59B27]',
    iconBg: 'bg-[#FBF3DF] text-[#8A6118]',
  },
  {
    step: '03',
    title: 'Training & Skill Development',
    description:
      'Prepare selected candidates through role-specific and industry-oriented training.',
    icon: Presentation,
    badgeBg: 'bg-gradient-to-br from-[#F3E2B8] to-[#C59B27]',
    iconBg: 'bg-[#F3EAF3] text-[#3B0764]',
  },
  {
    step: '04',
    title: 'Workforce Deployment',
    description:
      'Coordinate suitable candidate deployment to organizations after client approval and commercial confirmation.',
    icon: Users,
    badgeBg: 'bg-gradient-to-br from-[#F3E2B8] to-[#C59B27]',
    iconBg: 'bg-[#FBF3DF] text-[#8A6118]',
  },
];

export default function ApproachSection() {
  return (
    <section
      id="our-approach"
      className="w-full py-10 sm:py-12 bg-white overflow-hidden"
      aria-label="Our Approach"
    >
      <div className="container-custom">
        {/* Left-Aligned Header */}
        <div className="text-left max-w-3xl mb-9 sm:mb-11 space-y-2.5">
          <div className="flex items-center gap-2.5">
            <span className="h-px w-6 bg-[#D4AF37]" />
            <span className="text-[11px] font-bold uppercase tracking-widest text-[#3B0764]">
              OUR APPROACH
            </span>
          </div>

          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-heading font-bold text-[#1E1B4B] tracking-tight text-left">
            Bridging the Gap Between Talent and Industry.
          </h2>

          <p className="text-slate-600 text-xs sm:text-sm lg:text-base leading-relaxed text-left">
            From identifying eligible talent across Our Institution Network with candidate consent to preparing professionals for industry requirements, Nexaagen helps organizations build a capable workforce.
          </p>
        </div>

        {/* 4-Step Flow with Connecting Arrows */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-4 items-stretch">
          {approachSteps.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div key={item.step} className="relative flex items-stretch">
                <div className="relative flex-1 bg-white rounded-2xl border border-slate-200/80 shadow-[0_6px_24px_-8px_rgba(30,27,75,0.08)] hover:shadow-[0_14px_30px_-8px_rgba(59,7,100,0.14)] p-6 pt-7 transition-all duration-300 hover:-translate-y-1 flex flex-col">
                  {/* Top Number Badge */}
                  <span
                    className={`absolute -top-3.5 left-1/2 -translate-x-1/2 w-8 h-8 rounded-full ${item.badgeBg} text-[#240046] ring-4 ring-white text-xs font-extrabold flex items-center justify-center shadow-md`}
                  >
                    {item.step}
                  </span>

                  <div className="space-y-3">
                    <div
                      className={`w-11 h-11 rounded-xl ${item.iconBg} flex items-center justify-center`}
                    >
                      <Icon className="w-5 h-5" />
                    </div>

                    <h3 className="text-base sm:text-lg font-heading font-bold text-[#1E1B4B] leading-snug">
                      {item.title}
                    </h3>

                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed text-left">
                      {item.description}
                    </p>
                  </div>
                </div>

                {/* Desktop Connector Arrow */}
                {idx < approachSteps.length - 1 && (
                  <div className="hidden lg:flex items-center justify-center pl-2 -mr-2 text-[#C99B3B] flex-shrink-0">
                    <ArrowRight className="w-4 h-4" />
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
