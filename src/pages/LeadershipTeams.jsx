import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Users,
  ArrowRight,
  ChevronRight,
  ExternalLink,
  Sparkles,
  Award,
  ShieldCheck,
  Globe2,
  Building2,
  Calendar,
  X,
  Mail,
  Linkedin
} from 'lucide-react';
import Breadcrumbs from '../components/layout/Breadcrumbs';
import leadershipHeroImg from '../assets/hero/hero-slide-1.jpg';

export default function LeadershipTeams() {
  const [selectedLeader, setSelectedLeader] = useState(null);
  const [selectedArticle, setSelectedArticle] = useState(null);
  const [activeTab, setActiveTab] = useState('group');

  // Leadership Team News Data (Matching Screenshot 4)
  const leadershipNews = [
    {
      id: 'news-india-strategy',
      tags: ['India', 'Strategy', 'Leadership'],
      title: 'NEXAAGEN India Expands Regulated-Site Leadership Across Key Clusters',
      excerpt: 'Our India operations team welcomes senior engineering and compliance specialists to lead pharmaceutical, healthcare, and industrial hubs.',
      author: 'NEXAAGEN India',
      date: '25 Sep, 2025',
      image: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=800&q=80',
      content: `NEXAAGEN India is expanding its regulated-site leadership bench across Hyderabad to support growing demand for single-contract, audit-ready integrated facility management.

Bringing decades of experience across cGMP pharma plants, acute care hospitals, and Grade-A industrial parks, our regional leads focus on standardised SOPs, digital telemetry, and measurable ESG compliance.`
    },
    {
      id: 'news-rob-legge-strategy',
      tags: ['Strategy'],
      title: 'Group CEO, Rob Legge, outlines the NEXAAGEN Best Strategy and Future Growth',
      excerpt: 'Best experiences, productivity, ESG leadership, and delivering the highest standards of service across enterprise sectors.',
      author: 'Rob Legge, Group CEO',
      date: '13 Nov, 2023',
      image: 'https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?auto=format&fit=crop&w=800&q=80',
      content: `In a comprehensive keynote address to international enterprise stakeholders, Group CEO Rob Legge unveiled the 'NEXAAGEN Best Strategy' — our unified roadmap for the next decade of sustainable operational leadership.

The strategy is built upon five foundational pillars:
1. Best Experiences: Creating safe, welcoming, and productive spaces for millions of daily occupants.
2. Best Productivity: Deploying IoT telemetry, automated robotics, and predictive workflow engineering.
3. Best Practices: Elevating health, safety, quality, and environmental compliance to world-class standards.
4. Best Resilience: Fortifying critical client assets against supply-chain and climate risks.
5. Best Outcomes: Delivering measurable commercial, social, and environmental value to client enterprises.

"Our mission is simple and unwavering: to make people and places the best they can be," stated Rob Legge.`
    },
    {
      id: 'news-valerie-dale',
      tags: ['Our People'],
      title: 'The Power of Listening: Why our colleague engagement survey drives real change',
      excerpt: 'Group-wide colleague survey launching across all operational hubs to empower frontline staff and enhance career progression pathways.',
      author: 'Valerie Dale',
      date: '05 Jan, 2024',
      image: 'https://images.unsplash.com/photo-1519699047748-de8e457a634e?auto=format&fit=crop&w=800&q=80',
      content: `Listening to our 1,500 frontline colleagues is central to NEXAAGEN's culture of mutual respect, equality, and operational excellence.

Our annual group-wide colleague survey provides every team member — from hospital janitors and aviation PRM specialists to building engineers and catering staff — with a direct, confidential channel to share feedback, propose improvements, and help shape our working conditions.

Key initiatives born from colleague survey feedback include:
- The expansion of funded apprenticeships and digital language learning tools.
- Ergonomic upgrades to frontline uniform materials and equipment.
- Accelerated rollout of the NEXAAGEN TRUE Stars colleague recognition and peer-nomination awards.`
    },
    {
      id: 'news-cfo-appointment',
      tags: ['Appointment', 'Group'],
      title: 'Leading international facilities service provider NEXAAGEN appoints Group CFO',
      excerpt: 'NEXAAGEN is delighted to appoint Gary McGaghey as Group Chief Financial Officer to spearhead global financial stewardship and growth.',
      author: 'NEXAAGEN Group',
      date: '11 Sep, 2023',
      image: 'https://images.unsplash.com/photo-1548142813-c348350df52b?auto=format&fit=crop&w=800&q=80',
      content: `NEXAAGEN has officially confirmed the appointment of Gary McGaghey as Group Chief Financial Officer and member of the Group Executive Board.

Gary brings decades of strategic financial stewardship across multinational industrial, commercial, and enterprise services organizations. He will oversee global financial planning, treasury, M&A due diligence, and capital allocation across all 18 operating territories.

"I am excited to join NEXAAGEN at such a dynamic moment in its corporate journey," said Gary. "With a passionate frontline workforce, deep customer trust, and robust financial foundations, we are uniquely positioned to drive disciplined, sustainable growth worldwide."`
    }
  ];

  return (
    <div className="w-full flex flex-col flex-1 bg-transparent text-slate-900 font-sans overflow-hidden">

      {/* ========================================================================= */}
      {/* LEADER DETAIL MODAL                                                       */}
      {/* ========================================================================= */}
      {selectedLeader && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-sm animate-fade-in">
          <div className="bg-white rounded-3xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl border border-slate-100 flex flex-col">
            <div className="relative p-6 sm:p-8 border-b border-slate-100 flex items-start justify-between bg-slate-50/50">
              <div className="flex items-center space-x-4">
                <div className="w-20 h-20 rounded-full overflow-hidden shadow-md border-2 border-white ring-2 ring-slate-100 shrink-0">
                  <img
                    src={selectedLeader.image}
                    alt={selectedLeader.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div>
                  <h3 className="text-xl sm:text-2xl font-heading font-bold text-slate-900">
                    {selectedLeader.name}
                  </h3>
                  <p className="text-xs sm:text-sm font-semibold text-[#FF5722]">
                    {selectedLeader.title}
                  </p>
                  <p className="text-xs text-slate-500 mt-0.5">
                    {selectedLeader.location}
                  </p>
                </div>
              </div>

              <button
                onClick={() => setSelectedLeader(null)}
                className="w-8 h-8 rounded-full bg-white text-slate-500 hover:text-black flex items-center justify-center shadow-sm border border-slate-200 transition-colors"
                aria-label="Close modal"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-6 sm:p-8 space-y-6">
              {/* Executive Biography */}
              <div className="space-y-3">
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400">
                  Executive Biography
                </h4>
                <div className="text-sm text-slate-600 leading-relaxed space-y-3 whitespace-pre-line font-normal">
                  {selectedLeader.fullBio}
                </div>
              </div>

              {/* Key Credentials */}
              {selectedLeader.credentials && (
                <div className="space-y-2.5 pt-2 border-t border-slate-100">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400">
                    Key Credentials & Affiliations
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {selectedLeader.credentials.map((cred, idx) => (
                      <span
                        key={idx}
                        className="px-3 py-1 rounded-full text-xs font-medium bg-slate-100 text-slate-700"
                      >
                        {cred}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {/* Actions Footer */}
              <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
                <button
                  onClick={() => setSelectedLeader(null)}
                  className="px-5 py-2 rounded-full text-xs font-semibold text-slate-600 hover:bg-slate-100 border border-slate-200 transition-colors"
                >
                  Close
                </button>

                <Link
                  to="/contact"
                  onClick={() => setSelectedLeader(null)}
                  className="inline-flex items-center gap-1.5 px-5 py-2 rounded-full text-xs font-bold text-white bg-gradient-to-r from-[#FF5722] to-[#D8232A] hover:shadow-md transition-all"
                >
                  <span>Connect with Leadership</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* ARTICLE DETAIL MODAL                                                      */}
      {/* ========================================================================= */}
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
                onClick={() => setSelectedArticle(null)}
                className="absolute top-4 right-4 w-9 h-9 rounded-full bg-white/90 backdrop-blur text-slate-700 hover:text-black flex items-center justify-center transition-colors shadow-md"
                aria-label="Close modal"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-6 sm:p-8 space-y-4">
              <span className="text-xs font-bold text-[#EA580C] uppercase tracking-wider block">
                {selectedArticle.tags.join(' | ')}
              </span>

              <h2 className="text-xl sm:text-2xl font-heading font-bold text-slate-900 leading-snug">
                {selectedArticle.title}
              </h2>

              <div className="flex items-center space-x-3 text-xs text-slate-400 py-1 border-y border-slate-100">
                <span className="font-semibold text-slate-700">{selectedArticle.author}</span>
                <span>•</span>
                <span>{selectedArticle.date}</span>
              </div>

              <div className="text-sm sm:text-base text-slate-600 leading-relaxed whitespace-pre-line">
                {selectedArticle.content}
              </div>

              <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
                <button
                  onClick={() => setSelectedArticle(null)}
                  className="px-5 py-2 rounded-full text-xs font-semibold text-slate-600 hover:bg-slate-100 border border-slate-200 transition-colors"
                >
                  Close
                </button>
                <Link
                  to="/news"
                  onClick={() => setSelectedArticle(null)}
                  className="text-xs font-bold text-[#FF5722] hover:underline inline-flex items-center gap-1"
                >
                  <span>Explore All News & Media</span>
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

