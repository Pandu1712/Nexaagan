import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Leaf, Users, ShieldCheck } from 'lucide-react';
import esgSolarImg from '../../assets/esg/esg-solar-installation.jpg';

export default function ESGCommitmentCard() {
  const pillars = [
    {
      id: 'net-zero',
      icon: Leaf,
      title: "Net zero targets and customers' goals",
      description: "Working towards our 2035 Net Zero target, we help our customers achieve their ESG goals, helping positively impact their initiatives, especially those concerning the environment.",
      link: '/esg#environmental',
    },
    {
      id: 'communities',
      icon: Users,
      title: 'Supporting best communities',
      description: 'With 150+ colleagues across Hyderabad, we have a responsibility to the communities in which we operate and society as a whole. Learn more about our community outreach, DE&I and People into Work scheme.',
      link: '/esg#social',
    },
    {
      id: 'governance',
      icon: ShieldCheck,
      title: 'Built on good governance',
      description: 'Responsible and sustainable management practices to protect our people, our communities, our customers and our stakeholders – safeguarding our long-term success.',
      link: '/esg#governance',
    },
  ];

  return (
    <section className="w-full py-6 sm:py-8 bg-[#FDF8EC] overflow-hidden">
      <div className="container-custom">
        {/* Section Header (Aligned strictly to Navbar container-custom width) */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.25 }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
          className="w-full text-left space-y-1 mb-4 sm:mb-6"
        >
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-heading font-bold text-[#3B0764] tracking-tight leading-tight whitespace-normal break-words xl:whitespace-nowrap">
            NEXAAGEN ESG commitment
          </h2>
          <p className="text-[#4C2A69] text-xs sm:text-sm font-normal">
            Doing the right things in the right way – the NEXAAGEN way.
          </p>
        </motion.div>

        {/* Two-Column Grid: Equal 50% / 50% Width & Compact Equal Heights */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8 items-stretch">
          {/* Left Column: Rooftop Solar Panel Infrastructure Photo (Left-to-Right Scroll Reveal) */}
          <motion.div
            initial={{ opacity: 0, x: -36 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: false, amount: 0.2 }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            className="w-full flex flex-col"
          >
            <div className="relative rounded-2xl overflow-hidden shadow-md group w-full h-full flex-1 min-h-[250px] sm:min-h-[300px]">
              <img
                src={esgSolarImg}
                alt="NEXAAGEN Renewable Solar Energy and Sustainability Infrastructure"
                className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                loading="lazy"
              />
            </div>
          </motion.div>

          {/* Right Column: 3 Compact ESG Pillars matching Left Image Height (Staggered Scroll & Hover Effects) */}
          <div className="w-full flex flex-col justify-between space-y-2.5 sm:space-y-3">
            {pillars.map((pillar, idx) => {
              const Icon = pillar.icon;
              return (
                <motion.div
                  key={pillar.id}
                  initial={{ opacity: 0, x: 24, y: 16 }}
                  whileInView={{ opacity: 1, x: 0, y: 0 }}
                  viewport={{ once: false, amount: 0.2 }}
                  transition={{ duration: 0.45, delay: idx * 0.12, ease: 'easeOut' }}
                  whileHover={{ x: 8, y: -3, scale: 1.015 }}
                  whileTap={{ scale: 0.99 }}
                  className="card-fx w-full bg-[#F3EAF3] hover:bg-[#FAF5FC] rounded-xl sm:rounded-2xl p-3.5 sm:p-4 shadow-sm hover:shadow-lg transition-colors duration-300 flex-1 flex flex-col justify-between group cursor-pointer"
                >
                  {/* Animated Left Gold-to-Purple Accent Bar */}
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-y-0 left-0 w-[3px] bg-gradient-to-b from-[#D4AF37] via-[#F3E2B8] to-[#3B0764] scale-y-0 group-hover:scale-y-100 origin-top transition-transform duration-500"
                  />
                  {/* Subtle Corner Radial Glow on Hover */}
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute -top-10 -right-10 w-28 h-28 rounded-full bg-gradient-to-br from-[#D4AF37]/20 to-[#3B0764]/10 blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                  />

                  <div className="relative z-10 flex items-start gap-3">
                    <div className="shrink-0 mt-0.5 w-9 h-9 rounded-xl bg-gradient-to-br from-[#3B0764] to-[#240046] text-[#F3E2B8] flex items-center justify-center shadow-sm group-hover:scale-110 group-hover:rotate-3 group-hover:shadow-md transition-all duration-300">
                      <Icon className="w-4 h-4 text-[#D4AF37]" />
                    </div>
                    <div className="space-y-1">
                      <h3 className="font-heading font-bold text-[#3B0764] group-hover:text-[#240046] text-sm sm:text-base leading-snug transition-colors">
                        {pillar.title}
                      </h3>
                      <p className="text-[#4C2A69] text-xs sm:text-[13px] leading-relaxed">
                        {pillar.description}
                      </p>
                    </div>
                  </div>
                  <div className="relative z-10 pt-2 pl-12">
                    <Link
                      to={pillar.link}
                      className="inline-flex items-center text-xs font-semibold text-[#3B0764] hover:text-[#B8860B] hover:underline group/link transition-colors"
                    >
                      <span>Find out more</span>
                      <ArrowRight className="w-3.5 h-3.5 ml-1 transition-transform duration-300 group-hover/link:translate-x-1.5" />
                    </Link>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

