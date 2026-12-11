import React from 'react';
import {
  Building2,
  FileCheck2,
  GraduationCap,
  ShieldCheck,
  UserCheck,
  Briefcase,
  Headphones,
  ArrowRight,
} from 'lucide-react';

const deploymentSteps = [
  {
    step: '01',
    title: 'Organization Requirement',
    example: 'e.g., Hospital requires 25 nurses',
    desc: 'Client organization identifies a workforce need across clinical, technical, hospitality, or facility roles.',
    icon: Building2,
  },
  {
    step: '02',
    title: 'Purchase Order / Requirement Confirmation',
    desc: 'Client shares required qualifications, quantity, location, salary/budget, and joining timeline.',
    icon: FileCheck2,
  },
  {
    step: '03',
    title: 'Nexaagen Talent Sourcing',
    desc: 'Identify suitable candidates from eligible institutions and recruitment channels.',
    icon: GraduationCap,
  },
  {
    step: '04',
    title: 'Screening & Training',
    desc: 'Verify credentials, assess skills, and prepare candidates for site requirements.',
    icon: ShieldCheck,
  },
  {
    step: '05',
    title: 'Client Approval',
    desc: 'Share candidate profiles and arrange interviews or assessments for final sign-off.',
    icon: UserCheck,
  },
  {
    step: '06',
    title: 'Workforce Deployment',
    desc: 'Complete employment/contract documentation and deploy approved staff on schedule.',
    icon: Briefcase,
  },
  {
    step: '07',
    title: 'Ongoing Support',
    desc: 'Attendance coordination, workforce replacement as per agreement, and performance follow-up.',
    icon: Headphones,
  },
];

export default function WorkforceDeploymentModelSection() {
  return (
    <section
      id="deployment-model"
      className="w-full py-10 sm:py-12 bg-[#FAF8FC] overflow-hidden"
      aria-label="Nexaagen Workforce Deployment Model"
    >
      <div className="container-custom space-y-7 sm:space-y-9">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
          <div className="space-y-2 max-w-3xl">
            <div className="flex items-center gap-2.5">
              <span className="h-px w-6 bg-[#D4AF37]" />
              <span className="text-[11px] font-bold uppercase tracking-widest text-[#3B0764]">
                CLIENT TO DEPLOYMENT FLOW
              </span>
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-heading font-bold text-[#1E1B4B] tracking-tight">
              Nexaagen Workforce Deployment Model
            </h2>
            <p className="text-slate-600 text-xs sm:text-sm lg:text-base leading-relaxed text-left">
              A transparent, Purchase-Order driven 7-step workflow from initial organization requirement to ongoing workforce support.
            </p>
          </div>

          <a
            href="#contact-form"
            className="inline-flex items-center justify-center px-5 py-2.5 rounded-full bg-gradient-to-r from-[#F3E2B8] to-[#D4AF37] hover:from-[#E5C158] hover:to-[#C59B27] text-[#240046] font-bold text-xs sm:text-sm shadow-md transition-all whitespace-nowrap self-start lg:self-auto"
          >
            <span>Share Staff Requirement</span>
            <ArrowRight className="w-4 h-4 ml-1.5" />
          </a>
        </div>

        {/* 7-Step Flow Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
          {deploymentSteps.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.step}
                className="bg-white rounded-2xl border border-slate-200/80 shadow-[0_6px_22px_-8px_rgba(30,27,75,0.08)] hover:shadow-[0_14px_28px_-8px_rgba(59,7,100,0.14)] hover:border-[#D4AF37]/80 p-5 flex flex-col justify-between gap-3 transition-all duration-300 hover:-translate-y-1"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="w-10 h-10 rounded-xl bg-[#3B0764] text-white flex items-center justify-center flex-shrink-0">
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="px-2.5 py-0.5 rounded-full text-xs font-extrabold bg-[#FAF5EB] text-[#854D0E] border border-[#E8DCC4]">
                      Step {item.step}
                    </span>
                  </div>

                  <h3 className="text-base font-heading font-bold text-[#1E1B4B] leading-snug">
                    {item.title}
                  </h3>

                  {item.example && (
                    <div className="inline-block px-2.5 py-1 rounded-lg bg-[#F3EAF3] text-[11px] font-bold text-[#3B0764]">
                      {item.example}
                    </div>
                  )}

                  <p className="text-xs text-slate-600 leading-relaxed text-left">
                    {item.desc}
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
