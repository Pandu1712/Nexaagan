import React from 'react';
import { motion } from 'framer-motion';
import { visionMetricsData } from '../../data/visionMetricsData';
import AnimatedCounter from '../common/AnimatedCounter';

const cardAccents = [
  {
    glow: 'bg-[#D4AF37]/20',
    iconBox: 'bg-[#F5E7C6] text-[#3B0764] group-hover:bg-[#3B0764] group-hover:text-[#F5E7C6]',
    bar: 'from-[#3B0764] to-[#D4AF37]',
    numberColor: 'text-[#3B0764]',
    tagBg: 'bg-[#F5E7C6] text-[#3B0764]',
    tagText: 'Heritage',
  },
  {
    glow: 'bg-[#3B0764]/15',
    iconBox: 'bg-[#F5E7C6] text-[#3B0764] group-hover:bg-[#3B0764] group-hover:text-[#F5E7C6]',
    bar: 'from-[#D4AF37] to-[#3B0764]',
    numberColor: 'text-[#3B0764]',
    tagBg: 'bg-[#F5E7C6] text-[#3B0764]',
    tagText: 'Global Team',
  },
  {
    glow: 'bg-[#D4AF37]/20',
    iconBox: 'bg-[#F5E7C6] text-[#3B0764] group-hover:bg-[#3B0764] group-hover:text-[#F5E7C6]',
    bar: 'from-[#3B0764] to-[#D4AF37]',
    numberColor: 'text-[#3B0764]',
    tagBg: 'bg-[#F5E7C6] text-[#3B0764]',
    tagText: 'Partnerships',
  },
  {
    glow: 'bg-[#3B0764]/15',
    iconBox: 'bg-[#F5E7C6] text-[#3B0764] group-hover:bg-[#3B0764] group-hover:text-[#F5E7C6]',
    bar: 'from-[#D4AF37] to-[#3B0764]',
    numberColor: 'text-[#3B0764]',
    tagBg: 'bg-[#F5E7C6] text-[#3B0764]',
    tagText: 'Shared Mission',
  },
];

export default function HistoryVisionMetrics() {
  return (
    <section className="w-full py-6 sm:py-8 bg-[#FDF8EC] overflow-hidden relative">
      {/* Subtle Dotted Matrix Watermark Background */}
      <div
        className="absolute inset-0 pointer-events-none opacity-40"
        style={{
          backgroundImage: 'radial-gradient(#cbd5e1 1.2px, transparent 1.2px)',
          backgroundSize: '24px 24px'
        }}
      />

      <div className="container-custom relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
          className="w-full text-left space-y-2 mb-8 sm:mb-10"
        >
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-heading font-bold text-brand-navy tracking-tight leading-tight whitespace-normal break-words xl:whitespace-nowrap">
            History, colleagues, customers and vision
          </h2>
          <p className="text-slate-600 text-xs sm:text-sm lg:text-base leading-relaxed font-normal max-w-3xl">
            We share a group-wide vision and mission to become the best provider of facilities services for colleagues, customers and communities by making people and places the best they can be.
          </p>
        </motion.div>

        {/* 4 Metrics Cards Grid with Interactive Effects */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-10 sm:mt-14">
          {visionMetricsData.map((item, idx) => {
            const Icon = item.icon;
            const accent = cardAccents[idx % cardAccents.length];

            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: false, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.1, ease: 'easeOut' }}
                whileHover={{ y: -8 }}
                className="relative bg-[#F3EAF3] border border-[#D4AF37]/30 rounded-3xl p-6 sm:p-8 shadow-[0_6px_28px_-8px_rgba(59,7,100,0.08)] hover:shadow-[0_22px_45px_-12px_rgba(59,7,100,0.16)] transition-shadow duration-300 flex flex-col justify-between items-start overflow-hidden group cursor-default"
              >
                {/* Ambient Corner Glow on Hover */}
                <div
                  className={`absolute -right-10 -top-10 w-32 h-32 ${accent.glow} rounded-full blur-2xl opacity-40 group-hover:opacity-100 group-hover:scale-150 transition-all duration-500 pointer-events-none`}
                />

                {/* Subtle Background Icon Watermark */}
                <Icon className="absolute -right-4 -bottom-4 w-24 h-24 text-slate-100/80 group-hover:text-slate-200/70 group-hover:scale-110 group-hover:-rotate-12 transition-all duration-500 pointer-events-none" />

                <div className="relative z-10 w-full space-y-4">
                  {/* Top Row: Animated Icon Badge + Pill Tag */}
                  <div className="flex items-center justify-between w-full">
                    <div
                      className={`w-12 h-12 rounded-2xl ${accent.iconBox} flex items-center justify-center shadow-sm group-hover:scale-110 group-hover:-rotate-6 group-hover:shadow-md transition-all duration-300`}
                    >
                      <Icon className="w-5 h-5 transition-transform duration-300" />
                    </div>
                    <span
                      className={`text-[11px] font-heading font-bold px-2.5 py-1 rounded-full ${accent.tagBg} uppercase tracking-wider opacity-85 group-hover:opacity-100 transition-opacity`}
                    >
                      {accent.tagText}
                    </span>
                  </div>

                  {/* Bold Highlight Number with Scroll Auto-Increment */}
                  <div className={`text-3xl sm:text-4xl font-heading font-extrabold ${accent.numberColor} tracking-tight pt-1 group-hover:scale-[1.03] origin-left transition-transform duration-300`}>
                    <AnimatedCounter value={item.value} />
                  </div>

                  {/* Description */}
                  <p className="text-xs sm:text-sm text-slate-600 group-hover:text-slate-800 font-medium leading-relaxed transition-colors duration-300">
                    {item.label}
                  </p>
                </div>

                {/* Animated Expanding Bottom Accent Line */}
                <div
                  className={`absolute bottom-0 left-0 h-1 w-0 group-hover:w-full bg-gradient-to-r ${accent.bar} transition-all duration-500 ease-out`}
                />
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
