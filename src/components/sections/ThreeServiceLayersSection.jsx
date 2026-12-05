import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Wrench, ShieldCheck, CheckCircle2 } from 'lucide-react';

const serviceLayers = [
  {
    id: 'soft-services',
    layer: 'LAYER 01',
    title: 'Soft Services',
    icon: Sparkles,
    highlight: false,
    items: [
      'Housekeeping and zone-specific cleaning',
      'Sanitisation and washroom hygiene',
      'Waste segregation and collection-point upkeep',
      'Pest control and specialised cleaning',
    ],
  },
  {
    id: 'technical-services',
    layer: 'LAYER 02',
    title: 'Technical Services',
    icon: Wrench,
    highlight: false,
    items: [
      'HVAC operation and filter maintenance',
      'Electrical, mechanical, plumbing and water systems',
      'Planned maintenance and breakdown response',
      'Asset registers and equipment logbooks',
    ],
  },
  {
    id: 'compliance-management',
    layer: 'LAYER 03 · DIFFERENTIATOR',
    title: 'Compliance & Management',
    icon: ShieldCheck,
    highlight: true,
    items: [
      'SOPs, checklists and maintenance calendars',
      'Audit-ready records and KPI reporting',
      'Helpdesk, escalation and vendor control',
      'Consultancy and facility projects',
    ],
  },
];

export default function ThreeServiceLayersSection() {
  return (
    <section
      className="w-full py-10 sm:py-14 bg-[#FDF8EC] overflow-hidden"
      aria-label="One contract, three service layers"
    >
      <div className="container-custom">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.25 }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
          className="space-y-2.5 mb-8 sm:mb-10 max-w-4xl"
        >
          <span className="inline-flex items-center px-3.5 py-1 rounded-full text-[11px] font-bold uppercase tracking-widest bg-[#F5E7C6] text-[#3B0764]">
            Business &amp; Delivery Model
          </span>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-heading font-bold text-[#3B0764] tracking-tight leading-tight">
            One contract, three service layers
          </h2>
          <p className="text-[#4C2A69] text-sm sm:text-base leading-relaxed font-normal">
            Soft and technical services under a single site lead, with a compliance layer that most competitors do not offer.
          </p>
        </motion.div>

        {/* 3 Layer Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-7 items-stretch">
          {serviceLayers.map((layer, idx) => {
            const Icon = layer.icon;
            return (
              <motion.div
                key={layer.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: false, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.12, ease: 'easeOut' }}
                whileHover={{ y: -8, scale: 1.015 }}
                whileTap={{ scale: 0.99 }}
                className={`card-fx relative rounded-3xl p-6 sm:p-8 flex flex-col justify-between group ${
                  layer.highlight
                    ? 'bg-[#3B0764] text-[#FDF8EC] shadow-xl'
                    : 'bg-[#F3EAF3] hover:bg-[#FAF5FC] text-[#2E1047] shadow-[0_8px_28px_-10px_rgba(59,7,100,0.12)]'
                }`}
              >
                {/* Top animated shimmer accent bar */}
                <span className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#D4AF37] via-[#F3E2B8] to-[#3B0764] scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-500 z-20" />

                {/* Subtle watermark icon */}
                <Icon
                  className={`absolute -right-4 -bottom-4 w-24 h-24 group-hover:scale-115 group-hover:-rotate-6 transition-all duration-500 pointer-events-none ${
                    layer.highlight
                      ? 'text-[#F5E7C6]/[0.07] group-hover:text-[#D4AF37]/15'
                      : 'text-[#3B0764]/[0.05] group-hover:text-[#D4AF37]/15'
                  }`}
                />

                <div className="relative z-10 space-y-5">
                  {/* Top Badge + Icon */}
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`px-3 py-1 rounded-full text-[10px] font-extrabold uppercase tracking-widest ${
                        layer.highlight
                          ? 'bg-gradient-to-r from-[#F3E2B8] to-[#D4AF37] text-[#240046]'
                          : 'bg-[#F5E7C6] text-[#3B0764]'
                      }`}
                    >
                      {layer.layer}
                    </span>
                    <div
                      className={`w-11 h-11 rounded-2xl flex items-center justify-center shadow-sm group-hover:rotate-6 group-hover:scale-110 transition-all duration-300 ${
                        layer.highlight
                          ? 'bg-gradient-to-br from-[#F3E2B8] to-[#D4AF37] text-[#240046]'
                          : 'bg-[#3B0764] text-[#F5E7C6] group-hover:bg-gradient-to-br group-hover:from-[#E5C158] group-hover:to-[#C59B27] group-hover:text-[#240046]'
                      }`}
                    >
                      <Icon className="w-5 h-5" />
                    </div>
                  </div>

                  {/* Layer Title + Divider */}
                  <div className="space-y-2">
                    <h3
                      className={`text-xl sm:text-2xl font-heading font-bold tracking-tight ${
                        layer.highlight ? 'text-[#F3E2B8]' : 'text-[#3B0764]'
                      }`}
                    >
                      {layer.title}
                    </h3>
                    <div
                      className={`h-1 w-12 rounded-full group-hover:w-20 transition-all duration-300 ${
                        layer.highlight
                          ? 'bg-[#D4AF37]'
                          : 'bg-gradient-to-r from-[#D4AF37] to-[#3B0764]'
                      }`}
                    />
                  </div>

                  {/* Bullet List */}
                  <ul className="space-y-3 pt-1">
                    {layer.items.map((point, pIdx) => (
                      <li
                        key={pIdx}
                        className={`flex items-start space-x-2.5 text-xs sm:text-sm leading-relaxed ${
                          layer.highlight ? 'text-[#F3EAF3]' : 'text-[#4C2A69]'
                        }`}
                      >
                        <CheckCircle2
                          className={`w-4 h-4 flex-shrink-0 mt-0.5 ${
                            layer.highlight ? 'text-[#D4AF37]' : 'text-[#3B0764]'
                          }`}
                        />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
