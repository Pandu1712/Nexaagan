import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { visionMetricsData } from '../../data/visionMetricsData';
import AnimatedCounter from '../common/AnimatedCounter';

const cardTags = ['Heritage', 'Colleagues', 'Partnerships', 'Shared Mission'];

export default function HistoryVisionMetrics() {
  return (
    <section
      className="w-full py-10 sm:py-14 bg-[#3B0764] text-[#FDF8EC] overflow-hidden relative"
      aria-label="History, colleagues, customers and vision"
    >
      {/* Subtle Gold Dotted Matrix Watermark Background */}
      <div
        className="absolute inset-0 pointer-events-none opacity-20"
        style={{
          backgroundImage: 'radial-gradient(#D4AF37 1.1px, transparent 1.1px)',
          backgroundSize: '26px 26px',
        }}
      />

      {/* Ambient Metallic Gold Radial Glows */}
      <div className="absolute -top-28 -right-24 w-96 h-96 rounded-full bg-[#D4AF37]/15 blur-3xl pointer-events-none" />
      <div className="absolute -bottom-28 -left-24 w-96 h-96 rounded-full bg-[#F5E7C6]/10 blur-3xl pointer-events-none" />

      <div className="container-custom relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.25 }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 mb-8 sm:mb-10"
        >
          <div className="space-y-2.5 max-w-3xl">
            <span className="inline-flex items-center px-3.5 py-1 rounded-full text-[11px] font-bold uppercase tracking-widest bg-gradient-to-r from-[#F3E2B8] to-[#D4AF37] text-[#240046]">
              Heritage &amp; Enterprise Scale
            </span>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-heading font-bold text-[#FDF8EC] tracking-tight leading-tight">
              History, colleagues, customers and vision
            </h2>
            <p className="text-[#F3EAF3] text-xs sm:text-sm lg:text-base leading-relaxed font-normal">
              We share a group-wide vision and mission to become the best provider of facilities services for colleagues, customers and communities by making people and places the best they can be.
            </p>
          </div>

          <Link
            to="/history-and-heritage"
            className="inline-flex items-center space-x-2 px-5 py-2.5 rounded-full text-xs sm:text-sm font-bold bg-gradient-to-r from-[#F3E2B8] to-[#D4AF37] hover:from-[#E5C158] hover:to-[#B8860B] text-[#240046] shadow-lg transition-all self-start lg:self-auto whitespace-nowrap flex-shrink-0 group"
          >
            <span>Explore Our Heritage</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </motion.div>

        {/* 4 Premium Metric Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
          {visionMetricsData.map((item, idx) => {
            const Icon = item.icon;
            const tagText = cardTags[idx % cardTags.length];

            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: false, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.1, ease: 'easeOut' }}
                whileHover={{ y: -8, scale: 1.02 }}
                whileTap={{ scale: 0.99 }}
                className="card-fx relative bg-[#240046]/90 hover:bg-[#2B0452] rounded-3xl p-6 sm:p-7 flex flex-col justify-between items-start group shadow-[0_14px_34px_-12px_rgba(12,0,28,0.65)] cursor-default"
              >
                {/* Top Animated Gold Shimmer Bar */}
                <span className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#F3E2B8] via-[#D4AF37] to-[#F3E2B8] scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-500 z-20" />

                {/* Subtle Background Icon Watermark */}
                <Icon className="absolute -right-4 -bottom-4 w-24 h-24 text-[#F5E7C6]/[0.06] group-hover:text-[#D4AF37]/15 group-hover:scale-115 group-hover:-rotate-12 transition-all duration-500 pointer-events-none" />

                <div className="relative z-10 w-full space-y-4">
                  {/* Top Row: Gold Icon Badge + Pill Tag */}
                  <div className="flex items-center justify-between w-full gap-2">
                    <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-[#F3E2B8] to-[#D4AF37] text-[#240046] flex items-center justify-center shadow-md group-hover:scale-110 group-hover:rotate-6 transition-all duration-300">
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="text-[10px] font-heading font-extrabold px-2.5 py-1 rounded-full bg-[#3B0764] text-[#F3E2B8] uppercase tracking-wider group-hover:bg-[#D4AF37] group-hover:text-[#240046] transition-colors duration-300">
                      {tagText}
                    </span>
                  </div>

                  {/* Bold Highlight Number with Scroll Auto-Increment */}
                  <div className="space-y-2 pt-1">
                    <div className="text-3xl sm:text-4xl font-heading font-extrabold bg-gradient-to-r from-[#FDF8EC] via-[#F3E2B8] to-[#D4AF37] bg-clip-text text-transparent tracking-tight group-hover:scale-[1.03] origin-left transition-transform duration-300">
                      <AnimatedCounter value={item.value} />
                    </div>
                    <div className="h-1 w-10 rounded-full bg-gradient-to-r from-[#D4AF37] to-[#F3E2B8] group-hover:w-20 transition-all duration-300" />
                  </div>

                  {/* Description */}
                  <p className="text-xs sm:text-sm text-[#F3EAF3]/90 group-hover:text-[#FDF8EC] font-normal leading-relaxed transition-colors duration-300">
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
