import React from 'react';
import { motion } from 'framer-motion';
import { Layers, FileCheck2, Building2, ArrowDown } from 'lucide-react';

const problemCards = [
  {
    id: 'split-accountability',
    number: '01',
    title: 'Split accountability',
    description:
      'Housekeeping, HVAC AMC, electrical, pest control and utilities sit with different vendors. When something fails, nobody owns the outcome.',
    icon: Layers,
  },
  {
    id: 'audit-exposure',
    number: '02',
    title: 'Audit exposure',
    description:
      'Cleaning records, logbooks, HVAC and pressure data are where inspectors find gaps, and most vendors treat records as an afterthought.',
    icon: FileCheck2,
  },
  {
    id: 'wrong-fit-providers',
    number: '03',
    title: 'Wrong-fit providers',
    description:
      'National majors are built around offices and IT parks. Local vendors are cheap but lack documentation and engineering depth.',
    icon: Building2,
  },
];

export default function RegulatedSitesProblem() {
  return (
    <section
      className="relative w-full py-10 sm:py-14 bg-[#3B0764] text-[#FDF8EC] overflow-hidden"
      aria-label="The problem: regulated sites run on fragmented vendors"
    >
      {/* Subtle Ambient Gold Glow */}
      <div className="absolute -top-24 -right-24 w-80 h-80 rounded-full bg-[#D4AF37]/10 blur-3xl pointer-events-none" />
      <div className="absolute -bottom-24 -left-24 w-80 h-80 rounded-full bg-[#F5E7C6]/10 blur-3xl pointer-events-none" />

      <div className="container-custom relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.25 }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8 sm:mb-10"
        >
          <div className="space-y-2.5 max-w-3xl">
            <span className="inline-flex items-center px-3.5 py-1 rounded-full text-[11px] font-bold uppercase tracking-widest bg-gradient-to-r from-[#F3E2B8] to-[#D4AF37] text-[#240046]">
              Why Single-Contract FM Matters
            </span>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-heading font-bold text-[#FDF8EC] tracking-tight leading-tight">
              The problem: regulated sites run on fragmented vendors
            </h2>
            <p className="text-[#F3EAF3] text-sm sm:text-base leading-relaxed font-normal">
              When a facility fails at a pharma plant or hospital, the cost is an audit finding, a batch at risk or a patient-safety event, not just a dirty corridor.
            </p>
          </div>

          <a
            href="#services-grid"
            className="inline-flex items-center space-x-2 px-5 py-2.5 rounded-full text-xs sm:text-sm font-bold bg-gradient-to-r from-[#F3E2B8] to-[#D4AF37] hover:from-[#E5C158] hover:to-[#B8860B] text-[#240046] shadow-md transition-all self-start lg:self-auto whitespace-nowrap flex-shrink-0"
          >
            <span>See Our Integrated Solution</span>
            <ArrowDown className="w-4 h-4" />
          </a>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-7">
          {problemCards.map((card, idx) => {
            const Icon = card.icon;
            return (
              <motion.div
                key={card.id}
                initial={{ opacity: 0, y: 26 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: false, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.12, ease: 'easeOut' }}
                whileHover={{ y: -8, scale: 1.015 }}
                whileTap={{ scale: 0.99 }}
                className="card-fx relative bg-[#F3EAF3] hover:bg-[#FAF5FC] text-[#2E1047] rounded-3xl p-6 sm:p-8 flex flex-col justify-between group shadow-xl"
              >
                <span className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#D4AF37] via-[#F3E2B8] to-[#3B0764] scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-500 z-20" />
                <Icon className="absolute -right-4 -bottom-4 w-24 h-24 text-[#3B0764]/[0.05] group-hover:text-[#D4AF37]/15 group-hover:scale-115 group-hover:-rotate-6 transition-all duration-500 pointer-events-none" />

                <div className="relative z-10 space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-[#F3E2B8] to-[#D4AF37] text-[#240046] flex items-center justify-center shadow-sm group-hover:scale-110 group-hover:rotate-6 transition-transform duration-300">
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="text-xs font-mono font-extrabold px-2.5 py-1 rounded-full bg-[#3B0764] text-[#F5E7C6] group-hover:bg-[#D4AF37] group-hover:text-[#240046] transition-colors duration-300">
                      {card.number}
                    </span>
                  </div>

                  <div className="space-y-2">
                    <h3 className="text-xl font-heading font-bold text-[#3B0764] tracking-tight">
                      {card.title}
                    </h3>
                    <div className="h-1 w-10 rounded-full bg-[#D4AF37] group-hover:w-16 transition-all duration-300" />
                  </div>

                  <p className="text-xs sm:text-sm text-[#4C2A69] leading-relaxed font-normal">
                    {card.description}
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
