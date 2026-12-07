import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  ShieldCheck, 
  Heart, 
  Users, 
  Sparkles, 
  CheckCircle2, 
  ArrowRight, 
  ChevronLeft, 
  ChevronRight, 
  X, 
  Building2, 
  Globe2, 
  Leaf, 
  Lock, 
  Award, 
  Briefcase,
  Utensils,
  Eye
} from 'lucide-react';
import Breadcrumbs from '../components/layout/Breadcrumbs';
import trueValuesHeroImg from '../assets/hero/hero-slide-2.jpg';
// Values photo

export default function TrueValues() {
  const [activeCommitmentIndex, setActiveCommitmentIndex] = useState(0);
  const [selectedStory, setSelectedStory] = useState(null);
  const [selectedNews, setSelectedNews] = useState(null);

  // NEXAAGEN Commitments Carousel Data (Screenshot 4)
  const commitments = [
    {
      id: 1,
      number: '01',
      title: 'Safety first',
      subtitle: 'We always prioritise safety.',
      description: 'From rigorous QHSE standards to frontline hazard reporting, safety is never compromised for speed or convenience. Every colleague is empowered with stop-work authority.',
      image: 'https://images.unsplash.com/photo-1793905228706-36420e00c31a?auto=format&fit=crop&w=1000&q=80'
    },
    {
      id: 2,
      number: '02',
      title: 'Openness & honesty',
      subtitle: 'Clear, transparent dialogue in everything we do.',
      description: 'We believe genuine partnerships thrive on constructive feedback, accurate operational metrics, and transparent communication with clients and team members alike.',
      image: 'https://images.unsplash.com/photo-1598806505797-d962ab2ae5a9?auto=format&fit=crop&w=1000&q=80'
    },
    {
      id: 3,
      number: '03',
      title: 'Environmental care',
      subtitle: 'Leaving our planet better than we found it.',
      description: 'We deploy chemical-free biotechnological cleaning, implement circular waste streams, and assist clients in cutting carbon emissions toward Net Zero 2040.',
      image: 'https://images.unsplash.com/photo-1530595467537-0b5996c41f2d?auto=format&fit=crop&w=1000&q=80'
    },
    {
      id: 4,
      number: '04',
      title: 'Operational excellence',
      subtitle: 'Consistent, measurable quality delivery.',
      description: 'Applying lean service frameworks, calibrated auditing, and predictive maintenance to ensure mission-critical infrastructure operates at peak resilience.',
      image: 'https://images.unsplash.com/photo-1598806477905-b7c44b122909?auto=format&fit=crop&w=1000&q=80'
    },
    {
      id: 5,
      number: '05',
      title: 'Social value & community',
      subtitle: 'Creating lasting opportunities in local areas.',
      description: 'Supporting underrepresented job seekers through the NEXAAGEN Foundation and our People into Work programme, turning social mobility into a measurable reality.',
      image: 'https://images.unsplash.com/photo-1598784143605-ab64fc499c58?auto=format&fit=crop&w=1000&q=80'
    },
    {
      id: 6,
      number: '06',
      title: 'Continuous learning',
      subtitle: 'Investing in our people’s personal growth.',
      description: 'Providing accredited career pathways, technical upskilling, and language workshops so every colleague has the opportunity to realize their full potential.',
      image: 'https://images.unsplash.com/photo-1592746207701-0c8deab481a5?auto=format&fit=crop&w=1000&q=80'
    }
  ];

  // Customer Alignment Stories Data (Screenshots 6 & 7)
  const stories = [
    {
      id: 'story-1',
      category: 'Corporate • Technology',
      title: 'Safeguarding our customers site and technology with guarding and cyber security.',
      excerpt: 'How NEXAAGEN integrated physical access barriers, biometric turnstiles, and cyber incident alerts to protect a top-tier tech campus.',
      image: 'https://images.unsplash.com/photo-1520135902477-c0f012744848?auto=format&fit=crop&w=800&q=80',
      client: 'Tier-1 Technology Campus',
      impact: 'Zero physical security breaches over 36 consecutive months, 100% compliance with ISO 27001.',
      content: `Safeguarding our customer's premier corporate technology campus required a synchronized approach blending manned guarding with next-generation digital sensors.

NEXAAGEN deployed SIA-licensed security personnel trained in de-escalation, rapid crisis response, and cyber-physical surveillance integration. By linking perimeter thermal cameras to our cloud-based incident management platform, our teams slashed alarm response times from 8 minutes to under 90 seconds while delivering seamless visitor hospitality.`
    },
    {
      id: 'story-2',
      category: 'Security',
      title: 'Women in security and tackling gender disparity in a rapidly-evolving world.',
      excerpt: 'Promoting gender equity, leadership training, and inclusive career pathways across our global physical guarding and surveillance teams.',
      image: 'https://images.unsplash.com/photo-1597112828331-13774ade6a8b?auto=format&fit=crop&w=800&q=80',
      client: 'Global Security Division',
      impact: '42% increase in female security supervisors within 18 months; industry benchmark recognition.',
      content: `In an industry historically perceived as male-dominated, NEXAAGEN launched a proactive Women in Security initiative focused on inclusive recruitment, specialized PPE tailoring, and structured executive mentorship.

Today, female security specialists lead major airport terminal checkpoints, data centre control rooms, and commercial retail estates. Their presence has fostered higher empathy in passenger handling, enhanced conflict de-escalation, and created inspiring role models for frontline apprentices.`
    },
    {
      id: 'story-3',
      category: 'Sustainability',
      title: "Driving sustainability goals to enhance India's urban green campuses & biodiversity",
      excerpt: 'Partnering across historic green spaces with electric maintenance fleets, rainwater harvesting, and zero-chemical landscaping.',
      image: 'https://images.unsplash.com/photo-1596111615483-098e629aae2e?auto=format&fit=crop&w=800&q=80',
      client: 'Historic Parks & Heritage Estate',
      impact: '100% electric maintenance equipment deployed, 28 tonnes of carbon offset annually.',
      content: `Preserving historic natural parks frequented by tens of millions of annual visitors requires exceptional care, biodiversity awareness, and low-emission maintenance.

NEXAAGEN introduced fully electric mowing fleets, solar-powered waste compactors, and organic composting systems. By aligning directly with the estate's climate targets, our teams helped reduce fossil fuel consumption by 85% while safeguarding native flora and urban wildlife.`
    },
    {
      id: 'story-4',
      category: 'Catering',
      title: "NHS food transformation that's having a positive environmental impact in the community",
      excerpt: 'Locally sourced nutritional meals, zero single-use plastics, and biodigester technology reducing hospital catering food waste.',
      image: 'https://images.unsplash.com/photo-1498837167922-ddd27525d352?auto=format&fit=crop&w=800&q=80',
      client: 'National Healthcare Trusts',
      impact: '92% patient satisfaction score, 35% reduction in food waste via on-site biodigesters.',
      content: `Hospital nutrition plays a pivotal role in patient recovery and healthcare worker well-being. NEXAAGEN revamped patient culinary services by partnering with local regional organic farms within a 50-mile radius.

We introduced plant-rich chef-crafted menus, phased out single-use plastic cutlery in favor of compostable alternatives, and installed commercial bio-digesters that convert kitchen scraps into nutrient-rich soil conditioner for local community gardens.`
    },
    {
      id: 'story-5',
      category: 'Sustainability',
      title: 'Improving sustainability at Greenham Business Park by focusing on CO2 reduction',
      excerpt: 'Smart HVAC energy telemetry, LED retrofits, and EV charging corridors driving down operational footprints across commercial business parks.',
      image: 'https://images.unsplash.com/photo-1585267202863-2caf878eab46?auto=format&fit=crop&w=800&q=80',
      client: 'Commercial Business Parks',
      impact: '310 tonnes of CO2 saved in year one; 24% net reduction in tenant energy expenditure.',
      content: `At multi-tenant business parks, decarbonization requires continuous energy monitoring and collaborative tenant engagement.

NEXAAGEN installed building IoT telemetry sensors that automatically regulate ventilation and chilled-water loops based on real-time occupancy. Combined with smart LED daylight harvesting and rapid EV charging points, the park earned high ESG sustainability ratings and substantial operational cost savings.`
    }
  ];

  // News Cards Data (Screenshot 9)
  const newsItems = [
    {
      id: 'news-1',
      title: 'Sixty Years of Global Aviation Services: One Standard, Uncompromising Excellence',
      author: 'NEXAAGEN Team',
      date: '24 Aug, 2026',
      image: 'https://images.unsplash.com/photo-1584036561566-baf8f5f1b144?auto=format&fit=crop&w=1200&q=80',
      tag: 'Aviation',
      excerpt: 'Celebrating decades of world-class terminal operations, PRM mobility assistance, and ground handling across premier international gateways.'
    },
    {
      id: 'news-2',
      title: 'The 60 Days That Decide a Data Centre’s Life: Why Pre-Commissioning FM Matters',
      author: 'NEXAAGEN Team',
      date: '16 Jul, 2026',
      image: 'https://images.unsplash.com/photo-1520695747691-c339ab492cc6?auto=format&fit=crop&w=800&q=80',
      tag: 'Critical Facilities',
      excerpt: 'Why ISO 14644 cleanroom protocols and calibrated air handling teams are essential before servers go live.'
    },
    {
      id: 'news-3',
      title: 'Inside India’s Airport Transformation: Why FM is Moving From Janitorial to Experience Design',
      author: 'NEXAAGEN Team',
      date: '09 Jul, 2026',
      image: 'https://images.unsplash.com/photo-1586800038747-fd78210a86d8?auto=format&fit=crop&w=800&q=80',
      tag: 'Experience Design',
      excerpt: 'How modern Indian airports are utilizing intelligent sensors, customer care ambassadors, and inclusive hiring.'
    },
    {
      id: 'news-4',
      title: 'Why Post-Construction Cleaning Is Critical for Data Centre Commissioning',
      author: 'NEXAAGEN Team',
      date: '06 Jul, 2026',
      image: 'https://images.unsplash.com/photo-1593625583220-18bd8899d8d6?auto=format&fit=crop&w=800&q=80',
      tag: 'Technical Hygiene',
      excerpt: 'Microscopic construction debris can trigger catastrophic hardware failure. How HEPA cleanroom protocols protect hyperscale operations.'
    }
  ];

  // Carousel navigation handlers
  const nextCommitment = () => {
    setActiveCommitmentIndex((prev) => (prev + 1) % commitments.length);
  };

  const prevCommitment = () => {
    setActiveCommitmentIndex((prev) => (prev - 1 + commitments.length) % commitments.length);
  };

  return (
    <div className="w-full flex flex-col flex-1 bg-transparent text-slate-900 font-sans overflow-hidden">

      {/* ========================================================================= */}
      {/* CUSTOMER STORY DETAIL MODAL                                               */}
      {/* ========================================================================= */}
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
                aria-label="Close modal"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-6 sm:p-8 space-y-5">
              <span className="text-xs font-bold text-[#EA580C] uppercase tracking-wider block">
                {selectedStory.category}
              </span>

              <h2 className="text-xl sm:text-2xl font-heading font-bold text-slate-900 leading-snug">
                {selectedStory.title}
              </h2>

              {selectedStory.impact && (
                <div className="p-4 rounded-2xl bg-orange-50 border border-orange-100">
                  <div className="flex items-start space-x-2.5">
                    <CheckCircle2 className="w-5 h-5 text-[#FF5722] shrink-0 mt-0.5" />
                    <div>
                      <h4 className="text-xs font-bold uppercase tracking-wider text-orange-950">
                        Demonstrated Impact
                      </h4>
                      <p className="text-xs sm:text-sm text-orange-900 font-medium mt-0.5">
                        {selectedStory.impact}
                      </p>
                    </div>
                  </div>
                </div>
              )}

              <div className="text-sm sm:text-base text-slate-600 leading-relaxed whitespace-pre-line">
                {selectedStory.content}
              </div>

              <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
                <button
                  onClick={() => setSelectedStory(null)}
                  className="px-5 py-2 rounded-full text-xs font-semibold text-slate-600 hover:bg-slate-100 border border-slate-200 transition-colors"
                >
                  Close
                </button>
                <Link
                  to="/contact"
                  onClick={() => setSelectedStory(null)}
                  className="text-xs font-bold text-[#FF5722] hover:underline inline-flex items-center gap-1"
                >
                  <span>Discuss Your Project with Us</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* NEWS ARTICLE DETAIL MODAL                                                 */}
      {/* ========================================================================= */}
      {selectedNews && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-sm animate-fade-in">
          <div className="bg-white rounded-3xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl border border-slate-100 flex flex-col">
            <div className="relative aspect-[16/9] w-full">
              <img
                src={selectedNews.image}
                alt={selectedNews.title}
                className="w-full h-full object-cover"
              />
              <button
                onClick={() => setSelectedNews(null)}
                className="absolute top-4 right-4 w-9 h-9 rounded-full bg-white/90 backdrop-blur text-slate-700 hover:text-black flex items-center justify-center transition-colors shadow-md"
                aria-label="Close modal"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-6 sm:p-8 space-y-4">
              <span className="text-xs font-bold text-[#EA580C] uppercase tracking-wider block">
                {selectedNews.tag}
              </span>

              <h2 className="text-xl sm:text-2xl font-heading font-bold text-slate-900 leading-snug">
                {selectedNews.title}
              </h2>

              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                {selectedNews.excerpt}
              </p>

              <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
                <button
                  onClick={() => setSelectedNews(null)}
                  className="px-5 py-2 rounded-full text-xs font-semibold text-slate-600 hover:bg-slate-100 border border-slate-200 transition-colors"
                >
                  Close
                </button>
                <Link
                  to="/news"
                  onClick={() => setSelectedNews(null)}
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

