import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import esgSolarImg from '../../assets/esg/esg-solar-installation.jpg';

export default function ESGCommitmentCard() {
  const pillars = [
    {
      id: 'net-zero',
      title: "Net zero targets and customers' goals",
      description: "Working towards our 2035 Net Zero target, we help our customers achieve their ESG goals, helping positively impact their initiatives, especially those concerning the environment.",
      link: '/esg#environmental',
    },
    {
      id: 'communities',
      title: 'Supporting best communities',
      description: 'With 1,500+ colleagues across India, we have a responsibility to the communities in which we operate and society as a whole. Learn more about our community outreach, DE&I and People into Work scheme.',
      link: '/esg#social',
    },
    {
      id: 'governance',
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
            {pillars.map((pillar, idx) => (
              <motion.div
                key={pillar.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: false, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.12, ease: 'easeOut' }}
                whileHover={{ x: 6, scale: 1.01 }}
                whileTap={{ scale: 0.99 }}
                className="card-fx w-full bg-[#F3EAF3] hover:bg-[#FAF5FC] rounded-xl sm:rounded-2xl p-3.5 sm:p-4 shadow-sm flex-1 flex flex-col justify-between group"
              >
                <div className="space-y-1">
                  <h3 className="font-heading font-bold text-[#3B0764] text-sm sm:text-base leading-snug">
                    {pillar.title}
                  </h3>
                  <p className="text-[#4C2A69] text-xs sm:text-[13px] leading-relaxed">
                    {pillar.description}
                  </p>
                </div>
                <div className="pt-2">
                  <Link
                    to={pillar.link}
                    className="inline-flex items-center text-xs font-semibold text-[#3B0764] hover:text-[#B8860B] hover:underline group/link transition-colors"
                  >
                    <span>Find out more</span>
                    <ArrowRight className="w-3.5 h-3.5 ml-1 transition-transform group-hover/link:translate-x-1" />
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

