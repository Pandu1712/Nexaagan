import React from 'react';
import { motion } from 'framer-motion';
import { Building2, Users, Target, TrendingUp, CheckCircle2 } from 'lucide-react';

const positioningCards = [
  {
    id: 'national-generalists',
    tag: 'High Scale · General Offices',
    title: 'National generalists',
    description:
      'Large FM majors built for scale and brand, primarily structured around corporate offices and IT parks.',
    icon: Building2,
    highlight: false,
  },
  {
    id: 'where-we-aim',
    tag: 'Target Position',
    title: 'Where we aim to be',
    description:
      'National reach with deep, audit-ready regulated-facility expertise across India.',
    icon: TrendingUp,
    highlight: true,
  },
  {
    id: 'local-vendors',
    tag: 'Fragmented · Price-Led',
    title: 'Local vendors',
    description:
      'Roughly 35,000+ players, mostly single-service and price-led, with weak documentation and limited engineering depth.',
    icon: Users,
    highlight: false,
  },
  {
    id: 'nexaagen-today',
    tag: 'Active Foundation',
    title: 'Nexaagen today',
    description:
      'Regulated-site specialist anchored in Hyderabad & key Indian clusters, expanding outward.',
    icon: Target,
    highlight: true,
  },
];

const winReasons = [
  'Compliance layer built in, not sold as an add-on',
  'Senior attention for mid-size regulated sites the majors under-serve',
  'Single-contract accountability uniting MEP engineering, clinical hygiene, and audit-ready logs',
];

export default function CompetitiveLandscapeSection() {
  return (
    <section
      className="w-full py-10 sm:py-14 bg-[#FDF8EC] overflow-hidden"
      aria-label="Competitive landscape and positioning"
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
            Market Positioning
          </span>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-heading font-bold text-[#3B0764] tracking-tight leading-tight">
            Competitive landscape
          </h2>
          <p className="text-[#4C2A69] text-sm sm:text-base leading-relaxed font-normal">
            Crowded at both ends; thin in the middle where regulated mid-size sites sit.
          </p>
        </motion.div>

        {/* Main Grid: 2x2 Positioning Matrix (Left) + Why We Win (Right) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
          {/* 2x2 Positioning Cards */}
          <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-5">
            {positioningCards.map((card, idx) => {
              const Icon = card.icon;
              return (
                <motion.div
                  key={card.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: false, amount: 0.2 }}
                  transition={{ duration: 0.45, delay: idx * 0.09, ease: 'easeOut' }}
                  whileHover={{ y: -6, scale: 1.015 }}
                  whileTap={{ scale: 0.99 }}
                  className={`card-fx group rounded-3xl p-6 flex flex-col justify-between space-y-4 ${
                    card.highlight
                      ? 'bg-[#F5E7C6] shadow-[0_10px_28px_-10px_rgba(212,175,55,0.35)]'
                      : 'bg-[#F3EAF3] hover:bg-[#FAF5FC] shadow-[0_8px_24px_-10px_rgba(59,7,100,0.1)]'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <div
                      className={`w-10 h-10 rounded-2xl flex items-center justify-center shadow-sm group-hover:scale-110 group-hover:rotate-6 transition-transform duration-300 ${
                        card.highlight
                          ? 'bg-[#3B0764] text-[#F5E7C6]'
                          : 'bg-gradient-to-br from-[#F3E2B8] to-[#D4AF37] text-[#240046]'
                      }`}
                    >
                      <Icon className="w-5 h-5" />
                    </div>
                    <span
                      className={`px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                        card.highlight
                          ? 'bg-[#3B0764] text-[#F5E7C6]'
                          : 'bg-[#FDF8EC] text-[#3B0764]'
                      }`}
                    >
                      {card.tag}
                    </span>
                  </div>

                  <div className="space-y-1.5">
                    <h3 className="text-lg sm:text-xl font-heading font-bold text-[#3B0764] tracking-tight">
                      {card.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#4C2A69] leading-relaxed font-normal">
                      {card.description}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>

          {/* Right Panel: Why We Win */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: false, amount: 0.2 }}
            transition={{ duration: 0.55, ease: 'easeOut' }}
            className="lg:col-span-4 rounded-3xl bg-[#3B0764] text-[#FDF8EC] p-6 sm:p-8 flex flex-col justify-between shadow-xl"
          >
            <div className="space-y-5">
              <span className="inline-flex items-center px-3 py-1 rounded-full text-[10px] font-extrabold uppercase tracking-widest bg-gradient-to-r from-[#F3E2B8] to-[#D4AF37] text-[#240046]">
                NEXAAGEN Advantage
              </span>
              <h3 className="text-2xl font-heading font-bold text-[#FDF8EC] tracking-tight">
                Why we win
              </h3>
              <ul className="space-y-4">
                {winReasons.map((reason, idx) => (
                  <li
                    key={idx}
                    className="flex items-start space-x-3 text-xs sm:text-sm text-[#F3EAF3] leading-relaxed"
                  >
                    <CheckCircle2 className="w-4 h-4 text-[#D4AF37] flex-shrink-0 mt-0.5" />
                    <span>{reason}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="pt-6 mt-6 border-t border-[#D4AF37]/25">
              <p className="text-[11px] sm:text-xs text-[#F5E7C6] font-medium">
                Built specifically for mid-size regulated pharma, healthcare, and industrial operations across India.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
