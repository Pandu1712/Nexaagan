import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Eye,
  Target,
  Sparkles,
  ShieldCheck,
  Zap,
  CheckCircle2,
  ArrowRight,
  Building2,
  Heart,
  Quote,
  MapPin,
  Search,
  ExternalLink,
  ChevronRight,
  TrendingUp,
  Award,
  Users
} from 'lucide-react';
import Breadcrumbs from '../components/layout/Breadcrumbs';
import GoToMarketSection from '../components/sections/GoToMarketSection';

export default function VisionMission() {
  const [selectedStory, setSelectedStory] = useState(null);

  const customerStories = [
    {
      id: 'story-1',
      tags: 'Biopharmaceutical • Healthcare',
      title: 'Best practices and resilience – Adherence to ISO 10,000 Grade 8 for Biopharma customer',
      image: 'https://images.unsplash.com/photo-1597151251750-070c4d764fd3?auto=format&fit=crop&w=800&q=80',
      excerpt: 'Delivering spotless sterile cleanroom environments, strict HVAC air handling, and microscopic particulate decontamination for critical vaccine manufacturing.',
      fullContent: 'Our specialized life sciences team implemented rigorous ISO 14644 and Grade 8 cleanroom sanitation protocols for a global biopharmaceutical manufacturer. With zero downtime and 100% audit pass rates across 18 consecutive regulatory cycles, we ensured life-saving therapies reached patients without delay.'
    },
    {
      id: 'story-2',
      tags: 'Corporate • Technology',
      title: 'Safeguarding our customers site and technology with guarding and cyber security.',
      image: 'https://images.unsplash.com/photo-1597011652835-f97c992e8dba?auto=format&fit=crop&w=800&q=80',
      excerpt: 'Unified physical guarding, biometric perimeter control, and digital asset defense for a Tier-4 hyperscale technology campus.',
      fullContent: 'By harmonizing physical manned guarding with NEXA-Live AI video analytics and automated access credentials, NEXAAGEN protects critical server halls housing mission-critical cloud infrastructure, delivering 99.999% uptime assurance.'
    },
    {
      id: 'story-3',
      tags: 'Security',
      title: 'Women in security and tackling gender disparity in a rapidly-evolving world.',
      image: 'https://images.unsplash.com/photo-1542744173-8e7e53415bb0?auto=format&fit=crop&w=800&q=80',
      excerpt: 'Championing female leadership and technical accreditation across corporate surveillance, control rooms, and physical security.',
      fullContent: 'Through the NEXAAGEN Women in Security initiative, we have achieved a 38% female frontline security leadership ratio across corporate headquarters. Comprehensive de-escalation, control room telemetry, and conflict resolution training empower colleagues to thrive.'
    },
    {
      id: 'story-4',
      tags: 'Government • Public Sector FM',
      title: 'Facilities Management teams rapid response to protect our customers’ premises',
      image: 'https://images.unsplash.com/photo-1597011652641-459c5e45f415?auto=format&fit=crop&w=800&q=80',
      excerpt: 'Emergency HVAC repair, flood mitigation, and uninterrupted service continuity across critical public sector administrative hubs.',
      fullContent: 'When severe monsoonal flooding threatened key regional government archives, our mobile rapid-response engineering corps mobilized within 45 minutes, deploying high-capacity submersible pumps and temporary generators to safeguard vital civil records.'
    },
    {
      id: 'story-5',
      tags: 'Sustainability • ESG',
      title: 'Improving sustainability at corporate business parks by focusing on CO2 reduction',
      image: 'https://images.unsplash.com/photo-1598729497842-c7bc7f329893?auto=format&fit=crop&w=800&q=80',
      excerpt: 'Achieving a 34% energy reduction through building management system optimization, rooftop solar installations, and EV fleet charging.',
      fullContent: 'NEXAAGEN partnered with commercial park landlords to audit baseline power draw, recalibrate chilled water loops, install intelligent LED daylight harvesting sensors, and eliminate 1,200 metric tonnes of annual CO2 emissions.'
    },
    {
      id: 'story-6',
      tags: 'Catering & Hospitality',
      title: 'Healthcare food transformation that’s having a positive environmental impact in the community',
      image: 'https://images.unsplash.com/photo-1578940766983-457a66b4db88?auto=format&fit=crop&w=800&q=80',
      excerpt: 'Nutritious farm-to-fork patient meals, zero food-waste composting, and seasonal local sourcing across premier hospital trusts.',
      fullContent: 'Serving over 8,000 daily patient and staff meals, our nutritionists and culinary teams replaced single-use plastics with compostable sugarcane packaging and redirected 100% of organic food waste to local community agricultural composters.'
    }
  ];

  const newsItems = [
    {
      id: 'news-1',
      title: 'Sixty Years of Global Aviation Services: One Standard, Uncompromising Excellence',
      author: 'NEXAAGEN Team',
      date: '24 Aug, 2026',
      image: 'https://images.unsplash.com/photo-1530497610245-94d3c16cda28?auto=format&fit=crop&w=1200&q=80',
      tag: 'Aviation',
      excerpt: 'Celebrating decades of world-class terminal operations, PRM mobility assistance, and ground handling across premier international gateways.'
    },
    {
      id: 'news-2',
      title: 'The 60 Days That Decide a Data Centre’s Life: Why Pre-Commissioning FM Matters',
      author: 'NEXAAGEN Team',
      date: '16 Jul, 2026',
      image: 'https://images.unsplash.com/photo-1578942834037-938a5db2617c?auto=format&fit=crop&w=800&q=80',
      tag: 'Critical Facilities',
      excerpt: 'Why ISO 14644 cleanroom protocols and calibrated air handling teams are essential before servers go live.'
    },
    {
      id: 'news-3',
      title: 'Inside India’s Airport Transformation: Why FM is Moving From Janitorial to Experience Design',
      author: 'NEXAAGEN Team',
      date: '09 Jul, 2026',
      image: 'https://images.unsplash.com/photo-1597693564362-0d441694c340?auto=format&fit=crop&w=800&q=80',
      tag: 'Experience Design',
      excerpt: 'How modern Indian airports are utilizing intelligent sensors, customer care ambassadors, and inclusive hiring.'
    },
    {
      id: 'news-4',
      title: 'Why Post-Construction Cleaning Is Critical for Data Centre Commissioning',
      author: 'NEXAAGEN Team',
      date: '06 Jul, 2026',
      image: 'https://images.unsplash.com/photo-1572471361328-f9210b7b9786?auto=format&fit=crop&w=800&q=80',
      tag: 'Technical Hygiene',
      excerpt: 'Microscopic construction debris can trigger catastrophic hardware failure. How HEPA cleanroom protocols protect hyperscale operations.'
    }
  ];

  return (
    <div className="w-full flex flex-col flex-1 bg-transparent text-slate-900 font-sans overflow-hidden">

      {/* STORY DETAIL MODAL */}
      {selectedStory && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-sm animate-fade-in">
          <div className="bg-white rounded-3xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl border border-slate-100 flex flex-col">
            <div className="relative aspect-[16/9] w-full">
              <img
                src={selectedStory.image}
                alt={selectedStory.title}
                className="w-full h-full object-cover"
              />
              <button
                onClick={() => setSelectedStory(null)}
                className="absolute top-4 right-4 w-9 h-9 rounded-full bg-white/90 backdrop-blur text-slate-700 hover:text-black flex items-center justify-center transition-colors shadow-md"
              >
                ✕
              </button>
            </div>

            <div className="p-6 sm:p-8 space-y-4">
              <span className="text-xs font-bold text-[#EA580C] uppercase tracking-wider block">
                {selectedStory.tags}
              </span>

              <h2 className="text-xl sm:text-2xl font-heading font-bold text-slate-900 leading-snug">
                {selectedStory.title}
              </h2>

              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                {selectedStory.fullContent}
              </p>

              <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
                <button
                  onClick={() => setSelectedStory(null)}
                  className="px-5 py-2 rounded-full text-xs font-semibold text-slate-600 hover:bg-slate-100 border border-slate-200 transition-colors"
                >
                  Close
                </button>
                <Link
                  to="/services"
                  onClick={() => setSelectedStory(null)}
                  className="text-xs font-bold text-[#FF5722] hover:underline inline-flex items-center gap-1"
                >
                  <span>Explore Facilities Services</span>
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
