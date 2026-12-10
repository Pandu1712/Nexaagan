import React from 'react';
import { motion } from 'framer-motion';
import { TrendingUp, PieChart, ShieldCheck, Clock } from 'lucide-react';

const glanceItems = [
  {
    id: 'market',
    tag: 'Market Scale',
    value: '₹1.3L Cr+',
    label: 'India integrated FM market, 2025',
    icon: TrendingUp,
  },
  {
    id: 'headroom',
    tag: 'Outsourcing Headroom',
    value: '~68%',
    label: 'of Indian FM still run in-house: the outsourcing headroom',
    icon: PieChart,
  },
  {
    id: 'focus',
    tag: 'Core Wedge',
    value: 'Pharma first',
    label: 'Then hospitals, then industrial and commercial sites',
    icon: ShieldCheck,
  },
  {
    id: 'operations',
    tag: 'Audit Discipline',
    value: '24/7/365',
    label: 'Audit-ready MEP, hygiene & facility operations across India',
    icon: Clock,
  },
];

export default function NexaagenAtAGlance() {
  return (
    <section className="w-full py-8 sm:py-10 bg-[#FDF8EC] overflow-hidden" aria-label="Nexaagen at a glance">
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.25 }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-7 sm:mb-9"
        >
          <div className="space-y-2 max-w-3xl">
            <span className="inline-flex items-center px-3.5 py-1 rounded-full text-[11px] font-bold uppercase tracking-widest bg-[#F5E7C6] text-[#3B0764]">
              Executive Snapshot
            </span>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-heading font-bold text-[#3B0764] tracking-tight leading-tight">
              Nexaagen at a glance
            </h2>
            <p className="text-[#4C2A69] text-sm sm:text-base leading-relaxed font-normal">
              One accountable partner supplying institute-sourced, basic-to-advanced trained workforce and audit-ready facility operations for organizations across India.
            </p>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
          {glanceItems.map((item, idx) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: false, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.1, ease: 'easeOut' }}
                whileHover={{ y: -8, scale: 1.015 }}
                whileTap={{ scale: 0.99 }}
                className="card-fx relative bg-[#F3EAF3] hover:bg-[#FAF5FC] rounded-3xl p-6 sm:p-7 flex flex-col justify-between group shadow-[0_8px_28px_-10px_rgba(59,7,100,0.12)]"
              >
                {/* Top animated gold-purple accent bar */}
                <span className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#D4AF37] via-[#F3E2B8] to-[#3B0764] scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-500 z-20" />

                {/* Subtle Watermark Icon */}
                <Icon className="absolute -right-4 -bottom-4 w-24 h-24 text-[#3B0764]/[0.05] group-hover:text-[#D4AF37]/15 group-hover:scale-115 group-hover:-rotate-6 transition-all duration-500 pointer-events-none" />

                <div className="relative z-10 space-y-5">
                  <div className="flex items-center justify-between gap-2">
                    <div className="w-11 h-11 rounded-2xl bg-[#3B0764] text-[#F5E7C6] group-hover:bg-gradient-to-br group-hover:from-[#E5C158] group-hover:to-[#C59B27] group-hover:text-[#240046] group-hover:rotate-6 group-hover:scale-110 flex items-center justify-center shadow-sm transition-all duration-300">
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider bg-[#F5E7C6] text-[#3B0764] group-hover:bg-[#3B0764] group-hover:text-[#F5E7C6] transition-colors duration-300">
                      {item.tag}
                    </span>
                  </div>

                  <div className="space-y-2">
                    <div className="text-3xl sm:text-[34px] font-heading font-extrabold text-[#3B0764] tracking-tight leading-none">
                      {item.value}
                    </div>
                    <div className="h-1 w-12 rounded-full bg-gradient-to-r from-[#D4AF37] to-[#3B0764] group-hover:w-20 transition-all duration-300" />
                  </div>

                  <p className="text-xs sm:text-sm text-[#4C2A69] leading-relaxed font-normal">
                    {item.label}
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
