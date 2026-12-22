import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  GraduationCap,
  ClipboardCheck,
  Users,
  ArrowRight,
  Sparkles,
  CheckCircle2,
  Stethoscope,
  Bell,
  Wrench,
  Droplets,
  ShieldCheck,
  Sprout,
} from 'lucide-react';

const pipelineSteps = [
  {
    step: '01',
    tag: 'Institute Sourcing',
    title: 'Recruited from Reputed Institutes',
    description:
      'We partner directly with accredited nursing colleges, hospitality academies, ITI centres, and trade institutes to source verified, qualified candidates for every role.',
    highlights: ['Accredited institute tie-ups', 'Background & credential checks'],
    icon: GraduationCap,
  },
  {
    step: '02',
    tag: 'Skill Progression',
    title: 'Basic-to-Advanced Training',
    description:
      'Every recruit completes structured classroom and hands-on training — progressing from foundational basics to advanced site protocols, QHSE safety, and client etiquette.',
    highlights: ['Trade & equipment mastery', 'Safety, hygiene & soft skills'],
    icon: ClipboardCheck,
  },
  {
    step: '03',
    tag: 'Ready Deployment',
    title: 'Certified On-Site Deployment',
    description:
      'Only certified, uniformed, shift-ready professionals are deployed into your organization — backed by NEXAAGEN supervision, leave backups, and 100% PF/ESIC compliance.',
    highlights: ['Day-1 job-ready teams', 'Full statutory & payroll cover'],
    icon: Users,
  },
];

const deployedRoles = [
  {
    title: 'Housekeeping & Hygiene Staff',
    subtitle: 'Commercial, hospital & industrial janitorial teams',
    to: '/services/cleaning-sanitisation-hygiene',
    icon: Droplets,
  },
  {
    title: 'Bellboys & Front-of-House',
    subtitle: 'Concierge, reception, luggage & guest relations',
    to: '/services/front-of-house-concierge',
    icon: Bell,
  },
  {
    title: 'Nurses & Clinical Support',
    subtitle: 'Institute-trained nursing aides, ward & patient support',
    to: '/services/hospital-facility-management',
    icon: Stethoscope,
  },
  {
    title: 'Pharma & Cleanroom Teams',
    subtitle: 'cGMP-trained technicians & sterile area operators',
    to: '/services/pharmaceutical-facility-management',
    icon: ShieldCheck,
  },
  {
    title: 'HVAC & MEP Technicians',
    subtitle: 'ITI-certified electricians, chiller & plant operators',
    to: '/services/hvac-electrical-mechanical-maintenance',
    icon: Wrench,
  },
  {
    title: 'Pest & Groundskeeping Crew',
    subtitle: 'Licensed pest control & campus landscaping teams',
    to: '/services/pest-control',
    icon: Sprout,
  },
];

export default function WorkforcePipelineSection() {
  return (
    <section
      className="w-full py-10 sm:py-12 bg-[#F3EAF3]/60 overflow-hidden"
      aria-label="How NEXAAGEN Sources, Trains, and Deploys Workforce"
    >
      <div className="container-custom space-y-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.25 }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-4"
        >
          <div className="space-y-2 max-w-3xl">
            <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full text-[11px] font-bold uppercase tracking-widest bg-[#F5E7C6] text-[#3B0764]">
              <Sparkles className="w-3.5 h-3.5 text-[#C59B27]" />
              <span>How We Deliver Ready Talent</span>
            </span>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-heading font-bold text-[#3B0764] tracking-tight leading-tight">
              From Reputed Institutes to Your Organization — Trained &amp; Ready
            </h2>
            <p className="text-[#4C2A69] text-sm sm:text-base leading-relaxed font-normal">
              Whether your organization needs housekeeping teams, bellboys, institute-trained nurses, or MEP technicians, NEXAAGEN sources, trains from basic to advanced levels, and deploys vetted professionals under one accountable contract.
            </p>
          </div>

          <a
            href="#contact-form"
            className="btn-gradient inline-flex items-center justify-center px-5 py-2.5 text-xs sm:text-sm font-bold whitespace-nowrap self-start lg:self-auto"
          >
            <span>Request Staff Deployment</span>
            <ArrowRight className="w-4 h-4 ml-1.5" />
          </a>
        </motion.div>

        {/* 3-Step Pipeline Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6">
          {pipelineSteps.map((item, idx) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.step}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: false, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.1, ease: 'easeOut' }}
                whileHover={{ y: -6 }}
                className="card-fx relative bg-white rounded-3xl p-6 sm:p-7 flex flex-col justify-between shadow-[0_8px_28px_-10px_rgba(59,7,100,0.12)] border border-[#3B0764]/10 group"
              >
                <span className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#D4AF37] via-[#F3E2B8] to-[#3B0764] scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-500 rounded-t-3xl" />

                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="w-11 h-11 rounded-2xl bg-[#3B0764] text-[#F5E7C6] flex items-center justify-center shadow-sm group-hover:bg-gradient-to-br group-hover:from-[#E5C158] group-hover:to-[#C59B27] group-hover:text-[#240046] transition-all duration-300">
                      <Icon className="w-5 h-5" />
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider bg-[#F5E7C6] text-[#3B0764]">
                        {item.tag}
                      </span>
                      <span className="text-xl font-heading font-extrabold text-[#3B0764]/20">
                        {item.step}
                      </span>
                    </div>
                  </div>

                  <h3 className="text-lg sm:text-xl font-heading font-bold text-[#3B0764] leading-snug">
                    {item.title}
                  </h3>

                  <p className="text-xs sm:text-sm text-[#4C2A69] leading-relaxed">
                    {item.description}
                  </p>
                </div>

                <div className="pt-4 mt-4 border-t border-[#3B0764]/10 space-y-1.5">
                  {item.highlights.map((hl) => (
                    <div key={hl} className="flex items-center gap-2 text-xs font-semibold text-[#3B0764]">
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#C59B27] flex-shrink-0" />
                      <span>{hl}</span>
                    </div>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Roles & Personnel We Supply Strip */}
        <div className="bg-white rounded-3xl p-5 sm:p-6 shadow-[0_6px_24px_-10px_rgba(59,7,100,0.1)] border border-[#3B0764]/10">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4">
            <div>
              <h3 className="text-base sm:text-lg font-heading font-bold text-[#3B0764]">
                Trained Personnel &amp; Service Teams We Deploy
              </h3>
              <p className="text-xs text-[#4C2A69]">
                Select any category to explore role readiness, training standards, and deployment scope.
              </p>
            </div>
            <Link
              to="/services"
              className="inline-flex items-center text-xs font-bold text-[#3B0764] hover:text-brand-orange transition-colors whitespace-nowrap"
            >
              <span>View all services</span>
              <ArrowRight className="w-3.5 h-3.5 ml-1" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {deployedRoles.map((role) => {
              const RoleIcon = role.icon;
              return (
                <Link
                  key={role.title}
                  to={role.to}
                  className="flex items-center gap-3 p-3 rounded-2xl bg-[#FDF8EC] hover:bg-[#F3EAF3] border border-[#3B0764]/10 transition-all duration-200 group"
                >
                  <div className="w-9 h-9 rounded-xl bg-[#3B0764] text-[#F5E7C6] flex items-center justify-center flex-shrink-0 group-hover:scale-105 transition-transform">
                    <RoleIcon className="w-4 h-4" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="text-xs sm:text-sm font-bold text-[#3B0764] group-hover:text-brand-orange transition-colors truncate">
                      {role.title}
                    </div>
                    <div className="text-[11px] text-[#4C2A69] truncate">
                      {role.subtitle}
                    </div>
                  </div>
                  <ArrowRight className="w-3.5 h-3.5 text-[#3B0764]/50 group-hover:text-brand-orange group-hover:translate-x-0.5 transition-all flex-shrink-0" />
                </Link>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
