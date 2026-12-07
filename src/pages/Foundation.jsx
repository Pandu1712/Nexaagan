import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  Heart,
  Users,
  Target,
  Clock,
  Coins,
  TrendingUp,
  Globe2,
  Building2,
  ArrowRight,
  ExternalLink,
  CheckCircle2,
  Quote,
  Calendar,
  MapPin,
  Award,
  Sparkles,
  Briefcase,
  GraduationCap,
  Leaf,
  X
} from 'lucide-react';
import Breadcrumbs from '../components/layout/Breadcrumbs';
import foundationHeroImg from '../assets/sectors/education-garden-sustainable.jpg';

export default function Foundation() {
  const location = useLocation();
  const [selectedArticle, setSelectedArticle] = useState(null);

  // Dynamic breadcrumb depending on whether accessed via About Us or ESG
  const isFromAbout = location.pathname.startsWith('/about') || !location.pathname.startsWith('/esg');
  const breadcrumbItems = isFromAbout
    ? [
      { label: 'About Us', link: '/about' },
      { label: 'NEXAAGEN Foundation' }
    ]
    : [
      { label: 'ESG', link: '/esg' },
      { label: 'NEXAAGEN Foundation' }
    ];

  const stats = [
    {
      icon: Target,
      value: '180+',
      label: 'People placed into sustainable work',
      desc: 'Overcoming significant social and economic barriers to gain long-term, meaningful employment.'
    },
    {
      icon: Clock,
      value: '5,000hrs',
      label: 'Coaching, mentoring and support given',
      desc: 'One-on-one mentorship, career readiness, and vocational guidance delivered by NEXAAGEN colleagues.'
    },
    {
      icon: Coins,
      value: '£100k+',
      subValue: '₹1.1Cr+ equivalent',
      label: 'Donated or raised by NEXAAGEN and colleagues',
      desc: 'Direct fundraising, community matching initiatives, and grant disbursements to frontline partners.'
    },
    {
      icon: TrendingUp,
      value: '£3m',
      subValue: '₹32Cr+ equivalent',
      label: 'Proxy social impact and legacy value',
      desc: 'Quantified social return on investment (SROI) created across communities and local economies.'
    }
  ];

  const newsArticles = [
    {
      id: 'news-1',
      category: 'Social Value',
      title: 'NEXAAGEN receives social value commendation at ERSA Employability Awards',
      excerpt: 'NEXAAGEN was honoured to receive top commendations for its transformative People into Work initiative, recognizing frontline placement excellence.',
      author: 'DE&I Team',
      date: '28 Nov, 2026',
      image: 'https://images.unsplash.com/photo-1520437358207-323b43b50729?auto=format&fit=crop&w=1200&q=80',
      fullContent: 'The Employment Related Services Association (ERSA) recognized the NEXAAGEN Foundation for its pioneering partnership framework with local employment councils and charities, helping individuals facing acute barriers achieve long-term financial independence and career mobility.'
    },
    {
      id: 'news-2',
      category: 'Social Value',
      title: 'NEXAAGEN Community: College student set to soar with life-changing grant',
      excerpt: 'A passionate college student from an underprivileged rural area has been awarded the NEXAAGEN Foundation scholarship to complete sustainable facilities management training.',
      author: 'NEXAAGEN Foundation',
      date: '17 Nov, 2026',
      image: 'https://images.unsplash.com/photo-1795102688761-3b7d0acf6b4a?auto=format&fit=crop&w=800&q=80',
      fullContent: 'Through the NEXAAGEN Foundation Youth Education Fund, scholarships, living stipends, and dedicated industry mentors were provided to technical students, creating accessible paths into modern facilities engineering and smart building operations.'
    },
    {
      id: 'news-3',
      category: 'Social Value',
      title: 'NEXAAGEN Foundation: People into Work programme expands to new regional hubs',
      excerpt: 'People into Work is a unique community initiative providing training, paid internships, and wraparound support for marginalized jobseekers.',
      author: 'NEXAAGEN Foundation',
      date: '15 Nov, 2026',
      image: 'https://images.unsplash.com/photo-1795152919585-b2af93fb19bd?auto=format&fit=crop&w=800&q=80',
      fullContent: 'Our signature People into Work framework addresses the root causes of systemic underemployment. By offering guaranteed living wage contracts, personalized life-skills mentoring, and childcare transit vouchers, we ensure new joiners thrive permanently.'
    },
    {
      id: 'news-4',
      category: 'Social Value',
      title: 'NEXAAGEN welcomes Global Director of ESG & Social Responsibility',
      excerpt: 'Appointed to accelerate our international decarbonisation and community legacy programmes across all operating territories.',
      author: 'ESG Team',
      date: '25 Oct, 2026',
      image: 'https://images.unsplash.com/photo-1593113598332-cd288d649433?auto=format&fit=crop&w=800&q=80',
      fullContent: 'With over two decades of experience leading corporate social value and Net Zero operations, our new Director of ESG will steer the Foundation’s global initiatives toward deeper community impact and measurable SROI metrics.'
    }
  ];

  return (
    <div className="w-full flex flex-col flex-1 bg-transparent text-slate-900 font-sans overflow-hidden">

      {/* ARTICLE PREVIEW MODAL */}
      {selectedArticle && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-sm animate-fade-in">
          <div className="bg-white rounded-3xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl border border-slate-100 flex flex-col">
            <div className="relative aspect-[16/9] w-full">
              <img
                src={selectedArticle.image}
                alt={selectedArticle.title}
                className="w-full h-full object-cover"
              />
              <button
                type="button"
                onClick={() => setSelectedArticle(null)}
                className="absolute top-4 right-4 w-9 h-9 rounded-full bg-white/90 backdrop-blur text-slate-700 hover:text-black flex items-center justify-center transition-colors shadow-md cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 sm:p-8 space-y-4">
              <div className="flex items-center justify-between text-xs text-slate-400">
                <span className="px-3 py-1 rounded-full bg-orange-100 text-[#EA580C] font-bold uppercase tracking-wider">
                  {selectedArticle.category}
                </span>
                <span>{selectedArticle.date}</span>
              </div>

              <h2 className="text-xl sm:text-2xl font-heading font-bold text-slate-900 leading-snug">
                {selectedArticle.title}
              </h2>

              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                {selectedArticle.fullContent}
              </p>

              <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
                <span className="text-xs font-semibold text-slate-500">By {selectedArticle.author}</span>
                <Link
                  to="/news"
                  onClick={() => setSelectedArticle(null)}
                  className="text-xs font-bold text-[#FF5722] hover:underline inline-flex items-center gap-1"
                >
                  <span>Explore More News & Media</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
