import React from 'react';
import { motion } from 'framer-motion';
import {
  SearchCheck,
  FileSpreadsheet,
  Users,
  Activity,
  BarChart3,
  UserCheck,
  ShieldAlert,
  FileCheck2,
  ChevronRight,
} from 'lucide-react';

const deliverySteps = [
  {
    id: 'assess',
    number: '01',
    title: 'ASSESS',
    description: 'Site survey and scope',
    icon: SearchCheck,
  },
  {
    id: 'plan',
    number: '02',
    title: 'PLAN',
    description: 'Resources and SOPs',
    icon: FileSpreadsheet,
  },
  {
    id: 'mobilise',
    number: '03',
    title: 'MOBILISE',
    description: 'Team and readiness',
    icon: Users,
  },
  {
    id: 'deliver',
    number: '04',
    title: 'DELIVER',
    description: 'Daily operations',
    icon: Activity,
  },
  {
    id: 'review',
    number: '05',
    title: 'REVIEW',
    description: 'KPIs and improvement',
    icon: BarChart3,
  },
];

const deliveryPillars = [
  {
    id: 'people-training',
    title: 'People and training',
    description:
      'Role-based deployment, site induction, task training, supervisor oversight',
    icon: UserCheck,
  },
  {
    id: 'safety-permits',
    title: 'Safety and permits',
    description:
      'Safe work methods, PPE, permit-to-work, incident escalation, client site rules',
    icon: ShieldAlert,
  },
  {
    id: 'quality-reporting',
    title: 'Quality and reporting',
    description:
      'Daily checklists, complaint closure, maintenance records, corrective actions',
    icon: FileCheck2,
  },
];

export default function HowWeDeliverSection() {
  return (
    <section
      className="relative w-full py-10 sm:py-14 bg-[#3B0764] text-[#FDF8EC] overflow-hidden"
      aria-label="How we deliver"
    >
      {/* Subtle Ambient Gold Glows */}
      <div className="absolute -top-24 -left-24 w-80 h-80 rounded-full bg-[#D4AF37]/10 blur-3xl pointer-events-none" />
      <div className="absolute -bottom-24 -right-24 w-80 h-80 rounded-full bg-[#F5E7C6]/10 blur-3xl pointer-events-none" />

      <div className="container-custom relative z-10 space-y-8 sm:space-y-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.25 }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
          className="space-y-2.5 max-w-4xl"
        >
          <span className="inline-flex items-center px-3.5 py-1 rounded-full text-[11px] font-bold uppercase tracking-widest bg-gradient-to-r from-[#F3E2B8] to-[#D4AF37] text-[#240046]">
            Standardised Operating Cycle
          </span>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-heading font-bold text-[#FDF8EC] tracking-tight leading-tight">
            How we deliver
          </h2>
          <p className="text-[#F3EAF3] text-sm sm:text-base leading-relaxed font-normal">
            A repeatable mobilisation and operating cycle, so every new site is run to the same standard.
          </p>
        </motion.div>

        {/* 5-Step Delivery Cycle */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 sm:gap-5">
          {deliverySteps.map((step, idx) => {
            const Icon = step.icon;
            return (
              <motion.div
                key={step.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: false, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.08, ease: 'easeOut' }}
                whileHover={{ y: -8, scale: 1.02 }}
                whileTap={{ scale: 0.99 }}
                className="card-fx relative bg-[#F3EAF3] hover:bg-[#FAF5FC] text-[#2E1047] rounded-3xl p-5 sm:p-6 flex flex-col justify-between group shadow-xl"
              >
                <span className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#D4AF37] via-[#F3E2B8] to-[#3B0764] scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-500 z-20" />

                <div className="relative z-10 space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-mono font-extrabold px-2.5 py-1 rounded-full bg-gradient-to-r from-[#F3E2B8] to-[#D4AF37] text-[#240046]">
                      {step.number}
                    </span>
                    <div className="w-10 h-10 rounded-2xl bg-[#3B0764] text-[#F5E7C6] group-hover:bg-gradient-to-br group-hover:from-[#E5C158] group-hover:to-[#C59B27] group-hover:text-[#240046] group-hover:rotate-6 group-hover:scale-110 flex items-center justify-center shadow-sm transition-all duration-300">
                      <Icon className="w-4 h-4" />
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between">
                      <h3 className="text-base sm:text-lg font-heading font-extrabold tracking-wide text-[#3B0764]">
                        {step.title}
                      </h3>
                      {idx < deliverySteps.length - 1 && (
                        <ChevronRight className="hidden lg:block w-4 h-4 text-[#D4AF37] group-hover:translate-x-1 transition-transform" />
                      )}
                    </div>
                    <div className="h-1 w-10 rounded-full bg-gradient-to-r from-[#D4AF37] to-[#3B0764] group-hover:w-16 transition-all duration-300" />
                  </div>

                  <p className="text-xs sm:text-sm text-[#4C2A69] leading-relaxed font-normal">
                    {step.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* 3 Governance & Execution Pillars */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-7">
          {deliveryPillars.map((pillar, idx) => {
            const Icon = pillar.icon;
            return (
              <motion.div
                key={pillar.id}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: false, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.1, ease: 'easeOut' }}
                whileHover={{ y: -6, scale: 1.015 }}
                whileTap={{ scale: 0.99 }}
                className="card-fx relative bg-[#F5E7C6] hover:bg-[#FAF0D7] text-[#240046] rounded-3xl p-6 sm:p-7 flex flex-col justify-between group shadow-xl"
              >
                <span className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#3B0764] via-[#D4AF37] to-[#3B0764] scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-500 z-20" />
                <Icon className="absolute -right-4 -bottom-4 w-20 h-20 text-[#3B0764]/[0.06] group-hover:scale-115 group-hover:-rotate-6 transition-all duration-500 pointer-events-none" />

                <div className="relative z-10 space-y-3">
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 rounded-2xl bg-[#3B0764] text-[#F5E7C6] group-hover:rotate-6 group-hover:scale-110 flex items-center justify-center shadow-sm transition-transform duration-300 flex-shrink-0">
                      <Icon className="w-5 h-5" />
                    </div>
                    <h3 className="text-lg sm:text-xl font-heading font-bold text-[#3B0764] tracking-tight">
                      {pillar.title}
                    </h3>
                  </div>

                  <p className="text-xs sm:text-sm text-[#4C2A69] leading-relaxed font-normal">
                    {pillar.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
