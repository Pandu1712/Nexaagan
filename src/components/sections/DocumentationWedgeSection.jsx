import React from 'react';
import { motion } from 'framer-motion';
import { FlaskConical, Stethoscope, Factory, CheckCircle2 } from 'lucide-react';

const phases = [
  {
    id: 'phase-1',
    phase: 'PHASE 1',
    title: 'Pharma and life-science sites',
    description: 'Manufacturing blocks, QC labs, warehouses and utility areas',
    icon: FlaskConical,
  },
  {
    id: 'phase-2',
    phase: 'PHASE 2',
    title: 'Hospitals',
    description:
      'Patient, public and back-of-house areas; building services; infection-control-aligned practices',
    icon: Stethoscope,
  },
  {
    id: 'phase-3',
    phase: 'PHASE 3',
    title: 'Industrial and commercial',
    description:
      'Factories, warehouses, business parks and hotels, served from the same platform',
    icon: Factory,
  },
];

const whyPharmaFirst = [
  "Higher switching cost once a provider is embedded in a site's SOPs and audit history",
  'Willingness to pay for documented, verifiable service over the lowest manpower rate',
  'Dedicated cGMP-aligned SOPs, cleanroom discipline, and audit-ready inspection logs',
];

export default function DocumentationWedgeSection() {
  return (
    <section
      className="w-full py-10 sm:py-14 bg-[#FDF8EC] overflow-hidden"
      aria-label="Our wedge: start where documentation matters most"
    >
      <div className="container-custom space-y-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.25 }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
          className="space-y-2.5 max-w-4xl"
        >
          <span className="inline-flex items-center px-3.5 py-1 rounded-full text-[11px] font-bold uppercase tracking-widest bg-[#F5E7C6] text-[#3B0764]">
            Strategic Sector Rollout
          </span>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-heading font-bold text-[#3B0764] tracking-tight leading-tight">
            Our wedge: start where documentation matters most
          </h2>
          <p className="text-[#4C2A69] text-sm sm:text-base leading-relaxed font-normal">
            Pharma sites pay for reliability and audit readiness, and rarely switch a provider that has passed their inspections.
          </p>
        </motion.div>

        {/* 3 Phase Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-7">
          {phases.map((item, idx) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: false, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.12, ease: 'easeOut' }}
                whileHover={{ y: -8, scale: 1.015 }}
                whileTap={{ scale: 0.99 }}
                className="card-fx relative bg-[#F3EAF3] hover:bg-[#FAF5FC] rounded-3xl p-6 sm:p-8 flex flex-col justify-between group shadow-[0_8px_28px_-10px_rgba(59,7,100,0.12)]"
              >
                <span className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#D4AF37] via-[#F3E2B8] to-[#3B0764] scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-500 z-20" />
                <Icon className="absolute -right-4 -bottom-4 w-24 h-24 text-[#3B0764]/[0.05] group-hover:text-[#D4AF37]/15 group-hover:scale-115 group-hover:-rotate-6 transition-all duration-500 pointer-events-none" />

                <div className="relative z-10 space-y-4">
                  <div className="flex items-center justify-between gap-2">
                    <span className="px-3 py-1 rounded-full text-[11px] font-extrabold tracking-widest bg-gradient-to-r from-[#F3E2B8] to-[#D4AF37] text-[#240046]">
                      {item.phase}
                    </span>
                    <div className="w-10 h-10 rounded-2xl bg-[#3B0764] text-[#F5E7C6] group-hover:bg-gradient-to-br group-hover:from-[#E5C158] group-hover:to-[#C59B27] group-hover:text-[#240046] group-hover:rotate-6 group-hover:scale-110 flex items-center justify-center shadow-sm transition-all duration-300">
                      <Icon className="w-5 h-5" />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <h3 className="text-xl font-heading font-bold text-[#3B0764] tracking-tight">
                      {item.title}
                    </h3>
                    <div className="h-1 w-12 rounded-full bg-gradient-to-r from-[#D4AF37] to-[#3B0764] group-hover:w-20 transition-all duration-300" />
                  </div>

                  <p className="text-xs sm:text-sm text-[#4C2A69] leading-relaxed font-normal">
                    {item.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Bottom Highlighted Callout: Why pharma first */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.2 }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
          className="rounded-3xl bg-[#3B0764] text-[#FDF8EC] p-6 sm:p-8 shadow-xl"
        >
          <h3 className="text-lg sm:text-xl font-heading font-bold text-[#F3E2B8] mb-4">
            Why pharma first
          </h3>
          <ul className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6">
            {whyPharmaFirst.map((point, idx) => (
              <li key={idx} className="flex items-start space-x-3 text-xs sm:text-sm text-[#F3EAF3] leading-relaxed">
                <CheckCircle2 className="w-4 h-4 text-[#D4AF37] flex-shrink-0 mt-0.5" />
                <span>{point}</span>
              </li>
            ))}
          </ul>
        </motion.div>
      </div>
    </section>
  );
}
