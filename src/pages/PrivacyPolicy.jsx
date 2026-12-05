import React from 'react';
import { ShieldCheck, Calendar, Lock } from 'lucide-react';
import { privacyPolicyData } from '../data/legalData';
import Breadcrumbs from '../components/layout/Breadcrumbs';

export default function PrivacyPolicy() {
  return (
    <div className="w-full flex flex-col flex-1">
      <Breadcrumbs items={[{ label: 'Privacy Policy' }]} />

      <section className="w-full bg-brand-navy text-white py-6 sm:py-8 relative overflow-hidden">
        <div className="container-custom space-y-4">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-white/10 text-brand-orange text-xs font-semibold">
            <Lock className="w-3.5 h-3.5" />
            <span>Data Protection & Privacy</span>
          </div>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-heading font-extrabold text-white tracking-tight leading-tight">
            {privacyPolicyData.title}
          </h1>
          <p className="text-slate-300 text-sm">
            Last Updated: {privacyPolicyData.lastUpdated}
          </p>
        </div>
      </section>

      <section className="section-padding bg-transparent">
        <div className="container-custom space-y-6 text-[#2E1047]">
          {privacyPolicyData.sections.map((sec, idx) => (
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
            <ShieldCheck className="w-6 h-6 text-[#3B0764] flex-shrink-0 mt-0.5" />
            <div className="text-xs sm:text-sm text-[#2E1047] space-y-1">
              <span className="font-bold text-[#3B0764] block">Data Protection Officer Contact</span>
              <p>For data access requests, rectification, or privacy inquiries, contact our Data Protection Office at <span className="font-semibold text-[#3B0764] underline">nexaagen@gmail.com</span> or call <span className="font-semibold text-[#3B0764]">+91 99 88 33 1575</span>.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

