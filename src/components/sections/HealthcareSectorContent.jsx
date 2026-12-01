import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Check, ChevronLeft, ChevronRight, CheckCircle2, MessageCircle, Leaf, Users, ShieldCheck, Activity } from 'lucide-react';

/**
 * HealthcareSectorContent Component
 * Directly replicates all sections from the 11 user reference screenshots:
 * 1. "A Partner That Shares Your Care" (Text left with 3 winning tools, Photo right)
 * 2. "Healthcare Solutions by NEXAAGEN" (5-tab interactive capsule with detailed Why & What delivers)
 * 3. "Sustainability in Action: Responsible Healthcare" (Photo left, 3 sustainability pillars right)
 * 4. "Case Studies" (4 healthcare case study cards with interactive carousel navigation)
 * 5. "Connect with Our Healthcare Team" (Direct 2-column contact card with nurse image right)
 */
export default function HealthcareSectorContent() {
  const [activeTab, setActiveTab] = useState('security');
  const [storyIndex, setStoryIndex] = useState(0);
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    company: '',
    email: '',
    phone: '',
    postCode: '',
    sector: 'Healthcare',
    serviceRequired: 'Integrated Facilities Management',
    details: '',
    agreed: false,
  });

  const solutionsTabs = [
    {
      id: 'security',
      label: 'Security Services',
      title: 'Security Services',
      image: '/assets/nurses/nurse-scrubs-stethoscope.jpg',
      imageAlt: 'NEXAAGEN Healthcare Clinical and Security Team',
      intro:
        'A calm, secure hospital builds trust. Our hospital-focused security teams manage access to restricted areas, support emergency protocols, and maintain visible calm across wards and public zones.',
      whyList: [
        'Staff trained in healthcare conflict response',
        'Real-time coordination with clinical operations',
        'Sensitive to patient privacy and hospital flow',
      ],
      deliversList: [
        'Fewer disruptions in high-risk or high traffic areas',
        'Increased control over pharmacy, ICU, and ED zones',
        'Confidence in frontline safety and visitor management',
      ],
    },
    {
      id: 'critical-systems',
      label: 'Critical Systems Maintenance',
      title: 'Critical Systems Maintenance',
      image: '/assets/nurses/nurse-clinical-protective.jpg',
      imageAlt: 'NEXAAGEN Hospital MEP Critical Systems Engineer',
      intro:
        "Reliable systems keep care moving. NEXAAGEN manages HVAC, medical gas, electrical, and automation systems to keep infrastructure running without pause; through on-site teams, real-time monitoring, and scheduled maintenance that works around clinical operations.",
      whyList: [
        'Self-performed by hospital-based engineers',
        'CMMS-linked maintenance with full traceability',
        '24/7 readiness for essential systems',
      ],
      deliversList: [
        'Fewer outages in high-dependency areas',
        'Reliable uptime across theatres, wards, and labs',
        'Assurance that critical systems hold when care can’t stop',
      ],
    },
    {
      id: 'clinical-hygiene',
      label: 'Clinical Hygiene & Infection Control',
      title: 'Clinical Hygiene & Infection Control',
      image: '/assets/nurses/nurse-patient-care.jpg',
      imageAlt: 'NEXAAGEN Healthcare Infection Control and Nursing Sanitisation',
      intro:
        "Safe environments start with consistent routines. NEXAAGEN' hospital trained teams follow zoning protocols, high-touch routines, and SOPs aligned with audit standards; reducing the risk of infections without needing daily intervention.",
      whyList: [
        'Consistent, audit ready cleaning without reminders',
        'Biohazard, pest, and waste management in sync',
        'Proven zoning and scheduling for high risk areas',
      ],
      deliversList: [
        'Reduced infection risk in patient care zones',
        'Peace of mind for IC leads and ops teams',
        'Hygiene that not burdens but supports care delivery',
      ],
    },
    {
      id: 'integrated-delivery',
      label: 'Integrated Facilities Delivery',
      title: 'Integrated Facilities Delivery',
      image: 'https://images.unsplash.com/photo-1516549655169-df83a0774514?auto=format&fit=crop&w=1200&q=80',
      imageAlt: 'NEXAAGEN Healthcare Integrated Engineering Technicians',
      intro:
        'Integrated services improve performance. NEXAAGEN bundles cleaning, engineering, portering, waste, pest control, and support services under one accountable FM team; reducing delays, overlaps, and misalignment across your site.',
      whyList: [
        'Coordinated, cross-trained teams on one system',
        'On-site supervisors for faster decision-making',
        'Sector-specific delivery without third-party handoffs',
      ],
      deliversList: [
        'Better continuity between shifts, wards, and workflows',
        'Clear reporting with fewer missed tasks',
        'Integrated FM aligned to hospital demands',
      ],
    },
    {
      id: 'data-driven',
      label: 'Data-Driven Facilities Management',
      title: 'Data-Driven Facilities Management',
      image: '/assets/nurses/nurses-hospital-station.jpg',
      imageAlt: 'NEXAAGEN Data-Driven Hospital Nursing Station and Operations',
      intro:
        'Timely visibility leads to better and faster decisions. Our digital systems provide visibility across cleaning, maintenance, energy use, and compliance; so hospital leaders can act fast, stay audit-ready, and report with confidence.',
      whyList: [
        'CMMS, IoT, and BMS fully integrated across services',
        'Dashboards mapped to internal KPIs and risk triggers',
        'Alerts built around clinical timelines, not just FM schedules',
      ],
      deliversList: [
        'Faster response to failures and delays',
        'Evidence for inspections and internal governance',
        'FM that informs and not delays operational decisions',
      ],
    },
  ];

  const currentTab = solutionsTabs.find((t) => t.id === activeTab) || solutionsTabs[0];

  const caseStudies = [
    {
      id: 'story-robotics',
      tag: 'Healthcare',
      title: 'Redefining Healthcare FM Through Robotics and Ozone-Based Cleaning',
      image: 'https://images.unsplash.com/photo-1538108149393-fbbd81895907?auto=format&fit=crop&w=1200&q=80',
      link: '/case-studies?sector=Healthcare&story=healthcare-robotics-ozone',
    },
    {
      id: 'story-jci',
      tag: 'Healthcare',
      title: 'Building JCI-Ready Facilities Through Integrated FM',
      image: 'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&w=1000&q=80',
      link: '/case-studies?sector=Healthcare&story=jci-ready-facilities',
    },
    {
      id: 'story-biopharma',
      tag: 'Biopharmaceutical • Healthcare',
      title: 'Best practices and resilience – Adherence to ISO 10,000 Grade B for Biopharma customer',
      image: '/assets/pharma/pharma-cleanroom-technician.jpg',
      link: '/case-studies?sector=Healthcare&story=iso-10000-grade-b-biopharma',
    },
    {
      id: 'story-ripple',
      tag: 'Healthcare',
      title: 'Reducing carbon at the Ripple Retreat – Positive customer impact and legacy',
      image: 'https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=1200&q=80',
      link: '/case-studies?sector=Healthcare&story=reducing-carbon-ripple-retreat',
    },
  ];

  const nextStory = () => {
    setStoryIndex((prev) => (prev + 1) % caseStudies.length);
  };

  const prevStory = () => {
    setStoryIndex((prev) => (prev - 1 + caseStudies.length) % caseStudies.length);
  };

  const handleFormChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }));
  };

  const [waLink, setWaLink] = useState('');

  const handleFormSubmit = (e) => {
    e.preventDefault();
    const lines = [
      `*New Healthcare Consultation Request - NEXAAGEN*`,
      ``,
      `*Name:* ${formData.firstName} ${formData.lastName}`.trim(),
      `*Company:* ${formData.company}`.trim(),
      `*Email:* ${formData.email}`.trim(),
      `*Phone:* ${formData.phone}`.trim(),
      `*Post Code:* ${formData.postCode}`.trim(),
      `*Service Required:* ${formData.serviceRequired}`.trim(),
    ];
    if (formData.details) {
      lines.push(`*Further Details:* ${formData.details}`);
    }
    const message = lines.filter(Boolean).join('\n');
    const waUrl = `https://wa.me/919988331575?text=${encodeURIComponent(message)}`;
    setWaLink(waUrl);
    try {
      window.open(waUrl, '_blank', 'noopener,noreferrer');
    } catch (err) {}
    setFormSubmitted(true);
  };

  return (
    <div className="w-full bg-transparent text-[#2B3A41] overflow-hidden">
      {/* =========================================================================
          SECTION 1: "A Partner That Shares Your Care"
          ========================================================================= */}
      <section id="partner-care" className="py-4 sm:py-6 bg-transparent">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            {/* Left Content */}
            <div className="lg:col-span-7">
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-heading font-bold text-brand-navy tracking-tight leading-tight mb-4">
                A Partner That Shares Your Care
              </h2>
              <p className="text-base sm:text-lg text-slate-600 leading-relaxed mb-3">
                More than a service provider, we are a team that understands the heart of healthcare. Our in-house experts deliver reliable, compliant services, working as an extension of your staff.
              </p>
              <p className="text-base sm:text-lg text-slate-600 leading-relaxed mb-5">
                What makes us different is our healthcare expertise delivered with local care, offering direct, in-house services for reliable support and patient-centred, practical solutions.
              </p>

              <h4 className="text-lg font-bold text-[#1E293B] mb-3">
                Our Winning Tools:
              </h4>

              <div className="space-y-3">
                {[
                  'Top-tier hygiene and safety standards.',
                  'Global expertise, locally executed.',
                  'Real-time performance tracking.',
                ].map((item, idx) => (
                  <div key={idx} className="flex items-center space-x-3">
                    <div className="w-5 h-5 rounded-full bg-gradient-to-r from-[#E03A00] to-[#FF5E00] flex items-center justify-center text-white shrink-0 shadow-sm">
                      <Check className="w-3 h-3 stroke-[3]" />
                    </div>
                    <span className="text-base sm:text-lg text-[#334155] font-medium">
                      {item}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Photo: Female Healthcare Engineer */}
            <div className="lg:col-span-5 flex justify-center">
              <div className="rounded-3xl overflow-hidden shadow-lg border border-[#E5E7EB] max-w-md w-full">
                <img
                  src="https://images.unsplash.com/photo-1505751172876-fa1923c5c528?auto=format&fit=crop&w=1200&q=80"
                  alt="NEXAAGEN Clinical Healthcare Nursing Staff"
                  className="w-full h-auto object-cover rounded-3xl"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          SECTION 2: "Healthcare Solutions by NEXAAGEN" (5-Tab Capsule)
          ========================================================================= */}
      <section className="py-4 sm:py-6 bg-[#FAFAFA]">
        <div className="container-custom">
          {/* Header */}
          <div className="text-left w-full mb-6 sm:mb-8">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-heading font-bold text-brand-navy tracking-tight leading-tight whitespace-normal break-words xl:whitespace-nowrap mb-3">
              Healthcare Solutions by NEXAAGEN
            </h2>
            <p className="text-base sm:text-lg text-slate-600">
              Tailored Facilities Management with Infection Prevention at the Core
            </p>
          </div>

          {/* Elongated Pill Tab Container (matches user reference screenshots in single line) */}
          <div className="flex justify-start mb-8 sm:mb-10">
            <div className="w-full bg-white rounded-full p-1.5 sm:p-2 shadow-sm overflow-x-auto no-scrollbar">
              <div className="flex items-center justify-start lg:justify-between gap-1.5 sm:gap-2 min-w-max w-full">
                {solutionsTabs.map((tab) => {
                  const isActive = activeTab === tab.id;
                  return (
                    <button
                      key={tab.id}
                      onClick={() => setActiveTab(tab.id)}
                      className={`px-4 sm:px-6 py-2.5 sm:py-3 rounded-full text-xs sm:text-sm font-semibold transition-all duration-300 text-center whitespace-nowrap flex-shrink-0 ${
                        isActive
                          ? 'bg-gradient-to-r from-[#E03A00] to-[#FF5E00] text-white shadow-md'
                          : 'text-[#E03A00] hover:bg-[#FFF5F2]'
                      }`}
                    >
                      {tab.label}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Tab Content Display (Equal Height Columns & Wider Image) */}
          <AnimatePresence mode="wait">
            <motion.div
              key={currentTab.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.3 }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch bg-white p-6 sm:p-8 lg:p-10 rounded-3xl shadow-sm"
            >
              {/* Left Tab Image (50% Wider & Equal Height Stretched) */}
              <div className="lg:col-span-6 flex flex-col h-full min-h-[340px] sm:min-h-[400px]">
                <div className="relative rounded-2xl overflow-hidden shadow-sm w-full h-full flex-1 group">
                  <img
                    src={currentTab.image}
                    alt={currentTab.imageAlt}
                    className="absolute inset-0 w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-out"
                  />
                </div>
              </div>

              {/* Right Tab Content (Equal Height Matched) */}
              <div className="lg:col-span-6 flex flex-col justify-between h-full space-y-5">
                <div className="space-y-4">
                  <h3 className="text-2xl sm:text-3xl font-bold text-brand-navy">
                    {currentTab.title}
                  </h3>
                  <p className="text-base text-slate-600 leading-relaxed">
                    {currentTab.intro}
                  </p>
                </div>

                {/* Why NEXAAGEN? */}
                <div className="space-y-2.5">
                  <h4 className="text-sm font-bold text-[#1E293B] tracking-wide">
                    Why NEXAAGEN?
                  </h4>
                  <ul className="space-y-2">
                    {currentTab.whyList.map((item, i) => (
                      <li key={i} className="flex items-start text-sm text-[#475569]">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#E03A00] mt-2 mr-3 shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* What NEXAAGEN Delivers: */}
                <div className="space-y-2.5">
                  <h4 className="text-sm font-bold text-[#1E293B] tracking-wide">
                    What NEXAAGEN Delivers:
                  </h4>
                  <ul className="space-y-2">
                    {currentTab.deliversList.map((item, i) => (
                      <li key={i} className="flex items-start text-sm text-[#475569]">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#E03A00] mt-2 mr-3 shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      {/* =========================================================================
          SECTION 3: "Sustainability in Action: Responsible Healthcare"
          ========================================================================= */}
      <section className="py-4 sm:py-6 bg-transparent">
        <div className="container-custom">
          {/* Header */}
          <div className="text-left w-full mb-5 sm:mb-6">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-heading font-bold text-brand-navy tracking-tight leading-tight whitespace-normal break-words xl:whitespace-nowrap mb-2">
              Sustainability in Action: Responsible Healthcare
            </h2>
            <p className="text-xs sm:text-sm lg:text-base text-slate-600 leading-relaxed max-w-4xl">
              We embrace sustainability as key to better healthcare. Our facilities services optimise hospital operations while promoting environmental, social, and ethical goals, aligning with your care-focused mission.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8 items-stretch">
            {/* Left Photo: Equal Height with Live Status Badge & Zoom Effect */}
            <div className="w-full flex flex-col">
              <div className="relative rounded-2xl sm:rounded-3xl overflow-hidden shadow-md group w-full h-full flex-1 min-h-[260px] sm:min-h-[300px]">
                <img
                  src="/assets/sectors/sector-healthcare.jpg"
                  alt="NEXAAGEN Sustainable Healthcare Building"
                  className="absolute inset-0 w-full h-full object-cover object-[50%_22%] group-hover:scale-105 transition-transform duration-700 ease-out"
                  loading="lazy"
                />
                {/* Subtle Gradient Vignette */}
                <div className="absolute inset-0 bg-gradient-to-t from-brand-navy/85 via-transparent to-transparent pointer-events-none" />

                {/* Compact Live Status Overlay Badge */}
                <div className="absolute bottom-3 left-3 right-3 p-3 rounded-xl bg-brand-navy/90 backdrop-blur-md text-white shadow-lg flex items-center justify-between">
                  <div>
                    <span className="text-[11px] sm:text-xs uppercase tracking-wider text-emerald-400 font-bold flex items-center gap-1.5 mb-0.5">
                      <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                      Zero-Harm Clinical Sustainability
                    </span>
                    <p className="text-[11px] text-slate-300">
                      ISO 14001 & Infection Control Compliant Operations
                    </p>
                  </div>
                  <div className="w-7 h-7 rounded-lg bg-white/10 flex items-center justify-center text-white flex-shrink-0">
                    <Activity className="w-4 h-4 text-emerald-400 animate-pulse" />
                  </div>
                </div>
              </div>
            </div>

            {/* Right: 3 Interactive Pillars with Hover Effects, Ambient Glow & Equal Height */}
            <div className="w-full flex flex-col justify-between space-y-2.5 sm:space-y-3">
              {[
                {
                  id: 'env',
                  title: 'Environmental Responsibility',
                  desc: 'We lower your ecological footprint with energy-saving systems, waste reduction, and eco-friendly cleaning meeting global standards.',
                  borderColor: 'border-l-emerald-600',
                  iconBg: 'bg-emerald-50 text-emerald-600 group-hover:bg-emerald-600 group-hover:text-white',
                  glowColor: 'bg-emerald-500/10',
                  hoverText: 'group-hover:text-emerald-700',
                  badgeBg: 'text-emerald-700 bg-emerald-50',
                  icon: Leaf,
                },
                {
                  id: 'social',
                  title: 'Social Impact',
                  desc: 'We support staff and patient well-being, engage communities, and maintain ethical operations for thriving healthcare settings.',
                  borderColor: 'border-l-[#FF5722]',
                  iconBg: 'bg-orange-50 text-[#FF5722] group-hover:bg-gradient-to-r group-hover:from-[#FF5722] group-hover:to-[#D8232A] group-hover:text-white',
                  glowColor: 'bg-orange-500/10',
                  hoverText: 'group-hover:text-[#FF5722]',
                  badgeBg: 'text-[#FF5722] bg-orange-50',
                  icon: Users,
                },
                {
                  id: 'gov',
                  title: 'Transparent Governance',
                  desc: 'We ensure accountability and compliance in all services, from audits to resource management, for reliable operations.',
                  borderColor: 'border-l-[#0066CC]',
                  iconBg: 'bg-blue-50 text-[#0066CC] group-hover:bg-[#0066CC] group-hover:text-white',
                  glowColor: 'bg-blue-500/10',
                  hoverText: 'group-hover:text-[#0066CC]',
                  badgeBg: 'text-[#0066CC] bg-blue-50',
                  icon: ShieldCheck,
                },
              ].map((item, idx) => {
                const IconComp = item.icon;
                return (
                  <motion.div
                    key={item.id}
                    initial={{ opacity: 0, y: 14 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: false, amount: 0.2 }}
                    transition={{ duration: 0.35, delay: idx * 0.08 }}
                    className={`group relative p-3.5 sm:p-4 rounded-xl sm:rounded-2xl bg-slate-50/85 hover:bg-white border-l-4 ${item.borderColor} shadow-sm hover:shadow-lg transition-all duration-300 hover:-translate-y-0.5 overflow-hidden flex-1 flex flex-col justify-center`}
                  >
                    {/* Ambient Glow on Hover */}
                    <div className={`absolute -right-8 -top-8 w-20 h-20 ${item.glowColor} rounded-full blur-xl group-hover:scale-150 transition-transform duration-500 pointer-events-none`} />

                    {/* Compact Side-by-side Layout */}
                    <div className="flex items-start gap-3 relative z-10">
                      <div className={`w-8 h-8 sm:w-9 sm:h-9 rounded-lg ${item.iconBg} flex items-center justify-center font-bold shadow-sm transition-all duration-300 group-hover:scale-105 shrink-0 mt-0.5`}>
                        <IconComp className="w-4 h-4 transition-transform duration-300" />
                      </div>

                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between gap-2 mb-1">
                          <h3 className={`font-heading font-bold text-slate-900 ${item.hoverText} text-sm sm:text-base leading-snug transition-colors`}>
                            {item.title}
                          </h3>
                          <span className={`text-[10px] font-heading font-extrabold px-2 py-0.5 rounded-full ${item.badgeBg} uppercase tracking-wider shrink-0`}>
                            0{idx + 1}
                          </span>
                        </div>

                        <p className="text-slate-600 text-xs sm:text-[13px] leading-relaxed">
                          {item.desc}
                        </p>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          SECTION 4: "Case Studies" (Carousel)
          ========================================================================= */}
      <section className="py-4 sm:py-6 bg-[#FAFAFA]">
        <div className="container-custom">
          {/* Header with Title left and Prev/Next buttons right */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6 sm:mb-8">
            <div className="max-w-4xl mb-2 md:mb-0">
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-heading font-bold text-brand-navy tracking-tight leading-tight mb-2">
                Case Studies
              </h2>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                Across the region, NEXAAGEN supports leading hospitals and clinics in meeting operational goals, improving patient environments, and maintaining reputational excellence.
              </p>
            </div>
            {/* Navigation Arrows */}
            <div className="flex items-center space-x-2 shrink-0">
              <button
                onClick={prevStory}
                aria-label="Previous case study"
                className="w-8 h-8 rounded-full border border-[#CBD5E1] bg-white flex items-center justify-center text-[#475569] hover:border-[#E03A00] hover:text-[#E03A00] transition-colors"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                onClick={nextStory}
                aria-label="Next case study"
                className="w-8 h-8 rounded-full border border-[#0B1B3D] bg-white flex items-center justify-center text-[#0B1B3D] hover:bg-[#0B1B3D] hover:text-white transition-colors"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* 3 Active Cards from current story index */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[0, 1, 2].map((offset) => {
              const idx = (storyIndex + offset) % caseStudies.length;
              const story = caseStudies[idx];
              return (
                <div
                  key={story.id}
                  className="bg-white rounded-3xl overflow-hidden shadow-sm border border-[#EAEAEA] flex flex-col hover:shadow-md transition-shadow duration-300"
                >
                  <div className="h-56 overflow-hidden">
                    <img
                      src={story.image}
                      alt={story.title}
                      className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <div className="p-7 flex-1 flex flex-col justify-between">
                    <div>
                      <span className="inline-block text-xs font-semibold text-slate-600 uppercase tracking-wider mb-2">
                        {story.tag}
                      </span>
                      <h4 className="text-lg font-bold text-[#1E293B] leading-snug mb-6">
                        {story.title}
                      </h4>
                    </div>
                    <Link
                      to={story.link}
                      className="inline-flex items-center text-sm font-semibold text-[#E03A00] hover:text-[#FF5E00] transition-colors underline underline-offset-4"
                    >
                      Read their story
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* =========================================================================
          SECTION 5: "Connect with Our Healthcare Team" (Compact 50/50 Equal Height)
          ========================================================================= */}
      <section id="contact-form" className="py-3 sm:py-5 bg-transparent">
        <div className="container-custom">
          <div className="bg-[#FAF9F7] rounded-3xl p-5 sm:p-6 lg:p-8 grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8 items-stretch">
            {/* Left Column: Compact Form (50% Width) */}
            <div className="w-full flex flex-col justify-center">
              <h2 className="text-xl sm:text-2xl lg:text-3xl font-heading font-bold text-brand-navy tracking-tight leading-tight mb-4">
                Connect with Our Healthcare Team
              </h2>

              {formSubmitted ? (
                <div className="bg-emerald-50 border border-emerald-200 text-emerald-800 p-6 rounded-2xl text-center space-y-3 my-auto">
                  <CheckCircle2 className="w-10 h-10 text-emerald-600 mx-auto" />
                  <h4 className="text-lg font-bold text-emerald-900">
                    Thank you for reaching out!
                  </h4>
                  <p className="text-xs sm:text-sm text-emerald-700">
                    Your details have been forwarded to our WhatsApp operations team (+91 99 88 33 1575).
                  </p>
                  {waLink && (
                    <div className="pt-1">
                      <a
                        href={waLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center space-x-2 px-5 py-2.5 rounded-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs transition-colors shadow-sm"
                      >
                        <MessageCircle className="w-4 h-4" />
                        <span>Open WhatsApp Chat</span>
                      </a>
                    </div>
                  )}
                </div>
              ) : (
                <form onSubmit={handleFormSubmit} className="space-y-3">
                  {/* Row 1: First Name, Last Name, Company */}
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    <div>
                      <label className="block text-[11px] font-semibold text-[#475569] mb-1">
                        First Name *
                      </label>
                      <input
                        type="text"
                        name="firstName"
                        required
                        value={formData.firstName}
                        onChange={handleFormChange}
                        className="w-full px-3.5 py-2 rounded-xl border border-[#CBD5E1] bg-white text-xs sm:text-sm text-[#1E293B] focus:outline-none focus:border-[#E03A00]"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-semibold text-[#475569] mb-1">
                        Last Name *
                      </label>
                      <input
                        type="text"
                        name="lastName"
                        required
                        value={formData.lastName}
                        onChange={handleFormChange}
                        className="w-full px-3.5 py-2 rounded-xl border border-[#CBD5E1] bg-white text-xs sm:text-sm text-[#1E293B] focus:outline-none focus:border-[#E03A00]"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-semibold text-[#475569] mb-1">
                        Company *
                      </label>
                      <input
                        type="text"
                        name="company"
                        required
                        value={formData.company}
                        onChange={handleFormChange}
                        className="w-full px-3.5 py-2 rounded-xl border border-[#CBD5E1] bg-white text-xs sm:text-sm text-[#1E293B] focus:outline-none focus:border-[#E03A00]"
                      />
                    </div>
                  </div>

                  {/* Row 2: Email, Phone, Post Code */}
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    <div>
                      <label className="block text-[11px] font-semibold text-[#475569] mb-1">
                        Email *
                      </label>
                      <input
                        type="email"
                        name="email"
                        required
                        value={formData.email}
                        onChange={handleFormChange}
                        className="w-full px-3.5 py-2 rounded-xl border border-[#CBD5E1] bg-white text-xs sm:text-sm text-[#1E293B] focus:outline-none focus:border-[#E03A00]"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-semibold text-[#475569] mb-1">
                        Phone *
                      </label>
                      <input
                        type="tel"
                        name="phone"
                        required
                        value={formData.phone}
                        onChange={handleFormChange}
                        className="w-full px-3.5 py-2 rounded-xl border border-[#CBD5E1] bg-white text-xs sm:text-sm text-[#1E293B] focus:outline-none focus:border-[#E03A00]"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-semibold text-[#475569] mb-1">
                        Post Code *
                      </label>
                      <input
                        type="text"
                        name="postCode"
                        required
                        value={formData.postCode}
                        onChange={handleFormChange}
                        className="w-full px-3.5 py-2 rounded-xl border border-[#CBD5E1] bg-white text-xs sm:text-sm text-[#1E293B] focus:outline-none focus:border-[#E03A00]"
                      />
                    </div>
                  </div>

                  {/* Row 3: Sector & Service Required */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-[11px] font-semibold text-[#475569] mb-1">
                        Sector *
                      </label>
                      <select
                        name="sector"
                        value={formData.sector}
                        onChange={handleFormChange}
                        className="w-full px-3.5 py-2 rounded-xl border border-[#CBD5E1] bg-white text-xs sm:text-sm text-[#1E293B] focus:outline-none focus:border-[#E03A00]"
                      >
                        <option value="Healthcare">Healthcare</option>
                        <option value="Commercial">Commercial</option>
                        <option value="Data Centres">Data Centres</option>
                        <option value="Education">Education</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-[11px] font-semibold text-[#475569] mb-1">
                        Service Required *
                      </label>
                      <select
                        name="serviceRequired"
                        value={formData.serviceRequired}
                        onChange={handleFormChange}
                        className="w-full px-3.5 py-2 rounded-xl border border-[#CBD5E1] bg-white text-xs sm:text-sm text-[#1E293B] focus:outline-none focus:border-[#E03A00]"
                      >
                        <option value="Integrated Facilities Management">Integrated Facilities Management</option>
                        <option value="Clinical Hygiene & Infection Control">Clinical Hygiene &amp; Infection Control</option>
                        <option value="Critical Systems Maintenance">Critical Systems Maintenance</option>
                        <option value="Hospital Security Services">Hospital Security Services</option>
                        <option value="Data-Driven Facilities Management">Data-Driven Facilities Management</option>
                      </select>
                    </div>
                  </div>

                  {/* Row 4: Compact Details Textarea */}
                  <div>
                    <label className="block text-[11px] font-semibold text-[#475569] mb-1">
                      Please provide further details *
                    </label>
                    <textarea
                      name="details"
                      rows={2}
                      required
                      value={formData.details}
                      onChange={handleFormChange}
                      className="w-full px-3.5 py-2 rounded-xl border border-[#CBD5E1] bg-white text-xs sm:text-sm text-[#1E293B] focus:outline-none focus:border-[#E03A00] resize-none"
                    />
                  </div>

                  {/* Consent checkbox & Submit Button */}
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-1">
                    <div className="flex items-start space-x-2">
                      <input
                        type="checkbox"
                        id="agreed"
                        name="agreed"
                        required
                        checked={formData.agreed}
                        onChange={handleFormChange}
                        className="mt-0.5 accent-[#E03A00]"
                      />
                      <label htmlFor="agreed" className="text-[11px] text-slate-600 leading-snug">
                        I agree to the Terms and Conditions and Privacy Policy. *
                      </label>
                    </div>

                    <button
                      type="submit"
                      className="w-full sm:w-auto px-7 py-2.5 rounded-full bg-gradient-to-r from-[#E03A00] to-[#FF5E00] text-white font-bold text-xs sm:text-sm shadow-md hover:shadow-lg hover:brightness-105 transition-all duration-300 shrink-0"
                    >
                      Submit Form
                    </button>
                  </div>
                </form>
              )}
            </div>

            {/* Right Column: Equal 50% Width & Equal Height Image */}
            <div className="w-full flex flex-col">
              <div className="relative rounded-2xl overflow-hidden shadow-md w-full h-full flex-1 min-h-[260px] sm:min-h-[320px] group">
                <img
                  src="https://images.unsplash.com/photo-1512678080530-7760d81faba6?auto=format&fit=crop&w=1200&q=80"
                  alt="NEXAAGEN Healthcare Clinical Support and Nursing Staff"
                  className="absolute inset-0 w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-out"
                  loading="lazy"
                />
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

