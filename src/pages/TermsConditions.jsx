import React from 'react';
import { FileText, Calendar, AlertCircle } from 'lucide-react';
import { termsConditionsData } from '../data/legalData';
import Breadcrumbs from '../components/layout/Breadcrumbs';
import { img } from '../data/imageLibrary';

export default function TermsConditions() {
  return (
    <div className="w-full flex flex-col flex-1">
      <Breadcrumbs items={[{ label: 'Terms & Conditions' }]} />

      <section className="py-2 sm:py-3 container-custom">
        <div className="relative rounded-2xl sm:rounded-3xl overflow-hidden min-h-[220px] sm:min-h-[250px] flex items-center p-4 sm:p-6 shadow-lg bg-[#3B0764]">
          <div className="absolute inset-0 z-0">
            <img
              loading="lazy"
              decoding="async"
              src={img.termsDocs}
              alt="NEXAAGEN Terms and Conditions"
              className="w-full h-full object-cover object-center"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#240046]/80 via-[#3B0764]/45 to-transparent" />
          </div>

          <div className="relative z-10 bg-white/95 backdrop-blur-md rounded-2xl p-5 sm:p-6 max-w-lg shadow-xl space-y-2 text-left">
            <div className="inline-flex items-center space-x-1.5 px-3 py-0.5 rounded-full bg-[#F5E7C6] text-[#3B0764] text-[11px] font-bold uppercase tracking-wider">
              <FileText className="w-3.5 h-3.5" />
              <span>Legal Framework</span>
            </div>
            <h1 className="text-xl sm:text-2xl lg:text-3xl font-heading font-extrabold text-[#3B0764] tracking-tight leading-tight">
              {termsConditionsData.title}
            </h1>
            <p className="text-xs sm:text-sm text-[#4C2A69]">
              Last Updated: {termsConditionsData.lastUpdated}
            </p>
          </div>
        </div>
      </section>

      <section className="section-padding bg-transparent">
        <div className="container-custom space-y-6 text-[#2E1047]">
          {termsConditionsData.sections.map((sec, idx) => (
            <div key={idx} className="space-y-2.5 p-6 rounded-2xl bg-[#F3EAF3] border border-[#D4AF37]/35 shadow-sm">
              <h2 className="text-xl sm:text-2xl lg:text-3xl font-heading font-bold text-[#3B0764] tracking-tight leading-tight">
                {sec.heading}
              </h2>
              <p className="text-sm sm:text-base leading-relaxed text-[#2E1047]">
                {sec.text}
              </p>
            </div>
          ))}

          <div className="p-6 rounded-2xl bg-[#F5E7C6] border border-[#D4AF37]/60 flex items-start space-x-4 shadow-sm">
            <AlertCircle className="w-6 h-6 text-[#3B0764] flex-shrink-0 mt-0.5" />
            <div className="text-xs sm:text-sm text-[#2E1047] space-y-1">
              <span className="font-bold text-[#3B0764] block">Contractual Notice</span>
              <p>Commercial relationships, service level agreements, and liability caps for contracted operations are governed solely by formally signed Master Service Agreements (MSAs) under the laws of India.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

