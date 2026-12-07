import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  History as HistoryIcon,
  Sparkles,
  Award,
  CheckCircle2,
  ArrowRight,
  Building2,
  Users,
  Globe2,
  ShieldCheck,
  Calendar,
  X
} from 'lucide-react';
import Breadcrumbs from '../components/layout/Breadcrumbs';

export default function HistoryHeritage() {
  const [selectedArticle, setSelectedArticle] = useState(null);

  // Recent History News Items
  const recentHistoryArticles = [
    {
      id: 'recent-1',
      tag: 'Our People',
      title: 'The Power of Listening: Why our colleague engagement survey drives change',
      excerpt: 'Group-wide colleague survey launching across all operational hubs to empower frontline staff and enhance career progression.',
      author: 'Valerie Dale',
      date: '05 Jan, 2024',
      image: 'https://images.unsplash.com/photo-1544016768-982d1554f0b9?auto=format&fit=crop&w=1200&q=80',
      content: `Listening to our 1,500 frontline colleagues is central to NEXAAGEN's culture of mutual respect, equality, and operational excellence.

Our annual group-wide colleague survey provides every team member with a direct, confidential channel to share feedback, propose improvements, and help shape working conditions.

Key initiatives born from colleague survey feedback include:
- The expansion of funded apprenticeships and digital language learning tools.
- Ergonomic upgrades to frontline uniform materials and equipment.
- Accelerated rollout of the NEXAAGEN TRUE Stars colleague recognition awards.`
    },
    {
      id: 'recent-2',
      tag: 'Innovation',
      title: 'NEXAAGEN Launches Hidden Disabilities Sunflower Lanyard Scheme',
      excerpt: 'NEXAAGEN launches the globally recognized sunflower initiative across major transport hubs and shopping destinations.',
      author: 'DE&I Team',
      date: '04 Jan, 2024',
      image: 'https://images.unsplash.com/photo-1597848212624-a19eb35e2651?auto=format&fit=crop&w=800&q=80',
      content: `NEXAAGEN has proudly partnered with the Hidden Disabilities Sunflower network to roll out comprehensive accessibility and empathy training across all managed transport hubs, corporate campuses, and retail complexes.

Frontline customer care ambassadors and security officers now undergo specialized de-escalation and assistance training to recognize and support visitors who may need extra time, quiet spaces, or discrete assistance.

"Accessibility is not merely a compliance checklist; it is an active reflection of our core value of Respect," stated our Head of Diversity, Equity & Inclusion.`
    },
    {
      id: 'recent-3',
      tag: 'Group CEO',
      title: 'Reflection on the First Year as New NEXAAGEN by Rob Legge, Group CEO',
      excerpt: 'A reflection on our landmark milestones, colleague empowerment achievements, and future digital FM roadmap.',
      author: 'Rob Legge, Group CEO',
      date: '20 Dec, 2023',
      image: 'https://images.unsplash.com/photo-1795337259685-2865d38f0e44?auto=format&fit=crop&w=800&q=80',
      content: `One year on from the strategic unification of our international divisions, Group CEO Rob Legge shares his perspective on the unprecedented momentum of NEXAAGEN worldwide.

"Over the past 12 months, we have demonstrated that putting people first is the strongest commercial strategy in existence," Rob remarked. "By unifying our brand, accelerating robotics deployment, and investing heavily in apprentice career development, we are redefining what modern facilities management delivers."

The CEO also outlined upcoming milestones for 2024–2026, focusing on automated IoT telemetry, predictive ESG carbon accounting, and landmark contract expansions across India's pharmaceutical, healthcare, and industrial clusters.`
    },
    {
      id: 'recent-4',
      tag: 'Acquisition',
      title: 'Merger Completes Between Premier Regional Operators to Form New NEXAAGEN',
      excerpt: 'Strategic consolidation combines technical engineering mastery, international aviation presence, and ESG leadership.',
      author: 'M&A Team',
      date: '31 Dec, 2023',
      image: 'https://images.unsplash.com/photo-1795180138375-5f25eef9dd37?auto=format&fit=crop&w=800&q=80',
      content: `The landmark consolidation between premier regional facility management operators has officially concluded, solidifying NEXAAGEN as one of the world's most formidable integrated enterprise service partners.

With combined operational revenues exceeding £1.7 billion and a workforce surpassing 1,500 colleagues, the unified company brings together deep sector specialisms across healthcare hygiene, hyperscale data centres, passenger transit terminals, and corporate headquarter campuses.`
    }
  ];

  return (
    <div className="w-full flex flex-col flex-1 bg-transparent text-slate-900 font-sans overflow-hidden">

      {/* ========================================================================= */}
      {/* ARTICLE PREVIEW MODAL                                                     */}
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
                {selectedArticle.tag}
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

