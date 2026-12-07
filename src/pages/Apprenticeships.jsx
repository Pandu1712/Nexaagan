import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  GraduationCap,
  BookOpen,
  Briefcase,
  Users,
  Sparkles,
  Award,
  MapPin,
  Compass,
  CheckCircle2,
  ChevronRight,
  TrendingUp,
  X
} from 'lucide-react';
import Breadcrumbs from '../components/layout/Breadcrumbs';
import { newsData } from '../data/newsData';
import apprenticeshipsHeroImg from '../assets/sectors/education-team-highfive.jpg';

export default function Apprenticeships() {
  const [showPathwaysModal, setShowPathwaysModal] = useState(false);

  // Take the 4 featured articles matching the reference screenshot
  const teamStories = newsData.slice(0, 4);

  return (
    <div className="w-full flex flex-col flex-1 bg-transparent text-slate-900 font-sans overflow-hidden">
      <Breadcrumbs
        items={[
          { label: 'ESG', link: '/esg' },
          { label: 'Apprenticeships & Funded Learning' }
        ]}
      />

      {/* APPRENTICESHIP PATHWAYS MODAL */}
      {showPathwaysModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="bg-white rounded-3xl max-w-2xl w-full p-6 sm:p-8 shadow-2xl border border-slate-100 max-h-[90vh] overflow-y-auto space-y-6">
            <div className="flex items-center justify-between pb-4 border-b border-slate-100">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 rounded-xl bg-orange-100 text-[#FF5722] flex items-center justify-center font-bold">
                  <GraduationCap className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-xl font-heading font-bold text-slate-900">
                    NEXAAGEN Apprenticeship Pathways
                  </h3>
                  <p className="text-xs text-slate-500">Structured Qualifications & Hands-on Training</p>
                </div>
              </div>
              <button
                onClick={() => setShowPathwaysModal(false)}
                className="w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 flex items-center justify-center text-slate-500 transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
              <div className="p-4 rounded-2xl bg-orange-50/50 border border-orange-100 space-y-1">
                <div className="font-bold text-[#FF5722]">Technical Hard Services</div>
                <p className="text-xs text-slate-600">Electrical engineering, HVAC, mechanical maintenance, and BMS digital controls.</p>
              </div>

              <div className="p-4 rounded-2xl bg-emerald-50/50 border border-emerald-100 space-y-1">
                <div className="font-bold text-emerald-600">Hygiene & Environmental</div>
                <p className="text-xs text-slate-600">BICSc-certified advanced cleaning, bio-decontamination, and clinical sanitation.</p>
              </div>

              <div className="p-4 rounded-2xl bg-blue-50/50 border border-blue-100 space-y-1">
                <div className="font-bold text-blue-600">Leadership & Management</div>
                <p className="text-xs text-slate-600">ILM / CMI management apprenticeships eliminating the ‘accidental manager’ barrier.</p>
              </div>

              <div className="p-4 rounded-2xl bg-purple-50/50 border border-purple-100 space-y-1">
                <div className="font-bold text-purple-600">Security & Aviation Services</div>
                <p className="text-xs text-slate-600">Airside operations, passenger logistics, access control, and emergency response.</p>
              </div>
            </div>

            <div className="pt-4 border-t border-slate-100 flex justify-end gap-3">
              <button
                onClick={() => setShowPathwaysModal(false)}
                className="px-6 py-2.5 rounded-full text-xs font-bold uppercase tracking-wider bg-slate-100 hover:bg-slate-200 text-slate-700 transition-colors"
              >
                Close
              </button>
              <Link
                to="/contact"
                onClick={() => setShowPathwaysModal(false)}
                className="px-6 py-2.5 rounded-full text-xs font-bold uppercase tracking-wider bg-gradient-to-r from-[#FF5722] to-[#D8232A] text-white hover:shadow-md transition-all"
              >
                Apply for Apprenticeships
              </Link>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

