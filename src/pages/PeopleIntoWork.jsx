import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Users,
  Briefcase,
  HeartHandshake,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  ArrowRight,
  Sparkles,
  Building2,
  Award,
  Target,
  ShieldCheck,
  ExternalLink,
  Phone,
  MessageSquare
} from 'lucide-react';
import Breadcrumbs from '../components/layout/Breadcrumbs';
import peopleWorkHeroImg from '../assets/sectors/esg-social-colleague.jpg';

export default function PeopleIntoWork() {
  const [openFaq, setOpenFaq] = useState(null);
  const [selectedArticle, setSelectedArticle] = useState(null);

  const toggleFaq = (index) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  const faqs = [
    {
      q: 'What is the People into Work programme?',
      a: 'Developed by the NEXAAGEN Foundation, People into Work is an innovative mentoring and employment pathway created for the facilities management sector. It proactively identifies, prepares, and supports individuals facing significant structural barriers to employment—including military veterans, neurodivergent individuals, people with physical or learning disabilities, and the long-term unemployed—transitioning them into secure, living-wage roles.'
    },
    {
      q: 'How does the People into Work programme work?',
      a: 'The programme operates through strategic alliances with accredited charities, social enterprises, and local employment councils. Candidates undergo a comprehensive pre-placement orientation, practical workplace shadowing, and are paired with a certified NEXAAGEN frontline mentor. Wraparound support includes travel coordination, workplace adjustments, peer buddying, and continued one-on-one coaching throughout their first year.'
    },
    {
      q: 'What roles do People into Work participants take on?',
      a: 'Participants enter diverse operational and technical roles across our corporate, healthcare, aviation, manufacturing, and critical infrastructure portfolios. Common positions include guest concierge, customer experience hosts, technical facility assistants, environmental hygiene specialists, security coordinators, and administrative support specialists, with structured progression into supervisor and apprentice tracks.'
    },
    {
      q: 'What challenges have participants commonly encountered?',
      a: 'Common challenges include lack of recent workplace confidence, travel anxiety, unfamiliarity with modern digital workplace systems, or specific physical and sensory adjustment needs. The NEXAAGEN Foundation directly addresses these through pre-employment confidence workshops, tailored ergonomic adjustments, assistive technology, and dedicated mental health and wellbeing champions on-site.'
    },
    {
      q: 'Why is the People into Work programme important?',
      a: 'Beyond addressing skilled labour shortages in a tight employment market, People into Work generates profound social value—delivering an estimated £20,000 (₹20,00,000) in proxy social return per participant. It fosters higher colleague retention, enriches workplace diversity, enhances client ESG compliance, and restores personal dignity and financial independence to deserving individuals.'
    }
  ];

  const accreditations = [
    {
      name: 'Disability Confident Employer',
      badge: 'DISABILITY CONFIDENT',
      sub: 'LEADER LEVEL 2',
      color: 'border-purple-200 bg-purple-50/50 text-purple-900'
    },
    {
      name: 'ilm Approved Centre',
      badge: 'ilm',
      sub: 'Approved Centre',
      color: 'border-slate-200 bg-slate-50 text-slate-800'
    },
    {
      name: 'Armed Forces Covenant',
      badge: 'ARMED FORCES COVENANT',
      sub: 'Proudly supporting those who serve',
      color: 'border-amber-200 bg-amber-50/50 text-amber-900'
    },
    {
      name: 'IWFM',
      badge: 'iwfm',
      sub: 'Institute of Workplace and Facilities Management',
      color: 'border-teal-200 bg-teal-50/50 text-teal-900'
    },
    {
      name: 'Slave-Free Alliance',
      badge: 'SLAVE-FREE ALLIANCE',
      sub: 'Working towards a Slave-Free Supply Chain',
      color: 'border-blue-200 bg-blue-50/50 text-blue-900'
    },
    {
      name: 'Race at Work Charter',
      badge: 'RACE AT WORK CHARTER',
      sub: 'Signatory Employer',
      color: 'border-rose-200 bg-rose-50/50 text-rose-900'
    }
  ];

  const newsItems = [
    {
      id: 'news-aviation-sixty',
      title: 'Sixty Years of Global Aviation Services: One Standard, Uncompromising Excellence',
      author: 'NEXAAGEN Team',
      date: '24 Aug, 2026',
      image: 'https://images.unsplash.com/photo-1795180525616-2e8e9b8b61bb?auto=format&fit=crop&w=800&q=80',
      tag: 'Aviation & Social Value',
      excerpt: 'Celebrating decades of world-class terminal operations, PRM mobility assistance, and social mobility leadership across international airports.',
      fullContent: 'Our aviation division has set the benchmark for global airport terminal management. By integrating People into Work candidates across passenger assistance and terminal services, we deliver both operational precision and profound social value.'
    },
    {
      id: 'news-data-centre-60-days',
      title: 'The 60 Days That Decide a Data Centre’s Life: Why Pre-Commissioning FM Matters',
      author: 'NEXAAGEN Team',
      date: '16 Jul, 2026',
      image: 'https://images.unsplash.com/photo-1795041236075-c8be72ee37ab?auto=format&fit=crop&w=1200&q=80',
      tag: 'Critical Environments',
      excerpt: 'Why ISO 14644 cleanroom protocols and trained critical facilities teams are essential before servers go live.',
      fullContent: 'Critical infrastructure demands zero margin of error. Our specialized pre-commissioning teams, trained through dedicated technical academies, ensure spotless airborne particulate control, thermal calibration, and mechanical integrity.'
    },
    {
      id: 'news-airport-transformation',
      title: 'Inside India’s Airport Transformation: Why FM is Moving From Janitorial to Experience Design',
      author: 'NEXAAGEN Team',
      date: '09 Jul, 2026',
      image: 'https://images.unsplash.com/photo-1793673498990-24dd01145c12?auto=format&fit=crop&w=800&q=80',
      tag: 'Experience Design',
      excerpt: 'How modern Indian airports are utilizing intelligent sensors, customer care ambassadors, and inclusive hiring.',
      fullContent: 'India’s aviation hubs are now architectural marvels. NEXAAGEN provides seamless terminal experience management, combining IoT washroom sensors, baggage hospitality ambassadors, and inclusive employment tracks.'
    },
    {
      id: 'news-post-construction-cleaning',
      title: 'Why Post-Construction Cleaning Is Critical for Data Centre Commissioning',
      author: 'NEXAAGEN Team',
      date: '06 Jul, 2026',
      image: 'https://images.unsplash.com/photo-1794219776296-64f658bc3a07?auto=format&fit=crop&w=800&q=80',
      tag: 'Technical Hygiene',
      excerpt: 'Post-construction cleaning is a critical milestone before server rack loading and live facility handover.',
      fullContent: 'Microscopic construction debris can trigger catastrophic hardware failure. NEXAAGEN deploys HEPA-filtered cleanroom extraction, zinc-whisker remediation, and anti-static surface treatments certified to international data centre standards.'
    }
  ];

  return (
    <div className="w-full flex flex-col flex-1 bg-transparent text-slate-900 font-sans overflow-hidden">

      {/* ARTICLE MODAL */}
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
              >
                ✕
              </button>
            </div>

            <div className="p-6 sm:p-8 space-y-4">
              <div className="flex items-center justify-between text-xs text-slate-400">
                <span className="px-3 py-1 rounded-full bg-orange-100 text-[#EA580C] font-bold uppercase tracking-wider">
                  {selectedArticle.tag}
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
