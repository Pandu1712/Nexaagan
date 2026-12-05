import React from 'react';

const glanceItems = [
  {
    id: 'market',
    value: 'USD 15.5B',
    label: 'India integrated FM market, 2025',
  },
  {
    id: 'headroom',
    value: '~68%',
    label: 'of Indian FM still run in-house: the outsourcing headroom',
  },
  {
    id: 'focus',
    value: 'Pharma first',
    label: 'Then hospitals, then industrial and commercial sites',
  },
  {
    id: 'operations',
    value: '24/7/365',
    label: 'Audit-ready MEP, hygiene & facility operations across India',
  },
];

export default function NexaagenAtAGlance() {
  return (
    <section className="w-full py-6 sm:py-8 bg-[#FDF8EC] overflow-hidden" aria-label="Nexaagen at a glance">
      <div className="container-custom">
        <div className="space-y-2 mb-6 sm:mb-8 max-w-4xl">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-heading font-bold text-[#3B0764] tracking-tight leading-tight">
            Nexaagen at a glance
          </h2>
          <p className="text-[#4C2A69] text-sm sm:text-base leading-relaxed font-normal">
            One accountable contract for the facility operations of regulated sites, run with the documentation discipline those sites are audited on.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
          {glanceItems.map((item) => (
            <div
              key={item.id}
              className="bg-[#F3EAF3] rounded-2xl p-6 sm:p-7 flex flex-col justify-between space-y-3 shadow-sm hover:shadow-md transition-shadow"
            >
              <div className="text-2xl sm:text-3xl lg:text-[34px] font-heading font-extrabold text-[#3B0764] tracking-tight leading-tight">
                {item.value}
              </div>
              <p className="text-xs sm:text-sm text-[#4C2A69] leading-relaxed font-normal">
                {item.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
