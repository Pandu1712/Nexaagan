import React from 'react';
import {
  Building2,
  UserCheck,
  Presentation,
  Users,
  ArrowRight,
  ShieldCheck,
} from 'lucide-react';

const approachSteps = [
  {
    step: '01',
    title: 'Talent Identification',
    description:
      'Identify eligible candidates through Our Institution Network and recruit with full candidate consent.',
    icon: Building2,
  },
  {
    step: '02',
    title: 'Screening & Selection',
    description:
      'Evaluate candidate qualifications, specializations, skills and suitability for requirements.',
    icon: UserCheck,
  },
  {
    step: '03',
    title: 'Training & Skill Development',
    description:
      'Prepare selected candidates through role-specific and industry-oriented training.',
    icon: Presentation,
  },
  {
    step: '04',
    title: 'Workforce Deployment',
    description:
      'Coordinate suitable candidate deployment to organizations after client approval and commercial confirmation.',
    icon: Users,
  },
];

export default function ApproachSection() {
  return (
    <section
      id="our-approach"
      className="relative w-full py-16 sm:py-20 lg:py-24 overflow-hidden bg-[#140726]"
      aria-label="Our Approach"
    >
      {/* Background: soft glows + fine grid */}
      <div
        aria-hidden="true"
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 50% 60% at 85% 10%, rgba(91,26,154,0.55) 0%, transparent 70%), radial-gradient(ellipse 40% 50% at 5% 100%, rgba(197,155,39,0.16) 0%, transparent 70%)",
        }}
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-[0.07] [background-image:linear-gradient(#fff_1px,transparent_1px),linear-gradient(90deg,#fff_1px,transparent_1px)] [background-size:56px_56px] [mask-image:radial-gradient(ellipse_70%_70%_at_50%_40%,black,transparent)]"
      />

      <div className="container-custom relative">
        {/* Header */}
        <div className="grid lg:grid-cols-[1.1fr_1fr] gap-5 lg:gap-16 items-end mb-12 sm:mb-16">
          <div className="space-y-4">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#E5C158]/40 bg-white/[0.04] px-3.5 py-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-[#E5C158] shadow-[0_0_10px_#E5C158]" />
              <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#E5C158]">Our Approach</span>
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-heading font-bold text-white tracking-tight leading-[1.1]">
              Bridging the gap between{" "}
              <span className="bg-gradient-to-r from-[#F7E7B4] via-[#E5C158] to-[#C99B3B] bg-clip-text text-transparent">
                talent and industry.
              </span>
            </h2>
          </div>
          <p className="!text-left text-sm sm:text-base text-white/70 leading-relaxed">
            From identifying eligible talent across Our Institution Network with candidate consent to preparing
            professionals for industry requirements, Nexaagen helps organizations build a capable workforce.
          </p>
        </div>

        {/* 4-step timeline */}
        <ol className="relative grid grid-cols-1 lg:grid-cols-4 gap-8 lg:gap-6">
          {/* connector lines */}
          <span aria-hidden="true" className="hidden lg:block absolute top-8 left-[12.5%] right-[12.5%] h-px bg-gradient-to-r from-[#E5C158]/20 via-[#E5C158]/80 to-[#E5C158]/20" />
          <span aria-hidden="true" className="lg:hidden absolute left-8 top-8 bottom-8 w-px bg-gradient-to-b from-[#E5C158]/80 via-[#E5C158]/40 to-[#E5C158]/10" />

          {approachSteps.map((item) => {
            const Icon = item.icon;
            return (
              <li key={item.step} className="group relative pl-24 lg:pl-0 lg:flex lg:flex-col lg:items-center">
                {/* Node */}
                <div className="absolute left-0 top-0 lg:static flex-shrink-0 w-16 h-16 rounded-full p-[2px] bg-gradient-to-br from-[#F7E7B4] via-[#E5C158] to-[#8A6118] shadow-[0_0_30px_-4px_rgba(229,193,88,0.55)] transition-transform duration-300 group-hover:scale-110">
                  <div className="w-full h-full rounded-full bg-[#1E0B38] text-[#E5C158] flex items-center justify-center">
                    <Icon className="w-6 h-6" />
                  </div>
                </div>

                {/* Card */}
                <div className="relative lg:mt-8 w-full lg:flex-1 rounded-2xl border border-white/10 bg-white/[0.04] backdrop-blur-sm p-6 sm:p-7 overflow-hidden transition-all duration-300 group-hover:border-[#E5C158]/50 group-hover:bg-white/[0.07] group-hover:-translate-y-1 group-hover:shadow-[0_24px_50px_-20px_rgba(229,193,88,0.35)]">
                  <span aria-hidden="true" className="absolute -top-3 right-3 font-heading font-bold text-[84px] leading-none text-white/[0.05] select-none">
                    {item.step}
                  </span>
                  <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#E5C158]">
                    Step {item.step}
                  </span>
                  <h3 className="mt-2 text-lg sm:text-xl font-heading font-bold text-white leading-snug">
                    {item.title}
                  </h3>
                  <p className="!text-left mt-3 text-sm text-white/65 leading-relaxed">{item.description}</p>
                  <span aria-hidden="true" className="absolute bottom-0 left-0 h-[2px] w-0 bg-gradient-to-r from-[#E5C158] to-transparent transition-all duration-500 group-hover:w-full" />
                </div>
              </li>
            );
          })}
        </ol>

        {/* Footer strip */}
        <div className="mt-12 sm:mt-14 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 rounded-2xl border border-white/10 bg-white/[0.03] px-6 py-5">
          <div className="flex items-center gap-3 text-sm text-white/75">
            <ShieldCheck className="w-5 h-5 text-[#E5C158] flex-shrink-0" />
            Every deployment happens only after client approval and commercial confirmation.
          </div>
          <a
            href="#contact-form"
            className="group inline-flex items-center gap-2 flex-shrink-0 px-6 py-3 rounded-lg bg-gradient-to-r from-[#F3E2B8] via-[#E5C158] to-[#D4AF37] text-[#1A0033] font-bold text-sm uppercase tracking-[0.06em] shadow-[0_12px_30px_-10px_rgba(229,193,88,0.7)] transition-all duration-300"
          >
            Start with your requirement
            <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
          </a>
        </div>
      </div>
    </section>
  );
}
