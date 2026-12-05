import React from 'react';
import { motion } from 'framer-motion';
import { Users, CheckSquare, Wrench, FileText, TrendingUp } from 'lucide-react';

const revenueStreams = [
  {
    id: 'manpower',
    title: 'Manpower contracts',
    description: 'Cost of deployed staff plus a management fee',
    icon: Users,
  },
  {
    id: 'output-based',
    title: 'Output-based contracts',
    description: 'Fixed monthly fee per site against agreed service levels',
    icon: CheckSquare,
  },
  {
    id: 'technical-amcs',
    title: 'Technical AMCs',
    description: 'Annual maintenance contracts for HVAC, electrical and utilities',
    icon: Wrench,
  },
  {
    id: 'consultancy',
    title: 'Consultancy and projects',
    description: 'Assessments, SOP design, facility set-up and upgrades',
    icon: FileText,
  },
];

const unitEconomics = [
  { label: 'Average contract value', value: '₹[ ] lakh / year' },
  { label: 'Gross margin', value: '[ ]%' },
  { label: 'EBITDA margin target', value: '[ ]%' },
  { label: 'Client payment terms', value: '[ ] days' },
  { label: 'Mobilisation cost per site', value: '₹[ ] lakh' },
];

export default function BusinessModelSection() {
  return (
    <section
      className="w-full py-10 sm:py-14 bg-[#FDF8EC] overflow-hidden"
      aria-label="Business model and unit economics"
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
            Commercial Architecture
          </span>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-heading font-bold text-[#3B0764] tracking-tight leading-tight">
            Business model and unit economics
          </h2>
          <p className="text-[#4C2A69] text-sm sm:text-base leading-relaxed font-normal">
            Recurring multi-year contracts; margins are thin across the industry, so working capital and mix decide returns.
          </p>
        </motion.div>

        {/* Two-Column Grid: Left Revenue Streams + Right Unit Economics */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
          {/* Left: Revenue Streams */}
          <div className="lg:col-span-7 flex flex-col justify-between space-y-4">
            <h3 className="text-lg sm:text-xl font-heading font-bold text-[#3B0764]">
              Revenue streams
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5 flex-1">
              {revenueStreams.map((stream, idx) => {
                const Icon = stream.icon;
                return (
                  <motion.div
                    key={stream.id}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: false, amount: 0.2 }}
                    transition={{ duration: 0.45, delay: idx * 0.08, ease: 'easeOut' }}
                    whileHover={{ y: -6, scale: 1.015 }}
                    whileTap={{ scale: 0.99 }}
                    className="card-fx relative bg-[#F3EAF3] hover:bg-[#FAF5FC] rounded-3xl p-5 sm:p-6 flex flex-col justify-between group shadow-[0_8px_24px_-10px_rgba(59,7,100,0.1)]"
                  >
                    <span className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#D4AF37] via-[#F3E2B8] to-[#3B0764] scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-500 z-20" />
                    <div className="space-y-3 relative z-10">
                      <div className="w-10 h-10 rounded-2xl bg-[#3B0764] text-[#F5E7C6] group-hover:bg-gradient-to-br group-hover:from-[#E5C158] group-hover:to-[#C59B27] group-hover:text-[#240046] group-hover:rotate-6 group-hover:scale-110 flex items-center justify-center shadow-sm transition-all duration-300">
                        <Icon className="w-5 h-5" />
                      </div>
                      <h4 className="text-base sm:text-lg font-heading font-bold text-[#3B0764] tracking-tight">
                        {stream.title}
                      </h4>
                      <p className="text-xs sm:text-sm text-[#4C2A69] leading-relaxed font-normal">
                        {stream.description}
                      </p>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>

          {/* Right: Unit Economics Per Site */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: false, amount: 0.2 }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
            className="lg:col-span-5 flex flex-col justify-between space-y-4"
          >
            <h3 className="text-lg sm:text-xl font-heading font-bold text-[#3B0764]">
              Unit economics per site
            </h3>
            <div className="card-fx flex-1 rounded-3xl bg-[#3B0764] text-[#FDF8EC] p-6 sm:p-8 flex flex-col justify-between shadow-xl space-y-6">
              <div className="divide-y divide-[#F5E7C6]/15">
                {unitEconomics.map((item, idx) => (
                  <div
                    key={idx}
                    className="py-3.5 first:pt-0 last:pb-0 flex items-center justify-between gap-4"
                  >
                    <span className="text-xs sm:text-sm text-[#F3EAF3] font-medium">
                      {item.label}
                    </span>
                    <span className="text-sm sm:text-base font-heading font-extrabold text-[#F3E2B8] whitespace-nowrap">
                      {item.value}
                    </span>
                  </div>
                ))}
              </div>

              {/* Benchmark Box */}
              <div className="rounded-2xl bg-[#240046] p-4 flex items-start space-x-3">
                <TrendingUp className="w-4 h-4 text-[#D4AF37] flex-shrink-0 mt-0.5" />
                <p className="text-xs text-[#F3EAF3] leading-relaxed">
                  Benchmark: listed peer Updater Services reported a 5.8% adjusted EBITDA margin for 9M FY26.
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
