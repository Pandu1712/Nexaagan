import React from 'react';
import { motion } from 'framer-motion';

const problemCards = [
  {
    id: 'split-accountability',
    title: 'Split accountability',
    description:
      'Housekeeping, HVAC AMC, electrical, pest control and utilities sit with different vendors. When something fails, nobody owns the outcome.',
  },
  {
    id: 'audit-exposure',
    title: 'Audit exposure',
    description:
      'Cleaning records, logbooks, HVAC and pressure data are where inspectors find gaps, and most vendors treat records as an afterthought.',
  },
  {
    id: 'wrong-fit-providers',
    title: 'Wrong-fit providers',
    description:
      'National majors are built around offices and IT parks. Local vendors are cheap but lack documentation and engineering depth.',
  },
];

export default function RegulatedSitesProblem() {
  return (
    <section
      className="w-full py-6 sm:py-8 bg-[#FDF8EC] overflow-hidden"
      aria-label="The problem: regulated sites run on fragmented vendors"
    >
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.25 }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
          className="space-y-2 mb-6 sm:mb-8 max-w-4xl"
        >
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-heading font-bold text-[#3B0764] tracking-tight leading-tight">
            The problem: regulated sites run on fragmented vendors
          </h2>
          <p className="text-[#4C2A69] text-sm sm:text-base leading-relaxed font-normal">
            When a facility fails at a pharma plant or hospital, the cost is an audit finding, a batch at risk or a patient-safety event, not just a dirty corridor.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6">
          {problemCards.map((card, idx) => (
            <motion.div
              key={card.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.2 }}
              transition={{ duration: 0.45, delay: idx * 0.12, ease: 'easeOut' }}
              whileHover={{ y: -4 }}
              className="bg-[#F3EAF3] rounded-2xl p-6 sm:p-7 flex flex-col justify-center space-y-3 shadow-sm hover:shadow-md transition-all"
            >
              <h3 className="text-lg sm:text-xl font-heading font-bold text-[#3B0764] tracking-tight">
                {card.title}
              </h3>
              <p className="text-xs sm:text-sm text-[#4C2A69] leading-relaxed font-normal">
                {card.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
