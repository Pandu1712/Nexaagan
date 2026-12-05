import React from 'react';
import { motion } from 'framer-motion';
import { Wallet, Wrench, ShieldCheck, Users } from 'lucide-react';

const useOfFunds = [
  {
    id: 'working-capital',
    label: 'Working capital (payroll float)',
    share: '[ ]%',
    icon: Wallet,
  },
  {
    id: 'mobilisation',
    label: 'Mobilisation and equipment',
    share: '[ ]%',
    icon: Wrench,
  },
  {
    id: 'certifications',
    label: 'Certifications and systems (ISO 9001, 45001, 41001; CAFM software)',
    share: '[ ]%',
    icon: ShieldCheck,
  },
  {
    id: 'sales-hires',
    label: 'Sales and key hires',
    share: '[ ]%',
    icon: Users,
  },
];

export default function TheAskSection() {
  return (
    <section
      className="w-full py-10 sm:py-14 bg-[#FDF8EC] overflow-hidden"
      aria-label="The ask"
    >
      <div className="container-custom space-y-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.25 }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
          className="space-y-2.5 max-w-4xl"
        >
          <span className="inline-flex items-center px-3.5 py-1 rounded-full text-[11px] font-bold uppercase tracking-widest bg-[#F5E7C6] text-[#3B0764]">
            Capital Allocation
          </span>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-heading font-bold text-[#3B0764] tracking-tight leading-tight">
            The ask
          </h2>
          <p className="text-[#4C2A69] text-sm sm:text-base leading-relaxed font-normal">
            What the money funds and the milestones it buys.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
          {/* Left: Raising & Milestones Card */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: false, amount: 0.2 }}
            transition={{ duration: 0.55, ease: 'easeOut' }}
            className="lg:col-span-5 rounded-3xl bg-[#3B0764] text-[#FDF8EC] p-6 sm:p-8 flex flex-col justify-between shadow-xl space-y-6"
          >
            <div className="space-y-3">
              <span className="inline-flex items-center px-3 py-1 rounded-full text-[10px] font-extrabold uppercase tracking-widest bg-gradient-to-r from-[#F3E2B8] to-[#D4AF37] text-[#240046]">
                Raising
              </span>
              <div className="text-4xl sm:text-5xl font-heading font-extrabold text-[#F3E2B8] tracking-tight">
                ₹[X] Cr
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-white/10 space-y-1.5">
              <span className="text-[11px] font-bold uppercase tracking-wider text-[#F5E7C6] block">
                Target Milestones
              </span>
              <p className="text-xs sm:text-sm text-[#FDF8EC] leading-relaxed font-medium">
                Milestones: [ ] sites, ₹[ ] Cr annual revenue, EBITDA positive by month [ ]
              </p>
            </div>
          </motion.div>

          {/* Right: Use of Funds List */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: false, amount: 0.2 }}
            transition={{ duration: 0.55, ease: 'easeOut' }}
            className="lg:col-span-7 bg-[#F3EAF3] rounded-3xl p-6 sm:p-8 flex flex-col justify-between shadow-[0_10px_30px_-10px_rgba(59,7,100,0.12)] space-y-5"
          >
            <h3 className="text-lg sm:text-xl font-heading font-bold text-[#3B0764] tracking-tight">
              Use of funds
            </h3>

            <div className="space-y-3.5">
              {useOfFunds.map((item, idx) => {
                const Icon = item.icon;
                return (
                  <motion.div
                    key={item.id}
                    initial={{ opacity: 0, y: 14 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: false, amount: 0.2 }}
                    transition={{ duration: 0.4, delay: idx * 0.08, ease: 'easeOut' }}
                    className="flex items-center justify-between gap-4 p-4 rounded-2xl bg-[#FDF8EC] shadow-xs"
                  >
                    <div className="flex items-center space-x-3.5 min-w-0">
                      <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#F3E2B8] to-[#D4AF37] text-[#240046] flex items-center justify-center flex-shrink-0 shadow-sm">
                        <Icon className="w-4 h-4" />
                      </div>
                      <span className="text-xs sm:text-sm font-semibold text-[#3B0764] leading-snug">
                        {item.label}
                      </span>
                    </div>
                    <span className="text-sm sm:text-base font-mono font-extrabold text-[#B8860B] flex-shrink-0">
                      {item.share}
                    </span>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
