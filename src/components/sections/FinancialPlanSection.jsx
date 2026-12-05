import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2 } from 'lucide-react';

const financialRows = [
  { metric: 'Sites under contract', y1: '[ ]', y2: '[ ]', y3: '[ ]' },
  { metric: 'Revenue (₹ Cr)', y1: '[ ]', y2: '[ ]', y3: '[ ]' },
  { metric: 'Deployed headcount', y1: '[ ]', y2: '[ ]', y3: '[ ]' },
  { metric: 'Gross margin (%)', y1: '[ ]', y2: '[ ]', y3: '[ ]' },
  { metric: 'EBITDA (₹ Cr)', y1: '[ ]', y2: '[ ]', y3: '[ ]' },
  { metric: 'Peak working capital (₹ Cr)', y1: '[ ]', y2: '[ ]', y3: '[ ]' },
];

const keyAssumptions = [
  'Contract value per site',
  'Win rate and sales cycle',
  'Wage inflation and statutory costs',
  'Client payment days',
  'Contract renewal rate',
];

export default function FinancialPlanSection() {
  return (
    <section
      className="w-full py-10 sm:py-14 bg-[#FDF8EC] overflow-hidden"
      aria-label="Financial plan"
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
            3-Year Outlook
          </span>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-heading font-bold text-[#3B0764] tracking-tight leading-tight">
            Financial plan
          </h2>
          <p className="text-[#4C2A69] text-sm sm:text-base leading-relaxed font-normal">
            Three-year outlook; assumptions in the appendix model.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
          {/* Left: 3-Year Metrics Table */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: false, amount: 0.2 }}
            transition={{ duration: 0.55, ease: 'easeOut' }}
            className="lg:col-span-8 bg-[#F3EAF3] rounded-3xl overflow-hidden shadow-[0_10px_30px_-10px_rgba(59,7,100,0.12)]"
          >
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-[#3B0764] text-[#FDF8EC]">
                    <th className="py-4 px-5 sm:px-6 text-xs sm:text-sm font-heading font-bold uppercase tracking-wider">
                      Metric
                    </th>
                    <th className="py-4 px-4 text-center text-xs sm:text-sm font-heading font-bold uppercase tracking-wider text-[#F3E2B8]">
                      Year 1
                    </th>
                    <th className="py-4 px-4 text-center text-xs sm:text-sm font-heading font-bold uppercase tracking-wider text-[#F3E2B8]">
                      Year 2
                    </th>
                    <th className="py-4 px-4 text-center text-xs sm:text-sm font-heading font-bold uppercase tracking-wider text-[#F3E2B8]">
                      Year 3
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#3B0764]/10 text-xs sm:text-sm">
                  {financialRows.map((row) => (
                    <tr
                      key={row.metric}
                      className="hover:bg-[#FDF8EC]/70 transition-colors"
                    >
                      <td className="py-3.5 px-5 sm:px-6 font-heading font-bold text-[#3B0764]">
                        {row.metric}
                      </td>
                      <td className="py-3.5 px-4 text-center font-mono font-bold text-[#B8860B]">
                        {row.y1}
                      </td>
                      <td className="py-3.5 px-4 text-center font-mono font-bold text-[#B8860B]">
                        {row.y2}
                      </td>
                      <td className="py-3.5 px-4 text-center font-mono font-bold text-[#B8860B]">
                        {row.y3}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </motion.div>

          {/* Right: Key Assumptions */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: false, amount: 0.2 }}
            transition={{ duration: 0.55, ease: 'easeOut' }}
            className="lg:col-span-4 rounded-3xl bg-[#3B0764] text-[#FDF8EC] p-6 sm:p-8 flex flex-col justify-between shadow-xl"
          >
            <div className="space-y-5">
              <span className="inline-flex items-center px-3 py-1 rounded-full text-[10px] font-extrabold uppercase tracking-widest bg-gradient-to-r from-[#F3E2B8] to-[#D4AF37] text-[#240046]">
                Model Drivers
              </span>
              <h3 className="text-xl sm:text-2xl font-heading font-bold text-[#FDF8EC] tracking-tight">
                Key assumptions
              </h3>
              <ul className="space-y-3.5">
                {keyAssumptions.map((item, idx) => (
                  <li
                    key={idx}
                    className="flex items-start space-x-3 text-xs sm:text-sm text-[#F3EAF3] leading-relaxed"
                  >
                    <CheckCircle2 className="w-4 h-4 text-[#D4AF37] flex-shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="pt-5 mt-5 border-t border-[#D4AF37]/25">
              <p className="text-[11px] sm:text-xs text-[#F5E7C6]">
                Structured for transparent contract economics and disciplined working-capital governance.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
