import React from 'react';
import { motion } from 'framer-motion';
import { TrendingUp, Building2, Factory } from 'lucide-react';

const marketHighlights = [
  {
    id: 'ifm-cagr',
    stat: '~8.3%',
    description: 'Forecast annual growth of Indian IFM, 2026–2031',
    icon: TrendingUp,
  },
  {
    id: 'inhouse-share',
    stat: '67.6%',
    description:
      'Share of Indian FM still delivered in-house (2025); outsourced integrated contracts growing ~9% a year',
    icon: Building2,
  },
  {
    id: 'industrial-share',
    stat: '29.5%',
    description:
      "Industrial and process sites' share of the IFM market, the largest end-user segment",
    icon: Factory,
  },
];

export default function MarketShiftSection() {
  return (
    <section
      className="w-full py-8 sm:py-12 bg-[#FDF8EC] overflow-hidden"
      aria-label="A large market still shifting to outsourced contracts"
    >
      <div className="container-custom">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.25 }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
          className="space-y-2 mb-7 sm:mb-9 max-w-4xl"
        >
          <span className="inline-flex items-center px-3.5 py-1 rounded-full text-[11px] font-bold uppercase tracking-widest bg-[#F5E7C6] text-[#3B0764]">
            India IFM Market Outlook
          </span>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-heading font-bold text-[#3B0764] tracking-tight leading-tight">
            A large market still shifting to outsourced contracts
          </h2>
          <p className="text-[#4C2A69] text-sm sm:text-base leading-relaxed font-normal">
            Integrated FM in India is forecast to grow about 8% a year; outsourced integrated contracts are growing faster than the market.
          </p>
        </motion.div>

        {/* Two-Column Grid: Left Animated Chart + Right 3 Metric Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
          {/* Left: Market Size Bar Chart Card */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: false, amount: 0.2 }}
            transition={{ duration: 0.55, ease: 'easeOut' }}
            className="lg:col-span-6 bg-[#F3EAF3] rounded-3xl p-6 sm:p-8 flex flex-col justify-between shadow-[0_10px_30px_-10px_rgba(59,7,100,0.12)]"
          >
            <div className="flex flex-wrap items-center justify-between gap-2 mb-6">
              <h3 className="text-base sm:text-lg font-heading font-bold text-[#3B0764]">
                India integrated FM market, INR Thousand Crore
              </h3>
              <span className="px-3 py-1 rounded-full text-[11px] font-bold bg-gradient-to-r from-[#F3E2B8] to-[#D4AF37] text-[#240046]">
                2025 → 2031F
              </span>
            </div>

            {/* Chart Area */}
            <div className="flex-1 flex items-end justify-center gap-10 sm:gap-16 pt-6 pb-2 px-4 min-h-[220px]">
              {/* 2025 Bar (15.5) */}
              <div className="flex flex-col items-center w-24 sm:w-32">
                <span className="text-lg sm:text-xl font-heading font-extrabold text-[#3B0764] mb-2">
                  15.5
                </span>
                <div className="w-full h-44 sm:h-48 flex items-end">
                  <motion.div
                    initial={{ scaleY: 0 }}
                    whileInView={{ scaleY: 1 }}
                    viewport={{ once: false, amount: 0.2 }}
                    transition={{ duration: 0.65, ease: 'easeOut' }}
                    style={{ originY: 1, height: '62%' }}
                    className="w-full rounded-t-2xl bg-gradient-to-t from-[#3B0764] to-[#581C87] shadow-md"
                  />
                </div>
                <div className="w-full h-px bg-[#3B0764]/25 mt-0" />
                <span className="text-xs sm:text-sm font-bold text-[#4C2A69] mt-2.5">
                  2025
                </span>
              </div>

              {/* 2031F Bar (24.9) */}
              <div className="flex flex-col items-center w-24 sm:w-32">
                <span className="text-lg sm:text-xl font-heading font-extrabold text-[#3B0764] mb-2">
                  24.9
                </span>
                <div className="w-full h-44 sm:h-48 flex items-end">
                  <motion.div
                    initial={{ scaleY: 0 }}
                    whileInView={{ scaleY: 1 }}
                    viewport={{ once: false, amount: 0.2 }}
                    transition={{ duration: 0.75, delay: 0.12, ease: 'easeOut' }}
                    style={{ originY: 1, height: '100%' }}
                    className="w-full rounded-t-2xl bg-gradient-to-t from-[#C59B27] via-[#D4AF37] to-[#F3E2B8] shadow-md"
                  />
                </div>
                <div className="w-full h-px bg-[#3B0764]/25 mt-0" />
                <span className="text-xs sm:text-sm font-bold text-[#3B0764] mt-2.5">
                  2031F
                </span>
              </div>
            </div>
          </motion.div>

          {/* Right: 3 Stat Cards */}
          <div className="lg:col-span-6 flex flex-col justify-between gap-4 sm:gap-5">
            {marketHighlights.map((item, idx) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: false, amount: 0.2 }}
                  transition={{ duration: 0.45, delay: idx * 0.12, ease: 'easeOut' }}
                  whileHover={{ x: 6, scale: 1.015 }}
                  whileTap={{ scale: 0.99 }}
                  className="card-fx flex-1 bg-[#F3EAF3] hover:bg-[#FAF5FC] rounded-2xl p-5 sm:p-6 flex items-center gap-5 shadow-[0_8px_24px_-10px_rgba(59,7,100,0.1)] group"
                >
                  <div className="flex items-center gap-4 min-w-[140px] sm:min-w-[165px]">
                    <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-[#F3E2B8] to-[#D4AF37] text-[#240046] flex items-center justify-center flex-shrink-0 shadow-sm group-hover:scale-110 group-hover:rotate-6 transition-transform duration-300">
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="text-2xl sm:text-3xl font-heading font-extrabold text-[#3B0764] tracking-tight">
                      {item.stat}
                    </span>
                  </div>
                  <p className="text-xs sm:text-sm text-[#4C2A69] leading-relaxed font-normal">
                    {item.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Sources Footer Note */}
        <p className="text-[11px] sm:text-xs text-[#6D4C8A] mt-5 leading-relaxed">
          Sources: Mordor Intelligence, India Integrated Facility Management Market (2026–2031); Mordor Intelligence, India Facility Management Market (2025 shares).
        </p>
      </div>
    </section>
  );
}
