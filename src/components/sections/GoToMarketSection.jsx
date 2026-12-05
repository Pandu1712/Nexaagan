import React from 'react';
import { motion } from 'framer-motion';
import { Anchor, Layers, Rocket, CheckCircle2 } from 'lucide-react';

const gtmPhases = [
  {
    id: 'anchor',
    horizon: 'MONTHS 0–6',
    title: 'Anchor',
    description:
      'Anchor pharma sites in Hyderabad; prove service levels and audit outcomes',
    icon: Anchor,
  },
  {
    id: 'deepen',
    horizon: 'MONTHS 6–18',
    title: 'Deepen',
    description:
      'Cluster expansion across regulated sites; hospital contracts, case studies and references',
    icon: Layers,
  },
  {
    id: 'expand',
    horizon: 'MONTHS 18–36',
    title: 'Expand',
    description:
      'Second city; industrial and commercial accounts on the same platform',
    icon: Rocket,
  },
];

const channels = [
  "Founders' network of site and engineering heads",
  'Procurement tenders',
  'Referrals from EHS and validation consultants',
  'Expansion within multi-site clients',
];

export default function GoToMarketSection() {
  return (
    <section
      className="w-full py-10 sm:py-14 bg-[#FDF8EC] overflow-hidden"
      aria-label="Go-to-market roadmap"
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
            Growth Roadmap
          </span>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-heading font-bold text-[#3B0764] tracking-tight leading-tight">
            Go-to-market
          </h2>
          <p className="text-[#4C2A69] text-sm sm:text-base leading-relaxed font-normal">
            Win anchor sites in one cluster, then expand by referral and sector.
          </p>
        </motion.div>

        {/* 3 Horizon Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-7">
          {gtmPhases.map((item, idx) => {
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
                      {item.horizon}
                    </span>
                    <div className="w-10 h-10 rounded-2xl bg-[#3B0764] text-[#F5E7C6] group-hover:bg-gradient-to-br group-hover:from-[#E5C158] group-hover:to-[#C59B27] group-hover:text-[#240046] group-hover:rotate-6 group-hover:scale-110 flex items-center justify-center shadow-sm transition-all duration-300">
                      <Icon className="w-5 h-5" />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <h3 className="text-xl sm:text-2xl font-heading font-bold text-[#3B0764] tracking-tight">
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

        {/* Channels Highlighted Box */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.2 }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
          className="rounded-3xl bg-[#3B0764] text-[#FDF8EC] p-6 sm:p-8 shadow-xl"
        >
          <h3 className="text-lg sm:text-xl font-heading font-bold text-[#F3E2B8] mb-4">
            Channels
          </h3>
          <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
            {channels.map((ch, idx) => (
              <li
                key={idx}
                className="flex items-start space-x-2.5 text-xs sm:text-sm text-[#F3EAF3] leading-relaxed"
              >
                <CheckCircle2 className="w-4 h-4 text-[#D4AF37] flex-shrink-0 mt-0.5" />
                <span>{ch}</span>
              </li>
            ))}
          </ul>
        </motion.div>
      </div>
    </section>
  );
}
