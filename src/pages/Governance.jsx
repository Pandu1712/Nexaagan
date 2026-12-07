import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  ShieldCheck,
  CheckCircle2,
  FileText,
  Users,
  Scale,
  Building2,
  Award,
  ExternalLink,
  HeartHandshake,
  Quote,
  Sparkles,
  Lock,
  Compass,
  Download,
  X
} from 'lucide-react';
import Breadcrumbs from '../components/layout/Breadcrumbs';
import FinancialPlanSection from '../components/sections/FinancialPlanSection';
import TheAskSection from '../components/sections/TheAskSection';
import { newsData } from '../data/newsData';
import esgGovernanceImg from '../assets/sectors/esg-governance-architecture.jpg';

export default function Governance() {
  const [showCodeModal, setShowCodeModal] = useState(false);
  const [showPrinciplesModal, setShowPrinciplesModal] = useState(false);

  // Filter 4 featured news items matching the reference screenshot
  const governanceNews = newsData.slice(0, 4);

  return (
    <div className="w-full flex flex-col flex-1 bg-transparent text-slate-900 font-sans overflow-hidden">
      <Breadcrumbs
        items={[
          { label: 'ESG', link: '/esg' },
          { label: 'Governance' }
        ]}
      />

      {/* FINANCIAL PLAN (3-YEAR OUTLOOK) */}
      <FinancialPlanSection />

      {/* THE ASK (CAPITAL ALLOCATION) */}
      <TheAskSection />

      {/* MODAL 1: CODE OF CONDUCT */}
      {showCodeModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="bg-white rounded-3xl max-w-2xl w-full p-6 sm:p-8 shadow-2xl border border-slate-100 max-h-[90vh] overflow-y-auto space-y-6">
            <div className="flex items-center justify-between pb-4 border-b border-slate-100">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 rounded-xl bg-orange-100 text-[#FF5722] flex items-center justify-center font-bold">
                  <FileText className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-xl font-heading font-bold text-slate-900">
                    NEXAAGEN Code of Conduct
                  </h3>
                  <p className="text-xs text-slate-500">Universal Ethical Standards & Compliance</p>
                </div>
              </div>
              <button
                onClick={() => setShowCodeModal(false)}
                className="w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 flex items-center justify-center text-slate-500 transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="space-y-4 text-sm text-slate-600 leading-relaxed">
              <p>
                The NEXAAGEN Code of Conduct establishes the foundational expectations for all 1,500+ colleagues, contractors, board members, and business partners worldwide.
              </p>
              <h4 className="font-bold text-slate-900">Key Pillars of our Code:</h4>
              <ul className="space-y-2 list-disc pl-5">
                <li><strong className="text-slate-800">Integrity & Zero Bribery:</strong> Absolute adherence to global anti-corruption laws with zero tolerance for conflicts of interest or improper inducements.</li>
                <li><strong className="text-slate-800">Dignity & Fair Employment:</strong> Equal opportunity, safe and inclusive work conditions, competitive wages, and zero tolerance for harassment.</li>
                <li><strong className="text-slate-800">Supply Chain Due Diligence:</strong> Continuous risk assessments under the Modern Slavery Act and CIPS corporate ethics standards.</li>
                <li><strong className="text-slate-800">Whistleblower Protection:</strong> Independent, confidential 24/7 reporting channels guarantee complete protection from retaliation.</li>
              </ul>
            </div>

            <div className="pt-4 border-t border-slate-100 flex justify-end gap-3">
              <button
                onClick={() => setShowCodeModal(false)}
                className="px-6 py-2.5 rounded-full text-xs font-bold uppercase tracking-wider bg-slate-100 hover:bg-slate-200 text-slate-700 transition-colors"
              >
                Close
              </button>
              <Link
                to="/contact"
                onClick={() => setShowCodeModal(false)}
                className="px-6 py-2.5 rounded-full text-xs font-bold uppercase tracking-wider bg-gradient-to-r from-[#FF5722] to-[#D8232A] text-white hover:shadow-md transition-all"
              >
                Request Full Governance Pack
              </Link>
            </div>
          </div>
        </div>
      )}

      {/* MODAL 2: GUIDING PRINCIPLES (TRUE VALUES) */}
      {showPrinciplesModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="bg-white rounded-3xl max-w-2xl w-full p-6 sm:p-8 shadow-2xl border border-slate-100 max-h-[90vh] overflow-y-auto space-y-6">
            <div className="flex items-center justify-between pb-4 border-b border-slate-100">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 rounded-xl bg-orange-100 text-[#FF5722] flex items-center justify-center font-bold">
                  <Compass className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-xl font-heading font-bold text-slate-900">
                    The NEXAAGEN TRUE Values
                  </h3>
                  <p className="text-xs text-slate-500">Trust • Respect • Unity • Empowerment</p>
                </div>
              </div>
              <button
                onClick={() => setShowPrinciplesModal(false)}
                className="w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 flex items-center justify-center text-slate-500 transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
              <div className="p-4 rounded-2xl bg-orange-50/50 border border-orange-100 space-y-1">
                <div className="font-heading font-extrabold text-[#FF5722]">Trust</div>
                <p className="text-xs text-slate-600">We do what we say we will do, delivering consistent outcomes with transparency and honesty.</p>
              </div>
              <div className="p-4 rounded-2xl bg-emerald-50/50 border border-emerald-100 space-y-1">
                <div className="font-heading font-extrabold text-emerald-600">Respect</div>
                <p className="text-xs text-slate-600">We champion diverse viewpoints, protect human dignity, and treat every colleague and client with care.</p>
              </div>
              <div className="p-4 rounded-2xl bg-blue-50/50 border border-blue-100 space-y-1">
                <div className="font-heading font-extrabold text-blue-600">Unity</div>
                <p className="text-xs text-slate-600">Operating as one global team with synchronized standards, mutual support, and shared ambition.</p>
              </div>
              <div className="p-4 rounded-2xl bg-purple-50/50 border border-purple-100 space-y-1">
                <div className="font-heading font-extrabold text-purple-600">Empowerment</div>
                <p className="text-xs text-slate-600">Enabling frontline teams to innovate, solve client challenges quickly, and realize their full potential.</p>
              </div>
            </div>

            <div className="pt-4 border-t border-slate-100 flex justify-end">
              <button
                onClick={() => setShowPrinciplesModal(false)}
                className="px-6 py-2.5 rounded-full text-xs font-bold uppercase tracking-wider bg-slate-100 hover:bg-slate-200 text-slate-700 transition-colors"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

