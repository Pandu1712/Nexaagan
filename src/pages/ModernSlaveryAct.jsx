import React from 'react';
import { Link } from 'react-router-dom';
import { 
  ShieldCheck, 
  FileText, 
  HeartHandshake, 
  ArrowLeft, 
  Download, 
  Globe2,
  CheckCircle2,
  ExternalLink
} from 'lucide-react';
import Breadcrumbs from '../components/layout/Breadcrumbs';
import { img } from '../data/imageLibrary';

export default function ModernSlaveryAct() {
  return (
    <div className="w-full flex flex-col flex-1 bg-transparent text-slate-900 font-sans">
      <Breadcrumbs
        items={[
          { label: 'ESG', link: '/esg' },
          { label: 'Governance', link: '/governance' },
          { label: 'Modern Slavery Statement' }
        ]}
      />

      {/* Hero Banner */}
      <section className="py-2 sm:py-3 container-custom">
        <div className="relative rounded-2xl sm:rounded-3xl overflow-hidden min-h-[240px] sm:min-h-[280px] flex items-center p-4 sm:p-6 shadow-lg bg-[#3B0764]">
          <div className="absolute inset-0 z-0">
            <img
              loading="lazy"
              decoding="async"
              src={img.modernSlaveryHero}
              alt="NEXAAGEN Modern Slavery Statement"
              className="w-full h-full object-cover object-center"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#240046]/80 via-[#3B0764]/45 to-transparent" />
          </div>

          <div className="relative z-10 bg-white/95 backdrop-blur-md rounded-2xl p-5 sm:p-6 max-w-lg shadow-xl space-y-2.5 text-left">
            <div className="inline-flex items-center space-x-1.5 px-3 py-0.5 rounded-full text-[11px] font-bold uppercase tracking-wider bg-[#F5E7C6] text-[#3B0764]">
              <ShieldCheck className="w-3.5 h-3.5 text-[#3B0764]" />
              <span>ESG • Modern Slavery Statement</span>
            </div>

            <h1 className="text-xl sm:text-2xl lg:text-3xl font-heading font-extrabold text-[#3B0764] tracking-tight leading-tight">
              Modern Slavery Statement
            </h1>

            <p className="text-xs sm:text-sm text-[#4C2A69] leading-relaxed font-normal">
              Our commitment to ethical labour standards, human rights protection, and transparent supply chains across every site we operate.
            </p>
          </div>
        </div>
      </section>

      {/* Main Statement Content Section */}
      <section className="py-6 sm:py-8 container-custom">
        <div className="space-y-8">

          <div className="space-y-5 text-base leading-relaxed text-slate-700">
            <h2 className="font-heading text-2xl font-bold text-[#3B0764]">Preventing exploitation across India</h2>
            <p>Our commitment covers direct employees, agency workers, contractors and suppliers in every state and union territory where we operate. We reject forced labour, debt bondage and human trafficking.</p>
            <h3 className="text-lg font-bold">Recruitment and supplier checks</h3>
            <p>We expect clear employment terms in a language workers understand, voluntary employment and no recruitment fees charged to workers. Employers must not withhold identity documents or wages to prevent anyone from leaving.</p>
            <p>Our review priorities include recruitment agreements, wage records and worker feedback. Where a risk is identified, the responsible manager should document the concern, agree corrective actions with the supplier and verify completion.</p>
            <h3 className="text-lg font-bold">Raising a concern</h3>
            <p>Workers and suppliers can raise concerns with a site manager or contact the Hyderabad office directly. We do not tolerate retaliation. Use the contact page to request a private conversation without including sensitive personal details.</p>
          </div>

          {/* Navigation / Back Links */}
          <div className="pt-6 border-t border-slate-200/80 flex flex-wrap items-center justify-between gap-4">
            <Link
              to="/governance"
              className="inline-flex items-center space-x-2 text-sm font-semibold text-slate-600 hover:text-brand-orange transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back to Governance (ESG)</span>
            </Link>

            <Link
              to="/contact"
              className="inline-flex items-center justify-center px-6 py-2.5 rounded-full font-heading font-bold text-xs uppercase tracking-wider text-[#240046] bg-gradient-to-r from-[#E5C158] to-[#C59B27] hover:shadow-lg hover:shadow-amber-500/25 transition-all"
            >
              <span>Contact Compliance & Ethics Team</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
