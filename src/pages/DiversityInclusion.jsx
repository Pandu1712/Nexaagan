import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Users,
  Award,
  ShieldCheck,
  ChevronLeft,
  ChevronRight,
  X,
  Globe,
  Sparkles,
  Calendar,
  Layers,
  HeartHandshake
} from 'lucide-react';
import Breadcrumbs from '../components/layout/Breadcrumbs';
import { newsData } from '../data/newsData';
import esgEnvironmentalImg from '../assets/sectors/esg-environmental-forest.jpg';
import esgSocialImg from '../assets/sectors/esg-social-colleague.jpg';
import esgGovernanceImg from '../assets/sectors/esg-governance-architecture.jpg';

export default function DiversityInclusion() {
  const location = useLocation();
  const [showAccreditationsModal, setShowAccreditationsModal] = useState(false);
  const [carouselIndex, setCarouselIndex] = useState(0);

  // Dynamic breadcrumb depending on whether accessed via About Us or ESG
  const isFromAbout = location.pathname.startsWith('/about');
  const breadcrumbItems = isFromAbout
    ? [
      { label: 'About Us', link: '/about' },
      { label: 'Diversity, Equity and Inclusion' }
    ]
    : [
      { label: 'ESG', link: '/esg' },
      { label: 'Diversity, Equity and Inclusion' }
    ];

  const esgCards = [
    {
      id: 'environmental',
      title: 'Environmental',
      description: 'We are committed to environmental stewardship, focusing on sustainable practice, carbon reduction, and protecting biodiversity.',
      image: esgEnvironmentalImg,
      link: '/environmental'
    },
    {
      id: 'social',
      title: 'Social',
      description: 'Fostering a socially responsible environment, prioritising community engagement, fair living wages, and colleague wellbeing.',
      image: esgSocialImg,
      link: '/social'
    },
    {
      id: 'governance',
      title: 'Governance',
      description: 'Upholds robust governance, ensuring transparency, accountability, and ethical business conduct across India.',
      image: esgGovernanceImg,
      link: '/governance'
    }
  ];

  const newsArticles = newsData.slice(0, 4);

  const handlePrev = () => {
    setCarouselIndex((prev) => (prev === 0 ? esgCards.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setCarouselIndex((prev) => (prev === esgCards.length - 1 ? 0 : prev + 1));
  };

  return (
    <div className="w-full flex flex-col flex-1 bg-transparent text-slate-900 font-sans overflow-hidden">

      {/* ACCREDITATIONS & CERTIFICATIONS MODAL */}
      {showAccreditationsModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="bg-white rounded-3xl max-w-2xl w-full p-6 sm:p-8 shadow-2xl border border-slate-100 max-h-[90vh] overflow-y-auto space-y-6">
            <div className="flex items-center justify-between pb-4 border-b border-slate-100">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 rounded-xl bg-orange-100 text-[#FF5722] flex items-center justify-center font-bold">
                  <Award className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-xl font-heading font-bold text-slate-900">
                    DE&I Accreditations & Certifications
                  </h3>
                  <p className="text-xs text-slate-500">Verified Benchmarks for Inclusion & Wellbeing</p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setShowAccreditationsModal(false)}
                className="w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 flex items-center justify-center text-slate-500 transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="space-y-4 text-sm text-slate-700 leading-relaxed">
              <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200/70 space-y-1">
                <div className="font-bold text-slate-900 flex items-center space-x-2">
                  <ShieldCheck className="w-4 h-4 text-emerald-600" />
                  <span>Disability Confident Level 2 Employer</span>
                </div>
                <p className="text-xs text-slate-600">
                  Active recruitment, retention, and workplace accessibility adjustments for colleagues with disabilities worldwide.
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200/70 space-y-1">
                <div className="font-bold text-slate-900 flex items-center space-x-2">
                  <ShieldCheck className="w-4 h-4 text-emerald-600" />
                  <span>Mental Health at Work Commitment</span>
                </div>
                <p className="text-xs text-slate-600">
                  Equipping managers with psychological first-aid training and 24/7 dedicated telephone triage support.
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200/70 space-y-1">
                <div className="font-bold text-slate-900 flex items-center space-x-2">
                  <ShieldCheck className="w-4 h-4 text-emerald-600" />
                  <span>Menopause Friendly Employer</span>
                </div>
                <p className="text-xs text-slate-600">
                  Providing flexible workplace arrangements, thermal comfort adaptations, and supportive health resources.
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200/70 space-y-1">
                <div className="font-bold text-slate-900 flex items-center space-x-2">
                  <ShieldCheck className="w-4 h-4 text-emerald-600" />
                  <span>Corporate Member of LGBT+ in FM</span>
                </div>
                <p className="text-xs text-slate-600">
                  Championing visibility, psychological safety, and peer support networks across the facilities management sector.
                </p>
              </div>
            </div>

            <div className="pt-4 border-t border-slate-100 flex justify-end">
              <button
                type="button"
                onClick={() => setShowAccreditationsModal(false)}
                className="px-6 py-2.5 rounded-full text-xs font-bold uppercase tracking-wider bg-slate-100 hover:bg-slate-200 text-slate-700 transition-colors cursor-pointer"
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
